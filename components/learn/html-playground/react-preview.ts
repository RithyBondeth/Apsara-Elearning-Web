import { buildPreviewDocument } from "./html-tokens"
import { buildRuntime, previewPolicy, toScriptJson, type IDataFile, type IPreviewTexts, type TSavedItems } from "./js-preview"

/**
 * The preview of an editor with an App.jsx. It runs in the same sandbox as the
 * JavaScript editor (see JS_SANDBOX), with React placed in the page itself,
 * because that sandbox may not load anything.
 *
 * REACT_START runs before React. It takes the place of React's developer tools:
 * React then reports every update, and the component map is made from that.
 */

export const REACT_FILE = "/playground/react.js"

export interface IMapValue {
  name: string
  value: string
}

/** A component on the page, as the component map shows it. */
export interface IMapNode {
  id: number
  name: string
  key?: string
  props: IMapValue[]
  state: IMapValue[]
  /** How many times React has run it. */
  runs: number
  children: IMapNode[]
}

/** More than this is not a lesson, but a mistake. */
const MAX_NODES = 150

const REACT_START = String.raw`
(function (tools, maxNodes, noApp) {
  delete window.__tools
  // React puts the parts of a message in later, as %s and %o.
  var fill = function (native) {
    return function (text) {
      var rest = Array.prototype.slice.call(arguments, 1)
      if (typeof text !== "string" || !/%[sodc]/.test(text)) return native.apply(console, arguments)
      var filled = text.replace(/%[sodc]/g, function (sign) { return sign === "%c" ? (rest.shift(), "") : String(rest.shift()) })
      // Below the message come lists of components and links that beginners cannot use.
      native.call(console, filled.split("\n\n")[0].replace(/ See https:\S+ for more information\./, "").trim())
    }
  }
  console.error = fill(console.error)
  console.warn = fill(console.warn)

  var names = {}, ids = new WeakMap(), runs = {}, nextId = 1
  var idOf = function (fiber) {
    var id = ids.get(fiber) || (fiber.alternate && ids.get(fiber.alternate)) || nextId++
    ids.set(fiber, id)
    if (fiber.alternate) ids.set(fiber.alternate, id)
    return id
  }
  var seen = {}
  var short = function (value) {
    var text = tools.describe(value)
    return text.length > 80 ? text.slice(0, 79) + "…" : text
  }
  var readState = function (fiber, name) {
    var kinds = (fiber._debugHookTypes || []).filter(function (kind) { return kind !== "useContext" })
    var values = [], hook = fiber.memoizedState
    for (var i = 0; hook && i < kinds.length; i++, hook = hook.next) {
      if (kinds[i] === "useState" || kinds[i] === "useReducer") values.push(hook.memoizedState)
    }
    var known = names[name] || []
    return values.map(function (value, i) { return { name: known.length === values.length ? known[i] : "", value: short(value) } })
  }
  var count = 0
  var readChildren = function (parent) {
    var found = []
    for (var fiber = parent.child; fiber; fiber = fiber.sibling) {
      var type = fiber.type && (fiber.type.type || fiber.type)
      if (typeof type !== "function") { found = found.concat(readChildren(fiber)); continue }
      if (count++ >= maxNodes) break
      var id = idOf(fiber), name = type.name === "__default" ? "App" : type.name || "?"
      // The same object as last time means that React did not come here at all.
      if (seen[id] !== fiber && (!runs[id] || fiber.flags & 1)) runs[id] = (runs[id] || 0) + 1
      seen[id] = fiber
      var props = fiber.memoizedProps || {}
      found.push({
        id: id, name: name, key: fiber.key === null ? undefined : String(fiber.key), runs: runs[id],
        props: Object.keys(props).map(function (key) { return { name: key, value: short(props[key]) } }),
        state: readState(fiber, name),
        children: readChildren(fiber)
      })
    }
    return found
  }
  window.__REACT_DEVTOOLS_GLOBAL_HOOK__ = {
    supportsFiber: true,
    renderers: new Map(),
    inject: function () { return 1 },
    checkDCE: function () {},
    onScheduleFiberRoot: function () {},
    onCommitFiberUnmount: function () {},
    onPostCommitFiberRoot: function () {},
    onCommitFiberRoot: function (id, root) {
      count = 0
      tools.send({ type: "map", nodes: readChildren(root.current) })
    }
  }

  // Like those of the other editors (see buildPreviewDocument), but React makes them later.
  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest('a[href^="#"]')
    if (!link || event.defaultPrevented) return
    event.preventDefault()
    var name = link.getAttribute("href").slice(1)
    if (!name) return window.scrollTo(0, 0)
    // "#/books" is a page of the student's own: the address changes, and hashchange tells them.
    // Without a new step in the browser's history, where Back must still leave the lesson.
    if (name[0] === "/") return location.replace("about:srcdoc#" + name)
    var target = document.getElementById(name)
    if (target) target.scrollIntoView()
  })

  window.__mount = function (App, states) {
    var React = window.React
    names = states
    if (App === undefined) return tools.fail(null, noApp)
    var report = function (error) { tools.fail(error, "Uncaught " + (error instanceof Error ? error.name + ": " + error.message.split("\n\n")[0] : String(error)), tools.placeOf(error)) }
    window.__createRoot(document.getElementById("root"), { onUncaughtError: report }).render(React.createElement(App))
  }
})`

export function buildReactPreviewDocument(
  files: { /** App.jsx after compileReact. */ code: string; /** React itself. */ react: string; css?: string; data?: IDataFile },
  theme: "light" | "dark",
  origin: string,
  texts: IPreviewTexts & { noApp: string },
  saved: TSavedItems = {},
  hasOwnFont = false
): string {
  const runtime = buildRuntime([{ file: "App.jsx", start: 0, code: files.code }], texts, saved, files.data)
  const start = `${runtime}<script>${REACT_START}(window.__tools,${MAX_NODES},${toScriptJson(texts.noApp)})</script><script>${files.react}</script>`
  return buildPreviewDocument('<!doctype html><div id="root"></div><script>__run(0,false)</script>', theme, origin, files.css ?? "", {
    policy: previewPolicy(origin),
    start,
    hasOwnFont,
  })
}

const DIVIDERS = /^=== (App\.jsx|style\.css|data\/[\w-]+\.json) ===$/m

/** Splits a ```react-live block into its files. Without a divider, the whole block is App.jsx. */
export function splitReactFiles(source: string): { jsx: string; css?: string; data?: IDataFile } {
  const [first, ...rest] = source.split(DIVIDERS)
  const files: { jsx: string; css?: string; data?: IDataFile } = { jsx: first.trim() }
  for (let i = 0; i < rest.length; i += 2) {
    const [name, text] = [rest[i], rest[i + 1].trim()]
    if (name === "App.jsx") files.jsx = text
    else if (name === "style.css") files.css = text
    else files.data = { name, text }
  }
  return files
}

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null

/** Checks a map from the frame, which may come from the student's code. */
export function readMap(data: unknown): IMapNode[] | null {
  if (!isRecord(data) || data.type !== "map") return null
  let left = MAX_NODES
  const toValues = (list: unknown): IMapValue[] =>
    (Array.isArray(list) ? list : []).filter(isRecord).slice(0, 30).map(({ name, value }) => ({ name: String(name).slice(0, 80), value: String(value).slice(0, 80) }))
  const toNodes = (list: unknown, depth: number): IMapNode[] =>
    depth > 30 ? [] : (Array.isArray(list) ? list : []).filter(isRecord).flatMap((node) => {
      if (left-- <= 0 || typeof node.id !== "number" || typeof node.runs !== "number") return []
      return [{
        id: node.id,
        name: String(node.name).slice(0, 80),
        ...(typeof node.key === "string" && { key: node.key.slice(0, 80) }),
        props: toValues(node.props),
        state: toValues(node.state),
        runs: node.runs,
        children: toNodes(node.children, depth + 1),
      }]
    })
  return toNodes(data.nodes, 0)
}
