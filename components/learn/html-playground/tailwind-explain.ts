/**
 * Turns Tailwind's compiled CSS into the CSS a student would write by hand, for
 * the "click a class" panel. `p-4` compiles to `calc(var(--spacing) * 4)`; the
 * panel shows `padding: 1rem; /* 16px *\/`.
 */

interface IBlock {
  /** A selector, or an at-rule with its condition. */
  head: string
  /** `property: value` lines, in order. */
  lines: string[]
  blocks: IBlock[]
}

export interface IClassCss {
  /** Readable CSS, ready to show. */
  css: string
  /** The first colour in it, for a swatch. */
  color?: string
}

/** Reads CSS into nested blocks. It is only ever given Tailwind's own output. */
export function parseBlocks(css: string): IBlock {
  const root: IBlock = { head: "", lines: [], blocks: [] }
  const open = [root]
  let text = ""
  let quote = ""
  for (let i = 0; i < css.length; i++) {
    const char = css[i]
    const block = open[open.length - 1]
    if (char === "\\") {
      text += char + (css[++i] ?? "")
    } else if (quote) {
      text += char
      if (char === quote) quote = ""
    } else if (char === '"' || char === "'") {
      quote = char
      text += char
    } else if (char === "{") {
      const child: IBlock = { head: text.trim(), lines: [], blocks: [] }
      block.blocks.push(child)
      open.push(child)
      text = ""
    } else if (char === ";" || char === "}") {
      if (text.trim()) block.lines.push(text.trim())
      text = ""
      if (char === "}" && open.length > 1) open.pop()
    } else text += char
  }
  return root
}

const unescapeName = (name: string) => name.replace(/\\([\da-f]{1,6}) ?|\\(.)/gi, (_, hex, char) => (hex ? String.fromCodePoint(parseInt(hex, 16)) : char))

/** Splits at commas that are not inside brackets. */
function splitList(value: string): string[] {
  const parts = [""]
  let depth = 0
  for (const char of value) {
    if (char === "(") depth++
    if (char === ")") depth--
    if (char === "," && depth === 0) parts.push("")
    else parts[parts.length - 1] += char
  }
  return parts.map((part) => part.trim())
}

type TVariables = Map<string, string>

/**
 * Replaces Tailwind's internal variables: by the value this class gives them, or
 * else by their fallback, or else by the value they start with. Shadows that
 * nothing sets are left out.
 */
function resolveVariables(value: string, own: TVariables, initial: TVariables): string {
  let result = value
  for (let guard = 0; guard < 50; guard++) {
    const start = result.indexOf("var(--tw-")
    if (start < 0) break
    let end = start + 4
    for (let depth = 1; depth > 0 && end < result.length; end++) {
      if (result[end] === "(") depth++
      if (result[end] === ")") depth--
    }
    const [name, ...fallback] = splitList(result.slice(start + 4, end - 1))
    result = result.slice(0, start) + (own.get(name) ?? (fallback.length > 0 ? fallback.join(", ") : initial.get(name) ?? "")) + result.slice(end)
  }
  const parts = splitList(result.replace(/\s+/g, " ").trim())
  return parts.length > 1 ? parts.filter((part) => part && part !== "0 0 #0000").join(", ") : parts[0]
}

const round = (n: number) => String(Math.round(n * 1000) / 1000)

function simplifyValue(value: string): string {
  let result = value.replace("calc(infinity * 1px)", "9999px")
  // Sums inside sums: work outwards until nothing changes.
  for (let before = ""; before !== result; ) {
    before = result
    result = result
      .replace(/calc\(([^()+]+?) \+ (?:0(?:px)?)?\)/g, "$1")
      .replace(/calc\(1 - ([\d.]+)\)/g, (_, n) => round(1 - Number(n)))
      .replace(/calc\((-?[\d.]+)(rem|px|%|deg)? \* (-?[\d.]+)\)/g, (_, a, unit = "", b) => round(Number(a) * Number(b)) + unit)
      .replace(/calc\(([\d.]+) \/ ([\d.]+)( \* 100%)?\)/g, (_, a, b, percent) => (percent ? `${round((Number(a) / Number(b)) * 100)}%` : round(Number(a) / Number(b))))
  }
  return result.replace(/(?<![\d.])-?0(rem|px)\b/g, "0")
}

/** `1rem` means little to a beginner without its size in pixels. */
function pixelNote(value: string): string {
  const sizes = [...value.matchAll(/(-?[\d.]+)rem\b/g)].map(([, n]) => `${round(Number(n) * 16)}px`)
  return sizes.length > 0 && sizes.length <= 2 ? ` /* ${sizes.join(" ")} */` : ""
}

/** The CSS course teaches sides by name: `padding-left`, not `padding-inline`. */
const SIDES: Record<string, [string, string]> = {
  "padding-inline": ["padding-left", "padding-right"],
  "padding-block": ["padding-top", "padding-bottom"],
  "margin-inline": ["margin-left", "margin-right"],
  "margin-block": ["margin-top", "margin-bottom"],
}
const SIDE_NAMES: Record<string, string> = { "margin-block-start": "margin-top", "margin-block-end": "margin-bottom", "margin-inline-start": "margin-left", "margin-inline-end": "margin-right" }

function shortenValue(name: string, value: string, own: TVariables): string {
  // The colours come from other classes: from-… and to-….
  if (/^(linear|radial|conic)-gradient\(\)$/.test(value)) return value.replace("()", `(${(own.get("--tw-gradient-position") ?? "").replace(/ ?in oklab/, "")}, …)`).replace("(, ", "(")
  const parts = value.split(", ")
  return name === "transition-property" && parts.length > 6 ? `${parts.slice(0, 3).join(", ")}, …` : value
}

function readableLines(lines: string[], initial: TVariables): string[] {
  const pairs = lines.map((line) => [line.slice(0, line.indexOf(":")).trim(), line.slice(line.indexOf(":") + 1).trim()] as const)
  const own = new Map(pairs.filter(([name]) => name.startsWith("--tw-")))
  const shown = pairs.filter(([name]) => !name.startsWith("--tw-"))
  return (shown.length > 0 ? shown : pairs.slice(0, 1))
    .map(([name, value]) => [name, shortenValue(name, simplifyValue(resolveVariables(value, own, initial)), own)] as const)
    .filter(([, value]) => value)
    .flatMap(([name, value]) => (SIDES[name] ?? [SIDE_NAMES[name] ?? name]).map((side) => `${side}: ${value};${pixelNote(value)}`))
}

/** Students learned `min-width` in pixels, so the breakpoints are shown that way. */
const readableCondition = (head: string) =>
  head.replace(/\(width >= ([\d.]+)rem\)/g, (_, n) => `(min-width: ${round(Number(n) * 16)}px)`).replace(/\(width < ([\d.]+)rem\)/g, (_, n) => `(max-width: ${round(Number(n) * 16 - 0.02)}px)`)

const indent = (text: string) => text.replace(/^(?=.)/gm, "  ")

const readableSelector = (selector: string) =>
  selector.replace(/^:where\((.*)\)$/, "$1").replace(/^(.+?):is\(:where\((\.[^)]+)\)(:[\w-]+) \*\)$/, "$2$3 $1")

/** Writes a rule without nesting, which the CSS course does not teach. */
function writeRule(selector: string, block: IBlock, initial: TVariables): string[] {
  const lines = readableLines(block.lines, initial)
  const rules = lines.length > 0 ? [`${selector} {\n${indent(lines.join("\n"))}\n}`] : []
  for (const child of block.blocks) {
    if (child.head.startsWith("@")) {
      const inner = writeRule(selector, child, initial)
      // Browsers without a mouse skip hover styles; that detail would only distract.
      // `@supports` repeats a line for older browsers.
      if (child.head === "@media (hover: hover)") rules.push(...inner)
      else if (!child.head.startsWith("@supports") && inner.length > 0) rules.push(`${readableCondition(child.head)} {\n${indent(inner.join("\n\n"))}\n}`)
    } else rules.push(...writeRule(readableSelector(child.head.replaceAll("&", selector)), child, initial))
  }
  return rules
}

const LAYERS = ["@layer utilities", "@layer components"]
const COLOR = /#[\da-f]{3,8}\b|(?:oklch|rgba?|hsla?)\([^()]*\)/i

/** The readable CSS of every class that `css` styles. */
export function explainClasses(css: string): Record<string, IClassCss> {
  const classes: Record<string, IClassCss> = Object.create(null)
  const root = parseBlocks(css)
  const initial: TVariables = new Map(
    root.blocks
      .filter(({ head }) => head.startsWith("@property "))
      .map(({ head, lines }) => [head.slice("@property ".length), lines.find((line) => line.startsWith("initial-value:"))?.slice("initial-value:".length).trim() ?? ""])
  )
  const read = (block: IBlock) => {
    const name = block.head.match(/^\.((?:\\.|[\w-])+)$/)?.[1]
    if (!name) return
    const rules = writeRule(block.head, block, initial)
    if (rules.length === 0) return
    const text = [classes[unescapeName(name)]?.css, ...rules].filter(Boolean).join("\n\n")
    classes[unescapeName(name)] = { css: text, color: /shadow/.test(text) ? undefined : text.match(COLOR)?.[0] }
  }
  for (const layer of root.blocks) {
    if (LAYERS.includes(layer.head)) layer.blocks.forEach(read)
    else read(layer)
  }
  return classes
}
