import { describe, expect, it } from "vitest"
import { findFile, renderSitePage } from "./site-pages"

const files = { "index.html": "", "about.html": "", "style.css": "", "images/dog.svg": "", "blog/index.html": "", "blog/first.html": "" }

describe("findFile", () => {
  it.each([
    // address, page, on the computer, online
    ["style.css", "index.html", "style.css", "style.css"],
    ["./style.css?v=2", "index.html", "style.css", "style.css"],
    ["../style.css", "blog/first.html", "style.css", "style.css"],
    ["style.css", "blog/first.html", null, null],
    ["blog/", "index.html", "blog/index.html", "blog/index.html"],
    ["images/Dog.SVG", "index.html", "images/dog.svg", null],
    ["/style.css", "index.html", "style.css", null],
    ["/my-website/style.css", "index.html", null, "style.css"],
    ["cat.svg", "index.html", null, null],
  ])("finds %s from %s", (address, page, computer, online) => {
    expect(findFile(files, address, page, "computer")).toBe(computer)
    expect(findFile(files, address, page, "online")).toBe(online)
  })
})

describe("renderSitePage", () => {
  const html = `<!DOCTYPE html><html><head><link rel="stylesheet" href="Style.css"></head><body>
<!-- <img src="old.png"> --><a href="about.html">About</a><a href="gone.html">Gone</a><a href="https://example.com">Out</a><a href="#top">Top</a>
<img src="images/dog.svg" alt="Dog"><script src="script.js"></script></body></html>`
  const site = { ...files, "index.html": html, "style.css": "h1 { color: red } </style><script>x</script>", "images/dog.svg": "<svg><circle/></svg>" }

  it("puts styles and pictures into the page, and lists what is missing", () => {
    const home = renderSitePage(site, "index.html", "computer", "light")
    expect(home.document).toMatch(/^<!DOCTYPE html><meta http-equiv="Content-Security-Policy" content="default-src 'none';/)
    expect(home.document).toContain("<style>h1 { color: red }")
    expect(home.document).toContain('<img src="data:image/svg+xml,%3Csvg%3E%3Ccircle')
    expect(home.missing).toEqual(["gone.html", "script.js"])
    expect(renderSitePage(site, "index.html", "online", "light").missing).toEqual(["Style.css", "gone.html", "script.js"])
  })

  it("cannot be broken out of, or lead anywhere", () => {
    const { document } = renderSitePage(site, "index.html", "computer", "light")
    expect(document).not.toContain("</style><script>")
    expect(document).not.toContain("example.com")
    expect(document).not.toContain("about.html")
    expect(document).toContain('href="#top"')
  })

  it("has no page where there is no file", () => {
    expect(renderSitePage(site, "nope.html", "online", "light")).toEqual({ document: null, missing: [] })
  })
})
