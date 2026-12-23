import { readFileSync } from "node:fs"
import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { createTranslator, NextIntlClientProvider } from "next-intl"
import * as React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { tokenizeJs } from "@/components/learn/html-playground/js-tokens"
import { compileReact } from "@/components/learn/html-playground/react-compile"
import { findHint } from "@/components/learn/html-playground/react-hints"
import { buildReactPreviewDocument, readMap, splitReactFiles } from "@/components/learn/html-playground/react-preview"
import { LessonContent } from "@/components/learn/lesson-content"
import en from "@/language/en.json"
import km from "@/language/km.json"
import { reactVersion } from "@/scripts/build-react-playground.mjs"
import { usePlaygroundStore } from "@/stores/playground/playground-store"

vi.hoisted(() => {
  vi.stubGlobal("localStorage", { getItem: () => null, setItem: () => {}, removeItem: () => {} })
})
vi.mock("next-themes", () => ({ useTheme: () => ({ resolvedTheme: "light" }) }))

const FENCE = "```"

/** The HTML that React makes from an App.jsx, compiled as in the editor. */
function html(source: string): string {
  const compiled = compileReact(source)
  if ("problem" in compiled) throw new Error(JSON.stringify(compiled.problem))
  let result = ""
  new Function("React", "__mount", compiled.code)(React, (App: React.ComponentType) => {
    result = renderToStaticMarkup(React.createElement(App))
  })
  return result
}
const jsx = (inside: string) => html(`function App() {\n  return (\n    ${inside}\n  );\n}`)
const problem = (source: string) => {
  const compiled = compileReact(source)
  return "problem" in compiled ? compiled.problem : null
}

describe("compileReact", () => {
  it("makes the page that React would make", () => {
    expect(jsx(`<h1 className="big">សួស្ដី {"ដារ៉ា"}!</h1>`)).toBe(`<h1 class="big">សួស្ដី ដារ៉ា!</h1>`)
    expect(jsx(`<><br /><input disabled type='text' /></>`)).toBe(`<br/><input disabled="" type="text"/>`)
    expect(jsx(`<p {...{ id: "a" }} data-x="1" aria-label="b">x</p>`)).toBe(`<p id="a" data-x="1" aria-label="b">x</p>`)
    expect(jsx(`<p style={{ color: "red" }}>&copy; &lt;b&gt;</p>`)).toBe(`<p style="color:red">© &lt;b&gt;</p>`)
  })

  it("treats spaces and comments as JSX does", () => {
    expect(jsx(`<p>\n  one\n  two{" "}\n  <b>three</b> four\n  {/* note */}\n</p>`)).toBe("<p>one two <b>three</b> four</p>")
  })

  it("runs components, lists and conditions", () => {
    expect(
      html(`const Card = ({ name, children }) => <li>{name}{children}</li>;
        export default function Shop() {
          const items = [{ id: 1, name: "a" }, { id: 2, name: "b" }];
          return <ul>{items.map((item) => <Card key={item.id} {...item}>{item.id > 1 && <b>!</b>}</Card>)}</ul>;
        }`)
    ).toBe("<ul><li>a</li><li>b<b>!</b></li></ul>")
  })

  it("accepts imports from react and of a stylesheet, and any form of export default", () => {
    const body = `() { const [n] = useState(5); return <p>{n}</p>; }`
    expect(html(`import React, { useState } from "react";\nimport "./style.css";\nexport default function Page${body}`)).toBe("<p>5</p>")
    expect(html(`import { useState } from "react";\nfunction Page${body}\nexport default Page;`)).toBe("<p>5</p>")
    expect(html(`import { useState } from "react";\nexport default function ${body}`)).toBe("<p>5</p>")
    expect(problem(`\nimport Card from "./Card";`)).toEqual({ kind: "import", line: 2, name: "./Card" })
  })

  it("keeps every line where it was", () => {
    const source = `function App() {\n  return (\n    <div\n      className="a\n b"\n      onClick={() => {\n        MARK();\n      }}\n    >\n      {/* a\n      b */}\n      text\n      {MARK2}\n    </div>\n  );\n}`
    const compiled = compileReact(source)
    const lines = "code" in compiled ? compiled.code.split("\n") : []
    for (const mark of ["MARK()", "MARK2"]) {
      expect(lines.findIndex((line) => line.includes(mark))).toBe(source.split("\n").findIndex((line) => line.includes(mark)))
    }
  })

  it("names the useState values of each component", () => {
    const compiled = compileReact(`const Row = () => { const [open, setOpen] = React.useState(false); return null };
      function App() { const [a, setA] = useState(0); const x = 1; const [b] = useState(""); return <Row /> }
      function helper() { const [c] = useState(1) }`)
    expect(compiled).toMatchObject({ states: { Row: ["open"], App: ["a", "b"] } })
    expect(compileReact(`function App() { const [items, setItems] = useSaved("items", []); const { data } = useData("x"); useEffect(() => {}, []); return null }`)).toMatchObject({
      states: { App: ["items"] },
    })
  })

  it("collects the words that may be Tailwind classes", () => {
    const compiled = compileReact('const App = () => <p className={`p-4 ${on ? "bg-red-500" : \'mt-2\'} flex`}><b className="font-bold underline" /></p>')
    expect("words" in compiled && compiled.words.sort()).toEqual(["bg-red-500", "flex", "font-bold", "mt-2", "p-4", "underline"])
  })

  it("explains common mistakes with their line", () => {
    const inApp = (inside: string) => problem(`function App() {\n  return (\n    ${inside}\n  );\n}`)
    expect(inApp("<b>x</i>")).toEqual({ kind: "closingTag", line: 3, name: "b" })
    expect(inApp('<div>\n<img src="a.png">\n</div>')).toEqual({ kind: "closingTag", line: 5, name: "img" })
    expect(inApp("<div>x")).toEqual({ kind: "closingTag", line: 3, name: "div" })
    expect(inApp("<h1>a</h1>\n<p>b</p>")).toMatchObject({ kind: "adjacent" })
    expect(problem("function App() {\n  return (\n    <p>a</p>\n")).toMatchObject({ kind: "unclosed" })
    expect(problem("const a = 'x;\nconst b = 1;")).toEqual({ kind: "string", line: 1 })
    expect(problem("const a = = 1;\nconst b = 1;")).toEqual({ kind: "syntax", line: 1 })
    expect(problem("function App() {\n  return\n    <p>a</p>;\n}")).toEqual({ kind: "returnAlone", line: 2 })
  })
})

describe("tokenizeJs with JSX", () => {
  it("colours tags, attributes and text, and gives back what was typed", () => {
    const source = `const a = b < c / 2;\nconst App = () => (\n  <Card on="x" n={1 / 2} {...p}>\n    it's {ok ? <b>a / b</b> : <br />} </Card>\n) / 2 // end`
    const tokens = tokenizeJs(source, true)
    expect(tokens.map((token) => token.text).join("")).toBe(source)
    const kinds = (text: string) => tokens.filter((token) => token.text === text).map((token) => token.kind)
    expect(kinds("Card")).toEqual(["tag", "tag"])
    expect(kinds("on")).toEqual(["attr"])
    expect(tokens.some((token) => token.kind === "text" && token.text.includes("it's"))).toBe(true)
    expect(tokens.at(-1)).toEqual({ kind: "comment", text: "// end" })
  })

  it("gives back unfinished code too", () => {
    for (const source of ["<", "<a", "return <a b=", "return <a>{", "return <a></", 'return <a b="', "return <>x</>", "return <a <b/>"]) {
      expect(tokenizeJs(source, true).map((token) => token.text).join("")).toBe(source)
    }
  })
})

describe("the React preview", () => {
  const texts = { loop: "loop", tooMany: "many", fetchBlocked: "blocked", noApp: "no app" }

  it("puts React before the student's code, and loads nothing", () => {
    const page = buildReactPreviewDocument({ code: "STUDENT()", react: "REACT()", css: ".a{}" }, "light", "http://site.test", texts)
    expect(page).toContain("default-src 'none'")
    expect(page).toContain('<div id="root"></div>')
    expect(page).toContain(".a{}")
    expect(page.indexOf("__REACT_DEVTOOLS_GLOBAL_HOOK__")).toBeLessThan(page.indexOf("REACT()"))
    expect(page.indexOf("REACT()")).toBeLessThan(page.indexOf("__run(0,false)"))
  })

  it("follows a page address of the student's own, and scrolls to an id", () => {
    const page = buildReactPreviewDocument({ code: "", react: "" }, "light", "http://site.test", texts)
    const listener = page.match(/document\.addEventListener\("click", function \(event\) \{[\s\S]*?\n  \}\)/)![0]
    const replace = vi.fn()
    const scrollIntoView = vi.fn()
    let click: (event: unknown) => void = () => {}
    const frame = {
      addEventListener: (_name: string, run: typeof click) => { click = run },
      getElementById: (id: string) => (id === "menu" ? { scrollIntoView } : null),
    }
    new Function("document", "location", listener)(frame, { replace })
    const follow = (href: string) => {
      const preventDefault = vi.fn()
      click({ target: { closest: () => ({ getAttribute: () => href }) }, preventDefault })
      expect(preventDefault).toHaveBeenCalledOnce()
    }
    follow("#/books/2")
    expect(replace.mock.calls).toEqual([["about:srcdoc#/books/2"]])
    follow("#menu")
    expect(scrollIntoView).toHaveBeenCalledOnce()
    expect(replace).toHaveBeenCalledOnce()
  })

  it("has a React file that matches the installed version and fits in a script element", () => {
    const file = readFileSync("public/playground/react.js", "utf8")
    // After updating React: node scripts/build-react-playground.mjs
    expect(file).toContain(`React ${reactVersion()} `)
    expect(file).not.toMatch(/<\/script|<!--/i)
  })

  it("splits a lesson's block into files", () => {
    expect(splitReactFiles("const App = 1\n")).toEqual({ jsx: "const App = 1" })
    expect(splitReactFiles('=== style.css ===\n.a{}\n=== data/a.json ===\n[1]\n=== App.jsx ===\nlet a\n')).toEqual({
      jsx: "let a",
      css: ".a{}",
      data: { name: "data/a.json", text: "[1]" },
    })
  })

  it("reads only a well-formed map, and not without end", () => {
    const node = { id: 1, name: "App", runs: 1, props: [{ name: "a", value: "1" }], state: [], children: [] }
    expect(readMap({ type: "map", nodes: [node] })).toEqual([node])
    expect(readMap({ type: "map", nodes: [{ name: 1 }, null, 3] })).toEqual([])
    expect(readMap({ type: "console" })).toBeNull()
    expect(readMap({ type: "map", nodes: Array(500).fill(node) })).toHaveLength(150)
    const loop: Record<string, unknown> = { ...node }
    loop.children = [loop]
    expect(() => readMap({ type: "map", nodes: [loop] })).not.toThrow()
  })
})

describe("hints", () => {
  it("explains React's messages", () => {
    expect(findHint('Each child in a list should have a unique "key" prop.')?.key).toBe("playgroundReactHintKey")
    expect(findHint("Invalid DOM property `class`. Did you mean `className`?")).toEqual({
      key: "playgroundReactHintProperty",
      values: { name: "class", other: "className" },
    })
    expect(findHint("Uncaught ReferenceError: Crad is not defined")?.values.name).toBe("Crad")
    expect(findHint("hello")).toBeNull()
  })

  it("has every message in both languages, with tags shown as text", () => {
    for (const [locale, messages] of [["en", en], ["km", km]] as const) {
      const t = createTranslator({ locale, messages, namespace: "learn", onError: (error) => { throw error } })
      const keys = Object.keys(messages.learn).filter((key) => /^playground(Jsx_|React|Map)/.test(key))
      expect(keys.length).toBeGreaterThan(20)
      for (const key of keys) {
        const text = t(key as "playgroundJsx_closingTag", { name: "Card", other: "x", count: 1 } as { name: string })
        expect(text).not.toMatch(/'[<{]|[>}]'|\{name/)
      }
      expect(t("playgroundJsx_closingTag", { name: "img" })).toContain("<img />")
      expect(t("playgroundJsx_closingTag", { name: "img" })).toContain("</img>")
    }
  })
})

describe("the React editor", () => {
  beforeEach(() => {
    usePlaygroundStore.setState({ theme: null })
    vi.stubGlobal("fetch", vi.fn(async () => new Response("REACT()")))
    vi.stubGlobal("IntersectionObserver", class {
      constructor(private tell: (entries: { isIntersecting: boolean }[]) => void) {}
      observe() { this.tell([{ isIntersecting: true }]) }
      disconnect() {}
    })
  })
  const open = (source: string) =>
    render(
      <NextIntlClientProvider locale="en" messages={en}>
        <LessonContent content={`## A\n\n${FENCE}react-live\n${source}\n${FENCE}`} />
      </NextIntlClientProvider>
    )
  const frame = () => screen.getByTitle("Result") as HTMLIFrameElement

  it("runs App.jsx in the frame that has no access to this site", async () => {
    open("function App() {\n  return <h1>Hi</h1>;\n}")
    expect(screen.getByRole("region", { name: "React practice editor" })).toBeInTheDocument()
    expect(screen.getByRole("textbox", { name: "React code (JSX)" })).toHaveValue("function App() {\n  return <h1>Hi</h1>;\n}")
    await vi.waitFor(() => expect(frame().getAttribute("srcdoc")).toContain("REACT()"))
    expect(frame().getAttribute("sandbox")).toBe("allow-scripts allow-forms")
  })

  it("says what is wrong and where, and runs again once it is fixed", async () => {
    const user = userEvent.setup()
    open("function App() {\n  return <b>Hi</i>;\n}")
    const log = screen.getByRole("log")
    expect(await within(log).findByText("App.jsx:2")).toBeInTheDocument()
    expect(log).toHaveTextContent("The <b> tag is not closed properly")
    expect(frame().getAttribute("srcdoc")).toBeFalsy()
    const field = screen.getByRole("textbox", { name: "React code (JSX)" })
    await user.clear(field)
    await user.paste("function App() { return <b>Hi</b> }")
    await user.click(screen.getByRole("button", { name: "Run" }))
    await vi.waitFor(() => expect(frame().getAttribute("srcdoc")).toContain("REACT()"))
    expect(log).toHaveTextContent("Nothing here yet")
  })

  it("compiles Tailwind when the stylesheet imports it", async () => {
    open('=== style.css ===\n@import "tailwindcss";\n=== App.jsx ===\nconst App = () => <p className="p-4 nothing">Hi</p>')
    await vi.waitFor(() => expect(frame().getAttribute("srcdoc")).toContain(".p-4"))
    expect(screen.getByRole("button", { name: "Tablet width" })).toBeInTheDocument()
  })

  it("shows the map that the frame reports", async () => {
    open("const App = () => null")
    await vi.waitFor(() => expect(frame().getAttribute("srcdoc")).toContain("REACT()"))
    const child = { id: 2, name: "Card", key: "7", runs: 3, props: [{ name: "price", value: "6000" }], state: [], children: [] }
    const nodes = [{ id: 1, name: "App", runs: 1, props: [], state: [{ name: "count", value: "2" }], children: [child] }]
    React.act(() => {
      window.dispatchEvent(new MessageEvent("message", { source: frame().contentWindow, data: { type: "map", nodes } }))
    })
    const map = screen.getByRole("group", { name: "Component map" })
    expect(within(map).getByText("<Card>")).toBeInTheDocument()
    expect(map).toHaveTextContent("count: 2")
    expect(map).toHaveTextContent("price: 6000")
    expect(map).toHaveTextContent("ran 3×")
  })
})
