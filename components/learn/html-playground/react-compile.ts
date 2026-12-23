import { Parser, type Node } from "acorn"
import jsx from "acorn-jsx"
import { tokenizeJs } from "./js-tokens"

/**
 * Turns App.jsx into JavaScript that a browser can run, as a real React project
 * does. JSX becomes React.createElement calls, and `import … from "react"` and
 * `export default` become plain code, because the preview runs one script.
 *
 * Only the JSX signs are replaced, each where it stands, so every line keeps
 * its number and error messages point at what the student typed.
 *
 * Import this file only with `import()`: only the React lessons need it.
 */

export type TJsxProblem =
  | "closingTag"
  | "adjacent"
  | "unclosed"
  | "string"
  | "import"
  | "returnAlone"
  | "syntax"

export interface IJsxProblem {
  kind: TJsxProblem
  line: number
  /** The tag or file that the message is about. */
  name?: string
}

export interface IReactCode {
  code: string
  /** The names that a component gives its useState values, in order: `{ App: ["count"] }`. */
  states: Record<string, string[]>
  /** Every word in the code's strings. Tailwind finds the class names among them. */
  words: string[]
}

type TAny = Node & Record<string, any> // eslint-disable-line @typescript-eslint/no-explicit-any

const JsxParser = Parser.extend(jsx())

class ProblemError extends Error {
  constructor(readonly problem: IJsxProblem) {
    super(problem.kind)
  }
}

export function compileReact(source: string): IReactCode | { problem: IJsxProblem } {
  try {
    return compile(source)
  } catch (error) {
    if (error instanceof ProblemError) return { problem: error.problem }
    return { problem: readSyntaxError(error, source) }
  }
}

function readSyntaxError(error: unknown, source: string): IJsxProblem {
  const { message = "", loc } = error as { message?: string; loc?: { line: number } }
  const line = loc?.line ?? 1
  const tag = message.match(/closing tag for <([^>]*)>/)
  if (tag) return { kind: "closingTag", line, name: tag[1] }
  if (/^Adjacent JSX/.test(message)) return { kind: "adjacent", line }
  if (/^Unterminated (string|template)/.test(message)) return { kind: "string", line }
  const unclosed = findUnclosedTag(source)
  if (unclosed) return unclosed
  // The code ended inside a tag or a bracket, so its last line says nothing useful.
  const isAtEnd = line >= source.trimEnd().split("\n").length
  if (/^Unterminated JSX/.test(message)) return { kind: "unclosed", line }
  return { kind: isAtEnd ? "unclosed" : "syntax", line }
}

/**
 * The parser reads past a forgotten closing tag, up to the end of the file. This
 * finds the first closing tag that does not fit, or the tag that never closes.
 */
function findUnclosedTag(source: string): IJsxProblem | null {
  const open: { name: string; line: number }[] = []
  const tokens = tokenizeJs(source, true)
  let line = 1
  for (const [i, { kind, text }] of tokens.entries()) {
    const next = tokens[i + 1]
    const name = next?.kind === "tag" ? next.text : ""
    if (kind === "punct" && text === "<" && (name || next?.text === ">")) open.push({ name, line })
    if (kind === "punct" && text === "/>") open.pop()
    if (kind === "punct" && text.startsWith("</")) {
      const last = open.pop()
      if (last && last.name !== name) return { kind: "closingTag", line, name: last.name }
    }
    line += text.split("\n").length - 1
  }
  const last = open.at(-1)
  return last ? { kind: "closingTag", ...last } : null
}

/** The text of JSX as React shows it: line breaks and the spaces around them disappear. */
function cleanText(text: string): string {
  const lines = text.split(/\r?\n/)
  return lines
    .map((line, i) => (i > 0 ? line.replace(/^[ \t]+/, "") : line))
    .map((line, i) => (i < lines.length - 1 ? line.replace(/[ \t]+$/, "") : line))
    .filter(Boolean)
    .join(" ")
}

const lineBreaks = (text: string) => "\n".repeat(text.split("\n").length - 1)

function compile(source: string): IReactCode {
  const program = JsxParser.parse(source, { ecmaVersion: "latest", sourceType: "module", locations: true }) as TAny
  const edits: { start: number; end: number; text: string }[] = []
  const states: Record<string, string[]> = {}
  const words = new Set<string>()

  /** Replaces a part, keeping its line breaks. */
  const replace = (start: number, end: number, text: string) => edits.push({ start, end, text: text + lineBreaks(source.slice(start, end)) })
  const addWords = (text: string) => text.split(/\s+/).forEach((word) => word && words.add(word))

  const nameOf = (name: TAny): string => {
    if (name.type === "JSXNamespacedName") return JSON.stringify(`${name.namespace.name}:${name.name.name}`)
    if (name.type === "JSXMemberExpression") return source.slice(name.start, name.end)
    return /^[a-z]|-/.test(name.name) ? JSON.stringify(name.name) : name.name
  }

  const editElement = (node: TAny) => {
    const opening: TAny = node.openingElement ?? node.openingFragment
    const closing: TAny | null = node.closingElement ?? node.closingFragment
    const isFragment = node.type === "JSXFragment"
    const attributes: TAny[] = isFragment ? [] : opening.attributes

    const nameEnd = isFragment ? opening.end : opening.name.end
    replace(opening.start, nameEnd, `React.createElement(${isFragment ? "React.Fragment" : nameOf(opening.name)},${attributes.length ? "{" : "null"}`)
    for (const attribute of attributes) {
      if (attribute.type === "JSXSpreadAttribute") {
        edits.push({ start: attribute.start, end: attribute.start + 1, text: "" }, { start: attribute.end - 1, end: attribute.end, text: "," })
        continue
      }
      const { name, value } = attribute
      const key = name.type === "JSXNamespacedName" ? nameOf(name) : JSON.stringify(name.name)
      if (!value) replace(attribute.start, attribute.end, `${key}:true,`)
      else {
        replace(attribute.start, value.start, `${key}:`)
        if (value.type === "Literal") {
          addWords(String(value.value))
          replace(value.start, value.end, `${JSON.stringify(value.value)},`)
        } else if (value.type === "JSXExpressionContainer") {
          edits.push({ start: value.start, end: value.start + 1, text: "(" }, { start: value.end - 1, end: value.end, text: ")," })
        } else edits.push({ start: value.end, end: value.end, text: "," })
      }
    }
    const tagEnd = opening.end - (opening.selfClosing ? 2 : 1)
    if (!isFragment) edits.push({ start: tagEnd, end: opening.end, text: (attributes.length ? "}" : "") + (closing ? "" : ")") })

    for (const child of node.children as TAny[]) {
      if (child.type === "JSXText") {
        const text = cleanText(child.value)
        replace(child.start, child.end, text ? `,${JSON.stringify(text)}` : "")
      } else if (child.type === "JSXExpressionContainer") {
        if (child.expression.type === "JSXEmptyExpression") replace(child.start, child.end, "")
        else edits.push({ start: child.start, end: child.start + 1, text: ",(" }, { start: child.end - 1, end: child.end, text: ")" })
      } else edits.push({ start: child.start, end: child.start, text: "," })
    }
    if (closing) replace(closing.start, closing.end, ")")
  }

  const editModule = (node: TAny) => {
    if (node.type === "ImportDeclaration") {
      const from = String(node.source.value)
      if (from.endsWith(".css")) return replace(node.start, node.end, "")
      if (from !== "react") throw new ProblemError({ kind: "import", line: node.loc!.start.line, name: from })
      const named = node.specifiers.filter((one: TAny) => one.type === "ImportSpecifier")
      const whole = node.specifiers.find((one: TAny) => one.type !== "ImportSpecifier")
      const parts = [
        whole && whole.local.name !== "React" ? `const ${whole.local.name} = React;` : "",
        named.length ? `const { ${named.map((one: TAny) => `${one.imported.name}: ${one.local.name}`).join(", ")} } = React;` : "",
      ]
      return replace(node.start, node.end, parts.join(" "))
    }
    if (node.type === "ExportDefaultDeclaration") {
      const { declaration } = node
      const isNamed = /Declaration$/.test(declaration.type) && declaration.id
      return replace(node.start, declaration.start, isNamed ? "" : "const __default = ")
    }
    if (node.type === "ExportNamedDeclaration" && node.declaration) replace(node.start, node.declaration.start, "")
  }

  const readStates = (name: string | undefined, body: TAny | undefined) => {
    if (!name || !/^\p{Lu}/u.test(name) || body?.type !== "BlockStatement") return
    states[name] = (body.body as TAny[])
      .filter((statement) => statement.type === "VariableDeclaration")
      .flatMap((statement) => statement.declarations as TAny[])
      .filter(({ id, init }) => {
        const called = init?.type === "CallExpression" ? (init.callee.property ?? init.callee).name : ""
        // `const [items, setItems] = useSaved(…)`: a hook of the student's own, around one useState.
        return called === "useState" || (id.type === "ArrayPattern" && /^use\p{Lu}/u.test(called))
      })
      .map(({ id }) => (id.type === "ArrayPattern" ? id.elements[0]?.name : id.name) ?? "")
  }

  const isJsx = (node?: TAny | null) => node?.type === "JSXElement" || node?.type === "JSXFragment"

  const visit = (node: TAny) => {
    if (isJsx(node)) editElement(node)
    else if (/^(Import|Export)/.test(node.type)) editModule(node)
    else if (node.type === "FunctionDeclaration") readStates(node.id?.name, node.body)
    else if (node.type === "VariableDeclarator" && /Function/.test(node.init?.type ?? "")) readStates(node.id.name, node.init.body)
    else if (node.type === "Literal" && typeof node.value === "string") addWords(node.value)
    else if (node.type === "TemplateElement") addWords(node.value.cooked ?? "")
    else if (node.type === "BlockStatement") {
      // `return` with the JSX on the next line gives back nothing at all.
      node.body.forEach((statement: TAny, i: number) => {
        const next: TAny | undefined = node.body[i + 1]
        if (statement.type === "ReturnStatement" && !statement.argument && next?.type === "ExpressionStatement" && isJsx(next.expression)) {
          throw new ProblemError({ kind: "returnAlone", line: statement.loc!.start.line })
        }
      })
    }
    for (const value of Object.values(node)) {
      for (const child of Array.isArray(value) ? value : [value]) {
        if (typeof child?.type === "string") visit(child)
      }
    }
  }
  visit(program)

  let code = ""
  let at = 0
  // Edits never overlap. Two at one place are an insertion and what follows it.
  for (const { start, end, text } of edits.sort((a, b) => a.start - b.start || a.end - b.end)) {
    code += source.slice(at, start) + text
    at = end
  }
  code += source.slice(at)

  const main = (program.body as TAny[]).find((node) => node.type === "ExportDefaultDeclaration")?.declaration
  const name = main?.id?.name ?? (main ? "__default" : "App")
  return {
    // A function of its own keeps the student's names apart from the browser's.
    code: `(function(){"use strict";${code}\n;__mount(typeof ${name}==="undefined"?undefined:${name},${JSON.stringify(states)})})()`,
    states,
    words: [...words],
  }
}
