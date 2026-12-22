import { previewStyle } from "@/components/learn/html-playground/html-tokens"
import type { TFiles } from "./git-state"

/**
 * One page of the student's website, as it looks on their computer or on GitHub
 * Pages. The two find files differently, which is why a site can work at home
 * and break online:
 *
 * - Windows and Mac open `Dog.svg` when the file is `dog.svg`. GitHub does not.
 * - `/style.css` means the top of the website. With Live Server that is the
 *   folder itself; online it is `your-name.github.io/`, one level too high.
 */
export type TPlace = "computer" | "online"

const SITE_FOLDER = "my-website"
export const SITE_ADDRESS: Record<TPlace, string> = {
  computer: "http://127.0.0.1:5500/",
  online: `https://your-name.github.io/${SITE_FOLDER}/`,
}

/** The file that an address in a page leads to; null when there is none. */
export function findFile(files: TFiles, address: string, from: string, place: TPlace): string | null {
  const path = address.replace(/[?#].*$/, "")
  const parts = path.startsWith("/") ? [] : from.split("/").slice(0, -1)
  for (const part of path.split("/")) {
    if (part === "..") parts.pop()
    else if (part && part !== ".") parts.push(part)
  }
  if (path.startsWith("/") && place === "online" && parts.shift() !== SITE_FOLDER) return null
  const wanted = `${parts.join("/")}${path.endsWith("/") || parts.length === 0 ? `${parts.length > 0 ? "/" : ""}index.html` : ""}`
  if (wanted in files) return wanted
  if (place === "online") return null
  return Object.keys(files).find((name) => name.toLowerCase() === wanted.toLowerCase()) ?? null
}

const isElsewhere = (address: string) => /^([a-z][a-z0-9+.-]*:|\/\/|#|$)/i.test(address)

const escapeText = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;")

/** A picture is an SVG file in these lessons. Any other kind is drawn as a grey box with its name. */
const toPicture = (name: string, text: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    /<svg\b/i.test(text) ? text : `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="120"><rect width="200" height="120" fill="#94a3b8"/><text x="100" y="65" text-anchor="middle" font-size="14">${escapeText(name)}</text></svg>`
  )}`

export interface ISitePage {
  /** Null when the page itself does not exist. */
  document: string | null
  /** Addresses in the page that lead nowhere, as they are written there. */
  missing: string[]
}

/** Nothing in the page may load or run: pictures and styles are put into it, and the policy blocks the rest. */
export function renderSitePage(files: TFiles, page: string, place: TPlace, theme: "light" | "dark"): ISitePage {
  const name = findFile(files, page, "", place)
  if (!name) return { document: null, missing: [] }
  const missing = new Set<string>()
  const find = (address: string) => {
    const file = findFile(files, address, name, place)
    if (!file) missing.add(address)
    return file
  }
  const read = (tag: string, attribute: string) => new RegExp(`\\s${attribute}\\s*=\\s*("([^"]*)"|'([^']*)')`, "i").exec(tag)?.slice(2).find((one) => one !== undefined)

  const source = files[name]
  const doctype = /^\s*<!doctype[^>]*>/i.exec(source)?.[0] ?? ""
  const body = source.slice(doctype.length).replace(/<!--[\s\S]*?-->|<(link|img|script|a)\b[^>]*>/gi, (tag, element?: string) => {
    const kind = element?.toLowerCase()
    const address = kind && read(tag, kind === "link" || kind === "a" ? "href" : "src")
    if (!address) return tag
    if (kind === "a") {
      if (address.startsWith("#")) return tag
      if (!isElsewhere(address)) find(address)
      // Links stay on the page: the buttons above it change pages.
      return tag.replace(address, "#")
    }
    if (isElsewhere(address)) return tag
    const file = find(address)
    if (kind === "script") return tag.replace(address, "data:,")
    if (kind === "img") return tag.replace(address, () => (file ? toPicture(file, files[file]) : "data:,"))
    if (!/\bstylesheet\b/i.test(read(tag, "rel") ?? "")) return tag
    return file ? `<style>${files[file].replace(/<\/style/gi, "<\\/style")}</style>` : ""
  })
  const policy = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:">`
  return { document: doctype + policy + previewStyle(theme) + body, missing: [...missing] }
}
