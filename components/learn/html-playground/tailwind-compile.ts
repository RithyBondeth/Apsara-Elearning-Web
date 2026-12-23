import { compile } from "tailwindcss"
import { explainClasses, type IClassCss } from "./tailwind-explain"
import { TAILWIND_SHEETS } from "./tailwind-sheets"

/**
 * Runs Tailwind on a student's page, here in our own page. The preview gets only
 * the finished CSS, so its frame still needs no scripts (see PREVIEW_SANDBOX).
 *
 * Import this file only with `import()`: it is about 76 KB, and only the
 * Tailwind lessons need it.
 *
 * Student CSS may set a theme and write rules. It cannot load anything: every
 * other stylesheet, plugin or config is refused, and so is `@source`, which can
 * ask for millions of classes and freeze the page.
 */

export type TTailwindProblem =
  | { kind: "unknownApply"; name: string }
  | { kind: "blocked" }
  | { kind: "syntax" }

export interface ITailwindResult {
  css: string
  /** The page's classes in order of appearance. `css` is missing when Tailwind does not know one. */
  classes: ({ name: string } & Partial<IClassCss>)[]
  problem?: TTailwindProblem
}

class BlockedError extends Error {}

/* Phones and computers have Khmer fonts of their own, but the plain one macOS
   picks has no bold. "Khmer Preview" (see previewStyle) does. */
const KHMER_FONT = `@theme default { --font-sans: ui-sans-serif, system-ui, "Khmer Preview", "Khmer UI", "Leelawadee UI", "Noto Sans Khmer", sans-serif; }`

const LAYERS = `@layer theme, base, components, utilities;
@import "theme" layer(theme);
@import "preflight" layer(base);
@import "utilities" layer(utilities);
`

async function build(css: string, names: string[], inline: boolean): Promise<string> {
  const compiler = await compile(LAYERS + css, {
    base: "/",
    loadStylesheet: async (id) => {
      // Real projects start with this line; the layers above already did its work.
      if (id === "tailwindcss") return { path: id, base: "/", content: "" }
      if (!Object.hasOwn(TAILWIND_SHEETS, id)) throw new BlockedError()
      const sheet = TAILWIND_SHEETS[id as keyof typeof TAILWIND_SHEETS]
      return { path: id, base: "/", content: inline ? sheet.replace(/@theme default(?! inline)/g, "@theme default inline") : sheet }
    },
    loadModule: async () => {
      throw new BlockedError()
    },
  })
  return compiler.build(names)
}

function readProblem(error: unknown): TTailwindProblem {
  if (error instanceof BlockedError) return { kind: "blocked" }
  const message = error instanceof Error ? error.message : ""
  const name = message.match(/unknown utility class [`']([^`']+)/)?.[1]
  return name ? { kind: "unknownApply", name } : { kind: "syntax" }
}

const withoutComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, "")

/** Classes that do nothing by themselves, but that others refer to. */
const MARKER = /^(?:group|peer)(?:\/.+)?$/

export async function compileTailwind(html: string, css: string, theme: "light" | "dark"): Promise<ITailwindResult> {
  const page = new DOMParser().parseFromString(html, "text/html")
  const names = [...new Set([...page.querySelectorAll("[class]")].flatMap((element) => [...element.classList]))]
  // The page may hold its own Tailwind CSS, as Tailwind's script tag allows.
  const inPage = [...page.querySelectorAll('style[type="text/tailwindcss"]')].map((style) => style.textContent)
  const typed = withoutComments([...inPage, css].join("\n"))

  // `dark:` normally follows the computer's setting. Here it follows the editor's switch.
  const dark = `@custom-variant dark (@media ${theme === "dark" ? "all" : "not all"});`

  let problem: TTailwindProblem | undefined
  let used = typed
  let result: string
  try {
    if (/@source\b|@import(?!\s*["']tailwindcss["'])/.test(typed)) throw new BlockedError()
    result = await build(KHMER_FONT + dark + used, names, false)
  } catch (error) {
    problem = readProblem(error)
    // The page keeps its classes, so one mistake in the CSS does not hide everything.
    used = ""
    result = await build(KHMER_FONT + dark, names, false)
  }

  // Inlined, a class shows its value instead of a variable's name.
  const explained = explainClasses(await build(used.replace(/@theme(?=\s*\{)/g, "@theme inline"), names, true))
  const isKnown = (name: string) => MARKER.test(name) || typed.includes(`.${CSS.escape(name)}`)
  return {
    css: result,
    classes: names.filter((name) => explained[name] || !isKnown(name)).map((name) => ({ name, ...explained[name] })),
    problem,
  }
}
