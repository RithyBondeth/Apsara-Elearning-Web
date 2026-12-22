import { groupTokensByLine, type IToken } from "./html-tokens"

/**
 * A small CSS tokenizer for the practice editor's style.css. Like the HTML one,
 * joining its tokens gives back exactly what was typed.
 *
 * A value runs on until its `;` or `}`, as in a browser, so after a forgotten
 * `;` the next property loses its colour and the mistake is visible.
 */

const PART = /(\/\*[\s\S]*?(?:\*\/|$))|("[^"\n]*"?|'[^'\n]*'?)|([{};])|(:)|(\s+)|(#[\w-]+|[-+]?\.?\d[\w.%]*)|([^\s{};:"'/]+|\/)/g

/** Whether the statement starting here is a rule or @media (`… {`), not `name: value`. */
function opensBlock(rest: string): boolean {
  return rest.replace(/\/\*[\s\S]*?(?:\*\/|$)|"[^"\n]*"?|'[^'\n]*'?/g, "").match(/[{};]/)?.[0] === "{"
}

export function tokenizeCss(source: string): IToken[] {
  const tokens: IToken[] = []
  let depth = 0
  let place: "start" | "selector" | "property" | "value" = "start"
  for (const match of source.matchAll(PART)) {
    const [text, comment, quoted, mark, colon, space, number] = match
    if (comment) tokens.push({ kind: "comment", text })
    else if (space) tokens.push({ kind: "text", text })
    else if (mark) {
      if (text === "{") depth++
      if (text === "}") depth = Math.max(0, depth - 1)
      place = "start"
      tokens.push({ kind: "punct", text })
    } else {
      if (place === "start") place = depth === 0 || opensBlock(source.slice(match.index)) ? "selector" : "property"
      if (quoted) tokens.push({ kind: "string", text })
      else if (place === "selector") tokens.push({ kind: "tag", text })
      else if (colon) {
        place = "value"
        tokens.push({ kind: "punct", text })
      } else if (place === "property") tokens.push({ kind: "attr", text })
      else tokens.push({ kind: number ? "entity" : "text", text })
    }
  }
  return tokens
}

export const tokenizeCssLines = (source: string): IToken[][] => groupTokensByLine(tokenizeCss(source))
