import { readFileSync } from "node:fs"
import { fireEvent, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { NextIntlClientProvider } from "next-intl"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { buildPreviewDocument } from "@/components/learn/html-playground/html-tokens"
import { compileTailwind } from "@/components/learn/html-playground/tailwind-compile"
import { LessonContent } from "@/components/learn/lesson-content"
import messages from "@/language/en.json"
import { buildSheets } from "@/scripts/build-tailwind-sheets.mjs"
import { usePlaygroundStore } from "@/stores/playground/playground-store"

vi.hoisted(() => {
  vi.stubGlobal("localStorage", { getItem: () => null, setItem: () => {}, removeItem: () => {} })
})
vi.mock("next-themes", () => ({ useTheme: () => ({ resolvedTheme: "light" }) }))

const page = (names: string) => `<p class="${names}">hi</p>`
const explain = async (name: string, css = "") => (await compileTailwind(page(name), css, "light")).classes.find((c) => c.name === name)?.css

describe("compileTailwind", () => {
  it("makes CSS for the page's classes only", async () => {
    const { css, problem } = await compileTailwind(page("p-4 text-blue-600"), "", "light")
    expect(css).toContain(".p-4")
    expect(css).toContain(".text-blue-600")
    expect(css).not.toContain(".p-8")
    expect(problem).toBeUndefined()
  })

  it("follows the editor's theme for dark: classes, unless the student decides", async () => {
    const dark = async (theme: "light" | "dark", css = "") => (await compileTailwind(page("dark:underline"), css, theme)).css
    expect(await dark("dark")).toContain("@media all")
    expect(await dark("light")).toContain("@media not all")
    expect(await dark("light", "@custom-variant dark (&:where(.dark, .dark *));")).toContain("&:where(.dark, .dark *)")
  })

  it("uses the student's theme and rules, also from a style tag in the page", async () => {
    const theme = "@theme { --color-brand: #0b7a75; }"
    expect(await explain("bg-brand", `@import "tailwindcss";\n${theme}`)).toContain("background-color: #0b7a75;")
    const inPage = `<style type="text/tailwindcss">${theme}</style>${page("bg-brand")}`
    expect((await compileTailwind(inPage, "", "light")).css).toContain(".bg-brand")
    expect(await explain("card", "@layer components { .card { @apply p-4 font-bold; } }")).toBe(".card {\n  padding: 1rem; /* 16px */\n  font-weight: 700;\n}")
  })

  it("keeps the page's classes when the CSS has a mistake, and says which", async () => {
    const problem = async (css: string) => {
      const result = await compileTailwind(page("p-4"), css, "light")
      expect(result.css).toContain(".p-4")
      return result.problem
    }
    expect(await problem(".a { @apply p-4 nope; }")).toEqual({ kind: "unknownApply", name: "nope" })
    expect(await problem("@theme { --color-a: red;")).toEqual({ kind: "syntax" })
    for (const css of ['@source inline("{0..999999999}");', '@plugin "./a.js";', '@config "./a.js";', '@import "https://example.com/a.css";']) {
      expect(await problem(css)).toEqual({ kind: "blocked" })
    }
    expect(await problem("/* @source inline('a') */")).toBeUndefined()
  })

  it("marks a class that Tailwind does not know, but not the student's own or a marker", async () => {
    const { classes } = await compileTailwind(page("p-4 text-bleu-600 note group constructor"), ".note { color: red; }", "light")
    expect(classes.filter((c) => !c.css).map((c) => c.name)).toEqual(["text-bleu-600", "constructor"])
    expect(classes.map((c) => c.name)).toContain("note")
  })
})

describe("explainClasses", () => {
  it.each([
    ["px-4", ".px-4 {\n  padding-left: 1rem; /* 16px */\n  padding-right: 1rem; /* 16px */\n}"],
    ["m-0", ".m-0 {\n  margin: 0;\n}"],
    ["text-2xl", ".text-2xl {\n  font-size: 1.5rem; /* 24px */\n  line-height: 1.333;\n}"],
    ["w-1/2", ".w-1\\/2 {\n  width: 50%;\n}"],
    ["shadow-md", ".shadow-md {\n  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);\n}"],
    ["ring-2", ".ring-2 {\n  box-shadow: 0 0 0 2px currentcolor;\n}"],
    ["hover:underline", ".hover\\:underline:hover {\n  text-decoration-line: underline;\n}"],
    ["group-hover:underline", ".group:hover .group-hover\\:underline {\n  text-decoration-line: underline;\n}"],
    ["md:flex", "@media (min-width: 768px) {\n  .md\\:flex {\n    display: flex;\n  }\n}"],
    ["space-y-4", ".space-y-4 > :not(:last-child) {\n  margin-top: 0;\n  margin-bottom: 1rem; /* 16px */\n}"],
    ["bg-linear-to-r", ".bg-linear-to-r {\n  background-image: linear-gradient(to right, …);\n}"],
  ])("writes %s as a student would", async (name, css) => {
    expect(await explain(name)).toBe(css)
  })

  it("gives colour classes a swatch", async () => {
    const { classes } = await compileTailwind(page("bg-blue-600 p-4 shadow"), "", "light")
    expect(classes.map((c) => Boolean(c.color))).toEqual([true, false, false])
  })
})

describe("the Tailwind preview", () => {
  it("cannot be broken out of with a class name", async () => {
    const { css } = await compileTailwind(page("before:content-['</style><script>alert(1)</script>']"), "", "light")
    expect(css).toContain("</style")
    const html = buildPreviewDocument("<p>hi</p>", "light", "", css)
    expect(html.match(/<\/style/gi)).toHaveLength(2)
  })

  it("needs Tailwind's script or a stylesheet link in a full page", () => {
    const full = (head: string) => buildPreviewDocument(`<!doctype html><html><head>${head}</head><body></body></html>`, "light", "", ".p-4{}")
    expect(full('<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>')).toContain("<style>.p-4{}</style>")
    expect(full('<link rel="stylesheet" href="style.css">')).toContain("<style>.p-4{}</style>")
    expect(full("")).not.toContain(".p-4")
    expect(full('<!-- <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script> -->')).not.toContain("<style>.p-4")
  })

  it("compiles from the installed version's stylesheets", () => {
    // Fails after an update of tailwindcss: run scripts/build-tailwind-sheets.mjs.
    expect(readFileSync("components/learn/html-playground/tailwind-sheets.ts", "utf8")).toBe(buildSheets())
  })
})

describe("a tailwind-live fence", () => {
  const show = (code: string) =>
    render(
      <NextIntlClientProvider locale="en" messages={messages}>
        <LessonContent content={`## A\n\n\`\`\`tailwind-live\n${code}\n\`\`\``} />
      </NextIntlClientProvider>
    )
  const frame = () => screen.getByTitle<HTMLIFrameElement>("Result")
  const classes = () => screen.findByRole("group", { name: "Click a class to see its CSS" })

  beforeEach(() => usePlaygroundStore.setState({ theme: null }))

  it("shows the styled page, with scripts still off", async () => {
    show(page("p-4"))
    await classes()
    expect(frame().getAttribute("srcdoc")).toContain(".p-4")
    expect(frame().getAttribute("sandbox")).not.toContain("allow-scripts")
    for (const name of ["Phone width", "Tablet width", "Computer width"]) expect(screen.getByRole("button", { name })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Phone width" })).toHaveAttribute("aria-pressed", "true")
  })

  it("shows the CSS of the class that is clicked", async () => {
    show(page("p-4 text-center"))
    expect(within(await classes()).getByRole("button", { name: "p-4" })).toHaveAttribute("aria-pressed", "true")
    await userEvent.click(screen.getByRole("button", { name: "text-center" }))
    expect(screen.getByTestId("tailwind-css")).toHaveTextContent("text-align: center;")
  })

  it("explains a misspelt class after Run", async () => {
    show(page("p-4"))
    await classes()
    fireEvent.change(screen.getByLabelText("HTML code"), { target: { value: page("p-4 text-centre") } })
    await userEvent.click(screen.getByRole("button", { name: "Run" }))
    await userEvent.click(await screen.findByRole("button", { name: /text-centre/ }))
    expect(screen.getByText(/Tailwind does not know “text-centre”/)).toBeInTheDocument()
  })

  it("opens on the page, and reports a mistake in style.css", async () => {
    show(`${page("card")}\n=== style.css ===\n.card { @apply nope; }`)
    expect(screen.getByLabelText("HTML code")).toHaveValue(page("card"))
    expect(await screen.findByRole("alert")).toHaveTextContent("@apply cannot use “nope”")
  })
})
