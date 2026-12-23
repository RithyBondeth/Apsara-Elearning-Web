import { buildPreviewDocument, PREVIEW_FOLDER } from "./html-tokens"
import { guardLoops } from "./js-tokens"

/**
 * The preview of an editor with a script.js. Unlike the HTML and CSS preview it
 * runs what the student typed, so it is kept apart from this site:
 *
 * - JS_SANDBOX has allow-scripts but NOT allow-same-origin. The frame then has
 *   an origin of its own, and cannot reach this page, the sign-in, cookies or
 *   storage. The two together would undo the sandbox.
 * - `previewPolicy` lets it load only our sample pictures, and call no server at all.
 *   (On localhost Chrome refuses those pictures to a frame without our origin;
 *   on the live site they load.)
 *
 * `localStorage` and `fetch` do not work there, and must not. Lessons about them
 * use the stand-ins in RUNTIME: a store that this page keeps for one editor until
 * it is closed, and a fetch that only answers with the lesson's own data file.
 *
 * We cannot look into such a frame either, so RUNTIME runs inside it first and
 * posts what it logs, its errors and its height. The student's code can post
 * the same messages, so readPreviewMessage trusts nothing about them.
 */
export const JS_SANDBOX = "allow-scripts allow-forms"

export function previewPolicy(origin: string): string {
  const folder = `${origin}${PREVIEW_FOLDER}`
  return `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src ${folder} data:; media-src ${folder}; font-src ${folder} data:; form-action ${folder}`
}

export type TConsoleLevel = "log" | "warn" | "error"
export type TConsoleKind = "text" | "string" | "number" | "other"

export interface IConsoleEntry {
  level: TConsoleLevel
  parts: { kind: TConsoleKind; text: string }[]
  /** Where an error happened, e.g. `script.js:3`. */
  place?: string
}

export type TPreviewMessage =
  | { type: "start" }
  | { type: "height"; height: number }
  | { type: "console"; entries: IConsoleEntry[] }
  | { type: "storage"; items: TSavedItems }

/** What the student's code saved with localStorage. */
export type TSavedItems = Record<string, string>

/** A file that the student's code can fetch, such as `data/books.json`. */
export interface IDataFile {
  name: string
  text: string
}

export interface IPreviewTexts {
  /** Shown when a loop is stopped. */
  loop: string
  /** Shown when a program has logged MAX_ENTRIES lines. */
  tooMany: string
  /** Shown when the code fetches from a website. */
  fetchBlocked: string
}

export const MAX_ENTRIES = 300
const MAX_LOOP_MS = 1000
/** Characters that localStorage can hold. Browsers allow millions. */
const MAX_SAVED = 100_000
/** Long enough to see "Loading…" on the page. */
const FETCH_MS = 500

/* Plain text, not a function turned into text: a build could rename or instrument
   that. `scripts` are the student's scripts, run one at a time by the page. Each
   gets a script element of its own, so `const` and `let` are shared between them
   as on a real page, and its line numbers start at 1. */
const RUNTIME = String.raw`
(function (scripts, texts, maxEntries, maxLoopMs, saved, maxSaved, dataFile, fetchMs) {
  var page = window.parent, later = window.setTimeout.bind(window), clock = performance.now.bind(performance)
  var queue = [], count = 0, waiting = false
  var send = function (message) { page.postMessage(message, "*") }
  var flush = function () {
    waiting = false
    var entries = queue
    queue = []
    send({ type: "console", entries: entries })
  }
  var add = function (entry, always) {
    if (count === maxEntries && !always) entry = { level: "warn", parts: [{ kind: "text", text: texts.tooMany }] }
    if (count++ > maxEntries && !always) return
    queue.push(entry)
    if (!waiting) { waiting = true; later(flush, 0) }
  }

  var quote = function (text) { return JSON.stringify(text) }
  var describe = function (value, depth, seen) {
    if (typeof value === "string") return quote(value)
    if (typeof value === "bigint") return value + "n"
    if (typeof value === "function") return (/^class\b/.test(Function.prototype.toString.call(value)) ? "class " : "ƒ ") + (value.name || "").replace(/^bound .*/, "") + (/^class\b/.test(Function.prototype.toString.call(value)) ? "" : "()")
    if (typeof value === "symbol" || value === null || typeof value !== "object") return Object.is(value, -0) ? "-0" : String(value)
    if (value instanceof Error) return value.name + ": " + value.message
    if (value instanceof Date) return String(value)
    if (value instanceof RegExp) return String(value)
    if (value instanceof Element) return value.cloneNode(false).outerHTML.replace(/<\/[^>]*>$/, "")
    if (value === window) return "Window"
    if (value instanceof Node) return value.nodeName
    if (value instanceof Promise) return "Promise"
    if (seen.indexOf(value) >= 0) return "[Circular]"
    var isList = Array.isArray(value) || value instanceof NodeList || value instanceof HTMLCollection
    // A React element, such as the children of a component.
    if (value.$$typeof && "props" in value) return "<" + (typeof value.type === "function" ? value.type.name : typeof value.type === "string" ? value.type : "") + ">"
    if (depth > 3) return isList ? "[…]" : "{…}"
    var inside = seen.concat([value])
    var each = function (item) { return describe(item, depth + 1, inside) }
    var some = function (items) { return items.length > 100 ? items.slice(0, 100).concat(["…"]) : items }
    var name = value.constructor && value.constructor !== Object && !Array.isArray(value) ? value.constructor.name + " " : ""
    if (isList) return name + "[" + some(Array.from(value).slice(0, 101).map(each)).join(", ") + "]"
    if (value instanceof Set) return name + "{" + some(Array.from(value).map(each)).join(", ") + "}"
    if (value instanceof Map) return name + "{" + some(Array.from(value).map(function (pair) { return each(pair[0]) + " => " + each(pair[1]) })).join(", ") + "}"
    var fields = Object.keys(value).map(function (key) {
      return (/^[\p{ID_Start}$_][\p{ID_Continue}$]*$/u.test(key) ? key : quote(key)) + ": " + each(value[key])
    })
    return name + "{" + some(fields).join(", ") + "}"
  }
  var part = function (value) {
    if (typeof value === "string") return { kind: "text", text: value }
    var text
    try { text = describe(value, 0, []) } catch (error) { text = Object.prototype.toString.call(value) }
    return { kind: typeof value === "number" || typeof value === "bigint" ? "number" : "other", text: text }
  }
  var logger = function (level, native) {
    return function () {
      var values = Array.prototype.slice.call(arguments)
      add({ level: level, parts: values.map(part) })
      native.apply(console, values)
    }
  }
  console.log = logger("log", console.log)
  console.info = logger("log", console.info)
  console.debug = logger("log", console.debug)
  console.table = logger("log", console.table)
  console.warn = logger("warn", console.warn)
  console.error = logger("error", console.error)
  console.clear = function () { queue = []; count = 0; send({ type: "start" }) }
  window.alert = function (value) { add({ level: "log", parts: [{ kind: "other", text: "alert:" }, { kind: "text", text: String(value) }] }) }

  var loopError = null, loopPlace = "", steps = 0, since = 0
  window.__loop = function (place) {
    if (!steps++) { since = clock(); later(function () { steps = 0 }, 0) }
    if (steps % 500 === 0 && clock() - since > maxLoopMs) {
      loopPlace = place
      throw (loopError = new Error(texts.loop))
    }
    return true
  }

  var running = null
  var fail = function (error, message, place) {
    if (error && error === loopError) { message = texts.loop; place = loopPlace }
    add({ level: "error", parts: [{ kind: "text", text: message }], place: place }, true)
  }
  // Where an error of a script that is not running now began, from its own list of calls.
  var placeOf = function (error) {
    var found = error instanceof Error && /(script\.js|index\.html|App\.jsx)\?(\d+):(\d+)/.exec(error.stack || "")
    var script = found && scripts[found[2]]
    return script ? script.file + ":" + (Number(found[3]) + script.start) : undefined
  }
  window.addEventListener("error", function (event) {
    if (event.target !== window) {
      var file = event.target.getAttribute && (event.target.getAttribute("src") || event.target.getAttribute("href"))
      if (file) fail(null, "Failed to load: " + file)
      return
    }
    var script = scripts.filter(function (one, i) { return (event.filename || "").endsWith(one.file + "?" + i) })[0]
    // React calls the student's code, and it reports the errors itself.
    if (!script && placeOf(event.error)) return fail(event.error, event.message, placeOf(event.error))
    script = script || running
    // Chrome names the call in __run that started a script it could not read.
    var message = event.message.replace("Failed to execute 'appendChild' on 'Node': ", "")
    fail(event.error, message, script && event.lineno ? script.file + ":" + (event.lineno + script.start) : undefined)
  }, true)
  window.addEventListener("unhandledrejection", function (event) {
    var reason = event.reason
    fail(
      reason,
      "Uncaught (in promise) " + (reason instanceof Error ? reason.name + ": " + reason.message : part(reason).text),
      // This event has no line number.
      placeOf(reason)
    )
  })

  var items = new Map(Object.entries(saved))
  var keep = function (next) {
    var size = 0
    next.forEach(function (value, key) { size += key.length + value.length })
    if (size > maxSaved) throw new DOMException("Setting the value exceeded the quota.", "QuotaExceededError")
    items = next
    send({ type: "storage", items: Object.fromEntries(items) })
  }
  var change = function (edit) { var next = new Map(items); edit(next); keep(next) }
  var storage = {
    getItem: function (key) { return items.has(String(key)) ? items.get(String(key)) : null },
    setItem: function (key, value) { change(function (next) { next.set(String(key), String(value)) }) },
    removeItem: function (key) { change(function (next) { next.delete(String(key)) }) },
    clear: function () { keep(new Map()) },
    key: function (index) { var name = Array.from(items.keys())[index]; return name === undefined ? null : name },
    get length() { return items.size }
  }
  Object.defineProperty(window, "localStorage", { value: storage, configurable: true })

  window.fetch = function (input) {
    var address = input instanceof Request ? input.url : String(input)
    // Made here, so that it remembers which line called fetch.
    var error = new TypeError("Failed to fetch")
    return new Promise(function (resolve, reject) {
      later(function () {
        if (/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(address)) {
          add({ level: "warn", parts: [{ kind: "text", text: texts.fetchBlocked }] })
          return reject(error)
        }
        if (dataFile && address.replace(/[?#].*$/, "").replace(/^\.\//, "") === dataFile.name) {
          return resolve(new Response(dataFile.text, { headers: { "Content-Type": "application/json" } }))
        }
        fail(null, "GET " + address + " 404 (Not Found)")
        resolve(new Response("", { status: 404, statusText: "Not Found" }))
      }, fetchMs)
    })
  }

  window.__run = function (index, isDeferred) {
    var run = function () {
      var element = document.createElement("script")
      running = scripts[index]
      element.textContent = running.code + "\n//# sourceURL=" + running.file + "?" + index
      document.head.appendChild(element)
      element.remove()
    }
    // Before DOMContentLoaded, like a real deferred script, so that it can still listen for it.
    if (isDeferred && document.readyState === "loading") document.addEventListener("readystatechange", run, { once: true })
    else run()
  }

  // For the React preview, which takes this away again before the student's code runs.
  window.__tools = { send: send, fail: fail, placeOf: placeOf, describe: function (value) { return describe(value, 0, []) } }
  send({ type: "start" })
  var tell = function () {
    var root = document.documentElement
    var height = root.scrollHeight > window.innerHeight ? root.scrollHeight : root.getBoundingClientRect().height
    send({ type: "height", height: Math.ceil(height) })
  }
  new ResizeObserver(tell).observe(document.documentElement)
  window.addEventListener("load", tell)
})`

/** The dividers of a ```js-live lesson block. */
const SCRIPT_DIVIDER = /^=== script\.js ===$/m
const STYLE_DIVIDER = /^=== style\.css ===$/m
const DATA_DIVIDER = /^=== (data\/[\w-]+\.json) ===$/m

/**
 * Splits a ```js-live block into its files, in this order: the page, style.css,
 * one data/….json and script.js. Without a script.js divider the whole block is
 * the script. Without a page, the editor shows only a console.
 */
export function splitJsFiles(source: string): { html?: string; css?: string; data?: IDataFile; js: string } {
  const [rest, js] = source.split(SCRIPT_DIVIDER)
  if (js === undefined) return { js: rest.trim() }
  const [page, dataName, dataText] = rest.split(DATA_DIVIDER)
  const [html, css] = page.split(STYLE_DIVIDER)
  return {
    html: html.trim() || undefined,
    css: css?.trim(),
    data: dataName ? { name: dataName, text: dataText.trim() } : undefined,
    js: js.trim(),
  }
}

export interface IScript {
  file: string
  /** Lines above it in its file. */
  start: number
  code: string
}

/** Text that is safe inside a <script> of ours. */
export const toScriptJson = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c")

/**
 * Puts script.js into the page, with the same rule as style.css: a full page
 * needs a correct <script src="script.js">, and a short example always gets it,
 * at the end. Scripts written in the page itself run too.
 */
function attachScripts(html: string, js: string): { page: string; scripts: IScript[] } {
  const scripts: IScript[] = []
  const add = (file: string, code: string, start: number, isDeferred: boolean) => {
    scripts.push({ file, start, code })
    return `<script>__run(${scripts.length - 1},${isDeferred})</script>`
  }

  const page = html.replace(/<!--[\s\S]*?-->|<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi, (tag, attributes: string | undefined, code: string, at: number) => {
    if (attributes === undefined) return tag
    const src = attributes.match(/\ssrc\s*=\s*["']?([^"'\s>]*)/i)?.[1]
    const type = attributes.match(/\stype\s*=\s*["']?([^"'\s>]*)/i)?.[1]?.toLowerCase()
    const isModule = type === "module"
    if (type && !isModule && type !== "text/javascript") return tag
    if (src === undefined) return add("index.html", code, html.slice(0, at + tag.indexOf(">")).split("\n").length - 1, isModule)
    if (!/^(?:\.\/)?script\.js$/.test(src)) return tag
    return add("script.js", js, 0, isModule || /\sdefer\b/i.test(attributes))
  })
  return { page: /<head[\s>]/i.test(html) ? page : page + add("script.js", js, 0, false), scripts }
}

/** The script that runs first in the frame. */
export function buildRuntime(scripts: IScript[], texts: IPreviewTexts, saved: TSavedItems, data?: IDataFile): string {
  const guarded = scripts.map((script) => ({
    ...script,
    code: guardLoops(script.code, (line) => `__loop(${JSON.stringify(`${script.file}:${line + script.start}`)})`),
  }))
  const values = [guarded, { loop: texts.loop, tooMany: texts.tooMany, fetchBlocked: texts.fetchBlocked }, MAX_ENTRIES, MAX_LOOP_MS, saved, MAX_SAVED, data ?? null, FETCH_MS]
  return `<script>${RUNTIME}(${values.map(toScriptJson).join(",")})</script>`
}

export function buildJsPreviewDocument(
  files: { html: string; css?: string; js: string; data?: IDataFile },
  theme: "light" | "dark",
  origin: string,
  texts: IPreviewTexts,
  saved: TSavedItems = {}
): string {
  const { page, scripts } = attachScripts(files.html, files.js)
  const runtime = `${buildRuntime(scripts, texts, saved, files.data)}<script>delete window.__tools</script>`
  return buildPreviewDocument(page, theme, origin, files.css, {
    policy: previewPolicy(origin),
    start: runtime,
  })
}

const LEVELS: readonly unknown[] = ["log", "warn", "error"] satisfies TConsoleLevel[]
const KINDS: readonly unknown[] = ["text", "string", "number", "other"] satisfies TConsoleKind[]
const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null

/** Checks a message from the frame, which may come from the student's code; null when it is not one of ours. */
export function readPreviewMessage(data: unknown): TPreviewMessage | null {
  if (!isRecord(data)) return null
  if (data.type === "start") return { type: "start" }
  if (data.type === "height") return typeof data.height === "number" && data.height >= 0 ? { type: "height", height: data.height } : null
  if (data.type === "storage") {
    if (!isRecord(data.items)) return null
    const items = Object.entries(data.items).filter((item): item is [string, string] => typeof item[1] === "string")
    const size = items.reduce((sum, [key, value]) => sum + key.length + value.length, 0)
    return size <= MAX_SAVED ? { type: "storage", items: Object.fromEntries(items) } : null
  }
  if (data.type !== "console" || !Array.isArray(data.entries)) return null
  const entries = data.entries.filter(isRecord).map((entry): IConsoleEntry => ({
    level: LEVELS.includes(entry.level) ? (entry.level as TConsoleLevel) : "log",
    parts: (Array.isArray(entry.parts) ? entry.parts : []).filter(isRecord).map((one) => ({
      kind: KINDS.includes(one.kind) ? (one.kind as TConsoleKind) : "text",
      text: String(one.text).slice(0, 5000),
    })),
    ...(typeof entry.place === "string" && { place: entry.place }),
  }))
  return { type: "console", entries }
}
