/**
 * A small HTML tokenizer for colouring the practice editor. It never changes
 * the text: joining the tokens gives back exactly what was typed, which is what
 * keeps the coloured layer lined up under the textarea.
 */

export type TTokenKind = "text" | "comment" | "punct" | "tag" | "attr" | "string" | "entity"

export interface IToken {
  kind: TTokenKind
  text: string
}

// A comment (or an unclosed one), a tag (or a half-typed one), or an entity.
// `<` only opens a tag when a letter, `/` or `!` follows — as in a browser, so
// `< p>` stays plain text and the mistake is visible.
const CHUNK = /(<!--[\s\S]*?(?:-->|$))|(<[a-zA-Z/!](?:"[^"]*"|'[^']*'|[^'"<>])*(?:["'][^<>]*)?>?)|(&(?:#\d+|#x[\da-f]+|[a-z]\w*);)/gi

const TAG_PART = /(^<[/!]?)([^\s/>]*)|(\/?>$)|("[^"]*"?|'[^']*'?)|([^\s=/>"']+)|([\s=/>]+)/g

function tokenizeTag(tag: string): IToken[] {
  const tokens: IToken[] = []
  for (const [text, open, name, close, quoted, word] of tag.matchAll(TAG_PART)) {
    if (open) {
      tokens.push({ kind: "punct", text: open })
      if (name) tokens.push({ kind: "tag", text: name })
    } else if (close) tokens.push({ kind: "punct", text })
    else if (quoted) tokens.push({ kind: "string", text })
    else if (word) tokens.push({ kind: "attr", text })
    else tokens.push({ kind: "punct", text })
  }
  return tokens
}

export function tokenizeHtml(source: string): IToken[] {
  const tokens: IToken[] = []
  let last = 0
  for (const match of source.matchAll(CHUNK)) {
    const [text, comment, tag] = match
    if (match.index > last) tokens.push({ kind: "text", text: source.slice(last, match.index) })
    if (comment) tokens.push({ kind: "comment", text })
    else if (tag) tokens.push(...tokenizeTag(tag))
    else tokens.push({ kind: "entity", text })
    last = match.index + text.length
  }
  if (last < source.length) tokens.push({ kind: "text", text: source.slice(last) })
  return tokens
}

/** The same tokens grouped by line, for rendering one numbered row per line. */
export function groupTokensByLine(tokens: IToken[]): IToken[][] {
  const lines: IToken[][] = [[]]
  for (const { kind, text } of tokens) {
    text.split("\n").forEach((part, i) => {
      if (i > 0) lines.push([])
      if (part) lines[lines.length - 1].push({ kind, text: part })
    })
  }
  return lines
}

export const tokenizeHtmlLines = (source: string): IToken[][] => groupTokensByLine(tokenizeHtml(source))

/** The line between the two files of a ```css-live lesson block. */
const FILE_DIVIDER = /^=== style\.css ===$/m

/** Splits a ```css-live block into its index.html and style.css. */
export function splitLiveFiles(source: string): { html: string; css: string } {
  const [html, css = ""] = source.split(FILE_DIVIDER)
  return { html: html.trim(), css: css.trim() }
}

/**
 * Puts style.css into the page. A full page (one with a <head>) gets it only
 * where it links to it, so a missing or misspelt <link> fails here as it would
 * in the student's own folder. A short example has no <head>, and always gets it.
 * Tailwind's script tag counts as a link too: `css` is then what it would make.
 */
function attachStylesheet(html: string, css: string): string {
  const style = `<style>${css.replace(/<\/(?=style)/gi, "<\\/")}</style>`
  if (!/<head[\s>]/i.test(html)) return style + html
  return html.replace(/<!--[\s\S]*?-->|<link\b[^>]*>|<script\b[^>]*@tailwindcss\/browser[^>]*>\s*<\/script>/gi, (tag) =>
    /^<script/i.test(tag) || /\srel\s*=\s*["']?stylesheet\b/i.test(tag) && /\shref\s*=\s*["']?(?:\.\/)?style\.css["'\s>/]/i.test(tag) && !tag.startsWith("<!--")
      ? style
      : tag
  )
}

/** What a browser tab would show: the page's <title>, or null without one. */
export function readPageTitle(source: string): string | null {
  const title = source
    .replace(/<!--[\s\S]*?-->/g, "")
    .match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]
    .replace(/\s+/g, " ")
    .trim()
  return title || null
}

/* Latin keeps the browser's usual serif. For Khmer, macOS needs help: its
   default looks bold at every weight and its plain font has no bold at all, so
   either way <strong> would look the same as normal text. "Khmer Preview" pairs
   the plain one with the real bold; other systems use their own Khmer font. */
const PREVIEW_FONT_FACES =
  '@font-face{font-family:"Khmer Preview";font-weight:400;src:local("Khmer Sangam MN"),local("KhmerSangamMN")}' +
  '@font-face{font-family:"Khmer Preview";font-weight:700;src:local("Khmer MN Bold"),local("KhmerMN-Bold")}'
const PREVIEW_FONTS =
  '"Times New Roman","Khmer Preview","Khmer Sangam MN","Khmer UI","Leelawadee UI","Noto Sans Khmer",serif'

/** The colour scheme and fonts of a preview. `:where()` has no specificity, so any CSS in the page wins. */
export const previewStyle = (theme: "light" | "dark", hasOwnFont = false) =>
  `<style>${PREVIEW_FONT_FACES}:where(html){color-scheme:${theme}${hasOwnFont ? "" : `;font-family:${PREVIEW_FONTS}`}}</style>`

/**
 * Where the student's page pretends to live. It holds sample pages, pictures
 * and media, so `href="about.html"` and `src="images/school.jpg"` work in the
 * preview exactly as they would in the student's own website folder.
 */
export const PREVIEW_FOLDER = "/content/html-course/"

/**
 * What an address bar would show once a link or form has moved the preview to
 * a sample page, e.g. `thanks.html?name=Dara`; null on the student's own page.
 * Decoded, because Khmer is unreadable percent-encoded.
 */
export function readPreviewAddress(url: string | undefined): string | null {
  const start = url?.indexOf(PREVIEW_FOLDER) ?? -1
  if (!url || start < 0) return null
  const address = url.slice(start + PREVIEW_FOLDER.length)
  try {
    return decodeURIComponent(address.replace(/\+/g, " "))
  } catch {
    return address
  }
}

/**
 * The document for the preview frame: the student's page plus a colour scheme
 * and fonts, so an unstyled page follows the editor's light/dark switch. The
 * style goes after the doctype, which has to stay first.
 *
 * A <base> would send `#section` links to the folder instead of down the page,
 * so those are pointed back at the preview document itself. The <base> needs
 * the full origin: a srcdoc frame has no address of its own to resolve it from.
 *
 * The policy lets a form go only to our sample pages. Without it, pasted code
 * could send what a student types to another site, or post to this one with
 * their sign-in. It comes first, and a page can only ever tighten it.
 *
 * `css` is the style.css of an editor that has one; see attachStylesheet.
 * An editor with a script.js adds a stricter policy, and a script that runs first.
 * Tailwind sets the page's font itself, in a layer that any other font would beat.
 */
export function buildPreviewDocument(
  source: string,
  theme: "light" | "dark",
  origin: string,
  css?: string,
  { policy, start = "", hasOwnFont }: { policy?: string; start?: string; hasOwnFont?: boolean } = {}
): string {
  const folder = `${origin}${PREVIEW_FOLDER}`
  const base = `<meta http-equiv="Content-Security-Policy" content="${policy ?? `form-action ${folder}`}"><base href="${folder}">${previewStyle(theme, hasOwnFont)}${start}`
  const doctype = source.match(/^\s*<!doctype[^>]*>/i)?.[0] ?? ""
  const page = source.slice(doctype.length).replace(/(<a\b[^>]*?\shref\s*=\s*["']?)#/gi, "$1about:srcdoc#")
  return doctype + base + (css === undefined ? page : attachStylesheet(page, css))
}
