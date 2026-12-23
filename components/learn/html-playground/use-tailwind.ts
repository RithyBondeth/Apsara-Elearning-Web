import { useEffect, useState } from "react"
import type { ITailwindResult } from "./tailwind-compile"

export interface ITailwindPage {
  /** The page that `result` belongs to: while a new one compiles, the last one stays. */
  html: string
  /** Null when Tailwind itself could not be downloaded. */
  result: ITailwindResult | null
}

/** Compiles a page in the browser, again on each run and each change of theme. */
export function useTailwind(enabled: boolean, html: string, css: string, theme: "light" | "dark", run: number): ITailwindPage | null {
  const [page, setPage] = useState<ITailwindPage | null>(null)
  useEffect(() => {
    if (!enabled) return
    let isCurrent = true
    import("./tailwind-compile")
      .then(({ compileTailwind }) => compileTailwind(html, css, theme))
      .catch(() => null)
      .then((result) => {
        if (isCurrent) setPage({ html, result })
      })
    return () => {
      isCurrent = false
    }
  }, [enabled, html, css, theme, run])
  return page
}
