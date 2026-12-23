import { useEffect, useState, type RefObject } from "react"
import type { IReactCode, IJsxProblem } from "./react-compile"
import type { TSavedItems } from "./js-preview"
import { REACT_FILE } from "./react-preview"
import type { ITailwindResult } from "./tailwind-compile"

/** What the student last ran. */
export interface IReactSource {
  files: { js: string; css: string; data: string }
  run: number
  saved: TSavedItems
}

export interface IReactApp {
  /** What it was made from: while a new run is prepared, the last one stays on the page. */
  source: IReactSource
  /** React itself, or null when something could not be downloaded. */
  react: string | null
  code?: string
  problem?: IJsxProblem
  tailwind?: ITailwindResult
}

let reactText: Promise<string> | null = null

/** Downloads React once for all editors. A failed download is tried again on the next run. */
function loadReact(): Promise<string> {
  reactText ??= fetch(REACT_FILE).then((response) => {
    if (!response.ok) throw new Error(`${REACT_FILE} ${response.status}`)
    return response.text()
  })
  reactText.catch(() => {
    reactText = null
  })
  return reactText
}

async function build(jsx: string, css: string, usesTailwind: boolean, theme: "light" | "dark"): Promise<Omit<IReactApp, "source">> {
  const [react, { compileReact }] = await Promise.all([loadReact(), import("./react-compile")])
  const compiled = compileReact(jsx)
  if ("problem" in compiled) return { react, problem: compiled.problem }
  const { code, words } = compiled as IReactCode
  if (!usesTailwind) return { react, code }
  const { compileTailwind } = await import("./tailwind-compile")
  // Tailwind looks for classes in a page, so it gets one with every word that could be one.
  const page = document.implementation.createHTMLDocument("")
  page.body.className = words.join(" ")
  return { react, code, tailwind: await compileTailwind(page.body.outerHTML, css, theme) }
}

/**
 * Prepares App.jsx to run, again on each run and, with Tailwind, on each change
 * of theme. Each preview holds a whole React, so an editor far down the lesson
 * waits until the student comes near it.
 */
export function useReactApp(
  section: RefObject<HTMLElement | null>,
  { enabled, source, usesTailwind, theme }: { enabled: boolean; source: IReactSource; usesTailwind: boolean; theme: "light" | "dark" }
): IReactApp | null {
  const [isNear, setIsNear] = useState(false)
  const [app, setApp] = useState<IReactApp | null>(null)

  useEffect(() => {
    if (!enabled || isNear || !section.current) return
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setIsNear(true), { rootMargin: "600px" })
    observer.observe(section.current)
    return () => observer.disconnect()
  }, [enabled, isNear, section])

  const cssTheme = usesTailwind ? theme : "light"
  useEffect(() => {
    if (!enabled || !isNear) return
    let isCurrent = true
    build(source.files.js, source.files.css, usesTailwind, cssTheme)
      .catch(() => ({ react: null }))
      .then((next) => {
        if (isCurrent) setApp({ ...next, source })
      })
    return () => {
      isCurrent = false
    }
  }, [enabled, isNear, source, usesTailwind, cssTheme])
  return app
}
