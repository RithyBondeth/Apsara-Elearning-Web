import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { describe, expect, it } from "vitest"

/**
 * The page loads KaTeX's stylesheet from the top-level `katex` package, but the
 * markup is produced by whichever `katex` rehype-katex resolves. KaTeX renames
 * CSS classes between minor versions, so if npm installs two copies the formulas
 * still render — with full-size exponents, a broken \ne and misplaced root indices.
 */
const appRequire = createRequire(import.meta.url)
const rendererRequire = createRequire(appRequire.resolve("rehype-katex"))

const stylesheet = readFileSync(
  appRequire.resolve("katex/dist/katex.min.css"),
  "utf8"
)
const renderer = rendererRequire("katex") as {
  version: string
  renderToString: (tex: string) => string
}

describe("KaTeX stylesheet and renderer", () => {
  it("come from the same KaTeX version", () => {
    // KaTeX stamps its version into the CSS as `.katex-version:after{content:"…"}`.
    const cssVersion = stylesheet.match(
      /\.katex-version:+after\{content:"([^"]+)"\}/
    )?.[1]
    expect(cssVersion).toBe(renderer.version)
  })

  it.each([
    ["x^n", "sizing"],
    ["a \\ne b", "rlap"],
    ["\\sqrt[n]{r}", "root"],
  ])("styles the classes used by %s", (tex, className) => {
    expect(renderer.renderToString(tex)).toMatch(
      new RegExp(`class="[^"]*\\b${className}\\b`)
    )
    expect(stylesheet).toMatch(new RegExp(`\\.${className}[\\s.,>{]`))
  })
})
