import { groupTokensByLine, type IToken, type TTokenKind } from "./html-tokens"

/**
 * A small JavaScript tokenizer for the practice editor's script.js. Like the
 * others, joining its tokens gives back exactly what was typed. It also finds
 * the loops, so that an endless one can be stopped (see guardLoops).
 */

const KEYWORDS = new Set(
  ("async await break case catch class const continue debugger default delete do else export extends finally for " +
    "function if import in instanceof let new of return static super switch this throw try typeof var void while yield").split(" ")
)
const CONSTANTS = new Set(["true", "false", "null", "undefined", "NaN", "Infinity"])

const SPACE = /\s+/y
const COMMENT = /\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$)/y
const QUOTED = /"(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?/y
const TEMPLATE_PART = /(?:\\[\s\S]|\$(?!\{)|[^`\\$])*/y
const REGEX = /\/(?![*/])(?:\\[^\n]|\[(?:\\[^\n]|[^\]\\\n])*\]|[^/\\[\n])+\/[a-z]*/y
const NUMBER = /(?:0[xXbBoO][\da-fA-F_]+|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][-+]?\d+)?)n?/y
const WORD = /[\p{ID_Start}$_#@][\p{ID_Continue}$\u200c\u200d]*/uy

const JSX_TEXT = /[^{<]+/y
const JSX_NAME = /[\w$.:-]+/y
const JSX_STRING = /"[^"]*"?|'[^']*'?/y
const JSX_START = /<(?=[A-Za-z_$>])/y
const JSX_CLOSE = /<\/\s*/y

/** With `jsx`, tags are allowed where a value may stand, as in App.jsx. */
export function tokenizeJs(source: string, jsx = false): IToken[] {
  const tokens: IToken[] = []
  // What we are inside of: JavaScript brackets, or a JSX tag, its content, or a {…} in it.
  const braces: ("block" | "template" | "tag" | "content")[] = []
  let at = 0
  // The last token that is not a space or comment: it tells a regex from a division.
  let previous: IToken | undefined

  const push = (kind: TTokenKind, text: string) => {
    const token = { kind, text }
    tokens.push(token)
    at += text.length
    if (kind !== "comment" && text.trim()) previous = token
  }
  const read = (pattern: RegExp) => {
    pattern.lastIndex = at
    return pattern.exec(source)?.[0] || null
  }
  /** Reads template text up to its closing backtick or the next `${`. */
  const readTemplate = (opening: string) => {
    at += opening.length
    const text = read(TEMPLATE_PART) ?? ""
    const closed = source[at + text.length] === "`"
    at -= opening.length
    if (opening || text || closed) push("string", opening + text + (closed ? "`" : ""))
    if (!closed && source.startsWith("${", at)) {
      push("punct", "${")
      braces.push("template")
    }
  }

  const openTag = () => {
    push("punct", "<")
    const name = read(JSX_NAME)
    if (name) push("tag", name)
    braces.push("tag")
  }
  /** After an element, `/` divides and `<` compares, as after any other value. */
  const endElement = () => {
    braces.pop()
    previous = { kind: "text", text: "" }
  }

  while (at < source.length) {
    const char = source[at]
    let text: string | null
    const inside = braces.at(-1)
    if (inside === "content") {
      if ((text = read(JSX_TEXT))) push("text", text)
      else if ((text = read(JSX_CLOSE))) {
        push("punct", text)
        const name = read(JSX_NAME)
        if (name) push("tag", name)
        if ((text = read(SPACE))) push("text", text)
        if (source[at] === ">") push("punct", ">")
        endElement()
      } else if (char === "{") {
        push("punct", "{")
        braces.push("block")
      } else openTag()
    } else if (inside === "tag") {
      if ((text = read(SPACE))) push("text", text)
      else if ((text = read(COMMENT))) push("comment", text)
      else if ((text = read(JSX_NAME))) push("attr", text)
      else if ((text = read(JSX_STRING))) push("string", text)
      else if (char === "{") {
        push("punct", "{")
        braces.push("block")
      } else if (source.startsWith("/>", at)) {
        push("punct", "/>")
        endElement()
      } else if (char === "<") openTag()
      else {
        push("punct", char)
        if (char === ">") braces[braces.length - 1] = "content"
      }
    } else if (jsx && char === "<" && startsValue(previous) && read(JSX_START)) openTag()
    else if ((text = read(SPACE))) push("text", text)
    else if ((text = read(COMMENT))) push("comment", text)
    else if (char === '"' || char === "'") push("string", read(QUOTED)!)
    else if (char === "`") readTemplate("`")
    else if (char === "/" && startsValue(previous) && (text = read(REGEX))) push("string", text)
    else if (/[\d.]/.test(char) && (text = read(NUMBER))) push("entity", text)
    else if ((text = read(WORD))) {
      if (previous?.text === ".") push(callsNext(source, at + text.length) ? "attr" : "text", text)
      else if (KEYWORDS.has(text)) push("tag", text)
      else if (CONSTANTS.has(text)) push("entity", text)
      else push(callsNext(source, at + text.length) ? "attr" : "text", text)
    } else {
      push("punct", char)
      if (char === "{") braces.push("block")
      else if (char === "}" && braces.pop() === "template") readTemplate("")
    }
  }
  return tokens
}

const callsNext = (source: string, at: number) => /^\s*\(/.test(source.slice(at, at + 20))

/** Whether a value may come next, so that `/` opens a regex and is not a division. */
function startsValue(previous: IToken | undefined): boolean {
  if (!previous) return true
  if (previous.kind === "tag") return previous.text !== "this" && previous.text !== "super"
  return previous.kind === "punct" && !/[)\]}]/.test(previous.text)
}

export const tokenizeJsLines = (source: string): IToken[][] => groupTokensByLine(tokenizeJs(source))
export const tokenizeJsxLines = (source: string): IToken[][] => groupTokensByLine(tokenizeJs(source, true))

/**
 * Adds a call to every loop, so the preview can stop one that never ends
 * instead of freezing the page. `call` gets the loop's line and returns an
 * expression that is true, or throws.
 *
 * It goes in the condition, which every `while`, `do … while` and `for (;;)`
 * has, or at the start of a `for … of` body. No line is added, so the line
 * numbers in error messages stay right. Broken code is left as typed, so the
 * student sees the browser's own message about it.
 */
export function guardLoops(source: string, call: (line: number) => string): string {
  const tokens: { text: string; kind: TTokenKind; at: number }[] = []
  let at = 0
  for (const token of tokenizeJs(source)) {
    if (token.kind !== "comment" && token.text.trim()) tokens.push({ ...token, at })
    at += token.text.length
  }

  const inserts: { at: number; text: string }[] = []
  tokens.forEach((token, i) => {
    if (token.kind !== "tag" || (token.text !== "while" && token.text !== "for")) return
    const open = tokens[i + 1]?.text === "await" ? i + 2 : i + 1
    if (tokens[open]?.text !== "(") return

    let depth = 0
    let close = open
    const semicolons: number[] = []
    for (; close < tokens.length; close++) {
      const { kind, text } = tokens[close]
      if (kind !== "punct") continue
      if (text === "(" || text === "[" || text === "{" || text === "${") depth++
      else if (text === ")" || text === "]" || text === "}") depth--
      else if (text === ";" && depth === 1) semicolons.push(close)
      if (depth === 0) break
    }
    if (close >= tokens.length) return

    const guard = call(source.slice(0, token.at).split("\n").length)
    if (token.text === "while") {
      if (close > open + 1) inserts.push({ at: tokens[open].at + 1, text: `${guard},` })
    } else if (semicolons.length === 2) {
      const [first, second] = semicolons
      inserts.push({ at: tokens[first].at + 1, text: second > first + 1 ? `${guard},` : guard })
    } else if (semicolons.length === 0 && tokens[close + 1]?.text === "{") {
      inserts.push({ at: tokens[close + 1].at + 1, text: `${guard};` })
    }
  })

  let result = ""
  let last = 0
  for (const insert of inserts.sort((a, b) => a.at - b.at)) {
    result += source.slice(last, insert.at) + insert.text
    last = insert.at
  }
  return result + source.slice(last)
}
