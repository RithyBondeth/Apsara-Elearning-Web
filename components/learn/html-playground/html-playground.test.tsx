import { fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { NextIntlClientProvider } from "next-intl"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { HtmlPlayground } from "@/components/learn/html-playground"
import { buildPreviewDocument, readPageTitle, readPreviewAddress, tokenizeHtml, tokenizeHtmlLines } from "@/components/learn/html-playground/html-tokens"
import { LessonContent } from "@/components/learn/lesson-content"
import messages from "@/language/en.json"
import { usePlaygroundStore } from "@/stores/playground/playground-store"

// The test DOM has no localStorage, and the store picks it up on import.
vi.hoisted(() => {
  vi.stubGlobal("localStorage", { getItem: () => null, setItem: () => {}, removeItem: () => {} })
})

let siteTheme = "dark"
vi.mock("next-themes", () => ({ useTheme: () => ({ resolvedTheme: siteTheme }) }))

const wrap = (ui: React.ReactNode) =>
  render(<NextIntlClientProvider locale="en" messages={messages}>{ui}</NextIntlClientProvider>)
const editor = () => screen.getByLabelText<HTMLTextAreaElement>("HTML code")
const frame = () => screen.getByTitle<HTMLIFrameElement>("Result")

beforeEach(() => {
  siteTheme = "dark"
  usePlaygroundStore.setState({ theme: null })
})

describe("HtmlPlayground", () => {
  it("shows the starter page and updates it only on Run", async () => {
    wrap(<HtmlPlayground code={"<h1>one</h1>\n"} />)
    expect(editor()).toHaveValue("<h1>one</h1>")
    fireEvent.change(editor(), { target: { value: "<h1>two</h1>" } })
    expect(frame().getAttribute("srcdoc")).toContain("one")
    await userEvent.click(screen.getByRole("button", { name: "Run" }))
    expect(frame().getAttribute("srcdoc")).toContain("two")
  })

  it("runs with Ctrl+Enter and resets to the starter code", async () => {
    wrap(<HtmlPlayground code="<p>start</p>" />)
    expect(screen.getByRole("button", { name: "Reset" })).toBeDisabled()
    fireEvent.change(editor(), { target: { value: "<p>mine</p>" } })
    fireEvent.keyDown(editor(), { key: "Enter", ctrlKey: true })
    expect(frame().getAttribute("srcdoc")).toContain("mine")
    await userEvent.click(screen.getByRole("button", { name: "Reset" }))
    expect(editor()).toHaveValue("<p>start</p>")
    expect(frame().getAttribute("srcdoc")).toContain("start")
  })

  it("never lets the preview run scripts, which its same-origin access depends on", () => {
    wrap(<HtmlPlayground code="<script>alert(1)</script>" />)
    const permissions = frame().getAttribute("sandbox")
    expect(permissions).toBe("allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox")
    expect(permissions).not.toContain("allow-scripts")
  })

  it("follows the site theme until the student switches, for every editor", async () => {
    siteTheme = "light"
    const { container } = wrap(<><HtmlPlayground code="<p>a</p>" /><HtmlPlayground code="<p>b</p>" /></>)
    const themes = () => [...container.querySelectorAll("[data-playground-theme]")].map((el) => el.getAttribute("data-playground-theme"))
    expect(themes()).toEqual(["light", "light"])
    await userEvent.click(screen.getAllByRole("button", { name: "Switch the editor to dark mode" })[0])
    expect(themes()).toEqual(["dark", "dark"])
    expect(screen.getAllByTitle("Result")[0].getAttribute("srcdoc")).toContain("color-scheme:dark")
  })

  it("indents with Tab but lets Escape then Tab leave the editor", () => {
    wrap(<HtmlPlayground code="<p>a</p>" />)
    editor().setSelectionRange(0, 0)
    expect(fireEvent.keyDown(editor(), { key: "Tab" })).toBe(false)
    expect(editor()).toHaveValue("  <p>a</p>")
    fireEvent.keyDown(editor(), { key: "Escape" })
    expect(fireEvent.keyDown(editor(), { key: "Tab" })).toBe(true)
  })

  it("is what an html-live fence renders in a lesson, and html stays read-only", () => {
    wrap(<LessonContent content={"## A\n\n```html-live\n<h1>live</h1>\n```\n\n```html\n<h1>static</h1>\n```"} />)
    expect(screen.getAllByLabelText("HTML code")).toHaveLength(1)
    expect(editor()).toHaveValue("<h1>live</h1>")
    expect(screen.getByText("<h1>static</h1>").closest("pre")).not.toBeNull()
  })

  it("shows the new lesson's code when the student moves to another lesson", () => {
    const lesson = (html: string) => (
      <NextIntlClientProvider locale="en" messages={messages}>
        <LessonContent content={`## A\n\n\`\`\`html-live\n${html}\n\`\`\``} />
      </NextIntlClientProvider>
    )
    const { rerender } = render(lesson("<p>first</p>"))
    fireEvent.change(editor(), { target: { value: "<p>my edit</p>" } })
    rerender(lesson("<p>second</p>"))
    expect(editor()).toHaveValue("<p>second</p>")
    expect(frame().getAttribute("srcdoc")).toContain("second")
  })

  it("grows the preview to fit its page, up to a limit", () => {
    wrap(<HtmlPlayground code="<p>hi</p>" />)
    const loadPage = (scrollHeight: number | null) => {
      Object.defineProperty(frame(), "contentDocument", {
        configurable: true,
        value: scrollHeight === null ? null : { documentElement: { scrollHeight } },
      })
      fireEvent.load(frame())
      return frame().style.height
    }
    expect(loadPage(360)).toBe("360px")
    expect(loadPage(2000)).toBe("480px")
    expect(loadPage(null)).toBe("")
  })
})

describe("html tokens", () => {
  it("never changes the text, even when the code is broken", () => {
    for (const source of [
      '<!DOCTYPE html>\n<html lang="km">\n  <!-- សួស្ដី -->\n</html>',
      '<p title="open>text</p>\n<h1>next',
      "a < b && c &amp; d <br/> <",
      "<!-- never closed\n<p>",
      "<p title='x' disabled>\n\n",
      "< p>",
    ]) {
      expect(tokenizeHtml(source).map((t) => t.text).join("")).toBe(source)
      expect(tokenizeHtmlLines(source).map((l) => l.map((t) => t.text).join("")).join("\n")).toBe(source)
    }
  })

  it("labels tags, attributes and values", () => {
    expect(tokenizeHtml('<p lang="km">').filter((t) => t.text.trim() && t.kind !== "punct")).toEqual([
      { kind: "tag", text: "p" },
      { kind: "attr", text: "lang" },
      { kind: "string", text: '"km"' },
    ])
    expect(tokenizeHtml("< p>")).toEqual([{ kind: "text", text: "< p>" }])
  })

  it("reads the page title and keeps the doctype first", () => {
    expect(readPageTitle("<title> សាលា </title>")).toBe("សាលា")
    expect(readPageTitle("<!-- <title>x</title> --><p>")).toBeNull()
    expect(buildPreviewDocument("<!DOCTYPE html>\n<html>", "dark", "https://site.test")).toMatch(
      /^<!DOCTYPE html><meta http-equiv="Content-Security-Policy" content="form-action https:\/\/site\.test\/content\/html-course\/"><base href="https:\/\/site\.test\/content\/html-course\/"><style>/
    )
  })

  it("keeps #section links inside the preview and leaves other links alone", () => {
    const page = buildPreviewDocument('<a class="x" href="#menu">a</a><a href="about.html#hobby">b</a><p title="#x">', "light", "")
    expect(page).toContain('href="about:srcdoc#menu"')
    expect(page).toContain('href="about.html#hobby"')
    expect(page).toContain('title="#x"')
  })

  it("reads the address a form or link moved the preview to", () => {
    const folder = "https://site.test/content/html-course/"
    expect(readPreviewAddress(`${folder}thanks.html?name=${encodeURIComponent("សុខ")}+A`)).toBe("thanks.html?name=សុខ A")
    expect(readPreviewAddress(`${folder}about.html#hobby`)).toBe("about.html#hobby")
    expect(readPreviewAddress("about:srcdoc#menu")).toBeNull()
    expect(readPreviewAddress(undefined)).toBeNull()
  })
})
