"use client"

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from "react"
import { useTranslations } from "next-intl"
import { useTheme } from "next-themes"
import { Check, Copy, Monitor, Moon, Play, RotateCcw, Smartphone, Sun, Tablet } from "lucide-react"
import { cn } from "@/lib/utils"
import { useHydrated } from "@/hooks/utils/use-hydrated"
import { usePlaygroundStore, type TPlaygroundTheme } from "@/stores/playground/playground-store"
import { PlaygroundConsole } from "./console"
import { tokenizeCssLines } from "./css-tokens"
import { buildPreviewDocument, readPageTitle, readPreviewAddress, tokenizeHtmlLines, type TTokenKind } from "./html-tokens"
import { buildJsPreviewDocument, JS_SANDBOX, MAX_ENTRIES, readPreviewMessage, type IConsoleEntry, type IDataFile, type TSavedItems } from "./js-preview"
import { tokenizeJsLines, tokenizeJsxLines } from "./js-tokens"
import { ComponentMap } from "./component-map"
import { findHint } from "./react-hints"
import { buildReactPreviewDocument, readMap, type IMapNode } from "./react-preview"
import { TailwindClasses } from "./tailwind-classes"
import { useReactApp } from "./use-react-app"
import { useTailwind } from "./use-tailwind"

/**
 * An HTML practice editor: the student edits the lesson's code and presses Run
 * to see the page it makes. Written in lesson markdown as an ```html-live fence.
 *
 * A ```css-live fence passes `css` too. The editor then has two files,
 * index.html and style.css, and the result can be seen at phone or computer width.
 *
 * A ```js-live fence passes `js`: it adds script.js and a console. When it has
 * no page (`code` is undefined), only the script and the console are shown.
 * `data` is a JSON file that its script can fetch.
 *
 * A ```tailwind-live fence sets `tailwind`: the page's classes become CSS, and a
 * panel shows what each class stands for. It opens at phone width, as Tailwind
 * styles start from the phone, and a computer page is shown scaled down.
 *
 * A ```react-live fence sets `react`, and `js` is its App.jsx. Below the result
 * it shows a map of the components on the page. When its style.css imports
 * "tailwindcss", as in a real project, it can use Tailwind's classes.
 *
 * The preview is a sandboxed iframe whose forms can only reach our sample pages, so
 * whatever is typed or pasted stays harmless. It runs scripts only for `js`, and
 * then in a different sandbox: see PREVIEW_SANDBOX and JS_SANDBOX.
 *
 * It has its own light/dark switch, separate from the site's, because some
 * students read in one and code in the other.
 */

const TOKEN_COLORS: Record<TPlaygroundTheme, Record<TTokenKind, string>> = {
  light: {
    text: "text-slate-900",
    comment: "text-slate-500",
    punct: "text-slate-500",
    tag: "text-rose-700",
    attr: "text-sky-700",
    string: "text-emerald-700",
    entity: "text-amber-700",
  },
  dark: {
    text: "text-slate-100",
    comment: "text-slate-400",
    punct: "text-slate-400",
    tag: "text-rose-300",
    attr: "text-sky-300",
    string: "text-emerald-300",
    entity: "text-amber-300",
  },
}

const INDENT = "  "

/* - allow-same-origin: browsers may refuse to load the sample pictures and
     media for a frame without an origin. It is safe ONLY because scripts are
     off. Never add allow-scripts next to it: a script could then reach this
     site as the signed-in student. The JavaScript editor uses JS_SANDBOX.
   - allow-forms: needed for the browser's own "fill in this field" messages.
     Where a form may go is limited in buildPreviewDocument.
   - allow-popups…: `target="_blank"` links open as normal tabs. */
const PREVIEW_SANDBOX = "allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"

const PREVIEW_MAX_HEIGHT = 480

const PHONE_WIDTH = 375
/* What "computer" means at least. A narrower screen shows it scaled down, so
   students on phones can still see both layouts. It has to stay below the width
   of the lesson column, or computers would open on the phone view. Lessons
   should therefore switch layout at 600px or less. */
const COMPUTER_MIN_WIDTH = 600
/* Tailwind's own sizes: `md:` starts at the tablet and `lg:` at the computer. */
const TABLET_WIDTH = 768
const TAILWIND_COMPUTER_WIDTH = 1024

type TFile = "html" | "css" | "data" | "js"
type TView = "phone" | "tablet" | "computer"

const FILE_NAMES = { html: "index.html", css: "style.css", js: "script.js" }
const EDITOR_LABELS = { html: "playgroundEditor", css: "playgroundCssEditor", data: "playgroundDataEditor", js: "playgroundJsEditor" } as const
const TOKENIZERS = { html: tokenizeHtmlLines, css: tokenizeCssLines, data: tokenizeJsLines, js: tokenizeJsLines }

/**
 * Grows the preview to show its whole page, so a picture or a video's buttons
 * are not cut off. Long pages stop at the limit and scroll. The default height
 * comes back first, or the frame could never shrink again.
 *
 * A scaled frame still takes up its full size, so its stage is cut to match.
 *
 * A page with scripts cannot be looked into, and tells us its height instead.
 */
function fitPreview(frame: HTMLIFrameElement, stage: HTMLElement | null, scale: number, toldHeight?: number) {
  frame.style.height = ""
  // Null when a link has taken the frame to another website.
  const height = toldHeight ?? frame.contentDocument?.documentElement.scrollHeight
  if (height !== undefined) frame.style.height = `${Math.min(Math.max(height, frame.clientHeight), PREVIEW_MAX_HEIGHT)}px`
  if (stage) stage.style.height = scale < 1 ? `${frame.offsetHeight * scale}px` : ""
}

/** The preview's width for a view, and how far to shrink it to fit the space. */
function sizePreview(view: TView, space: number, computerWidth: number) {
  const width = view === "phone" ? Math.min(PHONE_WIDTH, space) : view === "tablet" ? TABLET_WIDTH : Math.max(computerWidth, space)
  return { width, scale: Math.min(1, space / width) }
}

/* The textarea lies exactly over the coloured layer, so both must share every
   property that affects where a glyph lands. Khmer needs the tall line. The
   code font's ligatures are off: beginners must see `</` as two characters. */
const CODE_TEXT = "whitespace-pre-wrap break-words pl-12 pr-4 font-mono text-[14px] leading-[1.9] tracking-normal [font-variant-ligatures:none]"

interface IHtmlPlaygroundProps {
  code?: string
  css?: string
  js?: string
  data?: IDataFile
  tailwind?: boolean
  react?: boolean
}

export function HtmlPlayground({ code: initialCode, css: initialCss, js: initialJs, data: initialData, tailwind: isTailwindPage = false, react = false }: IHtmlPlaygroundProps) {
  const t = useTranslations("learn")
  const hintId = useId()
  const hydrated = useHydrated()
  const { resolvedTheme } = useTheme()
  const storedTheme = usePlaygroundStore((s) => s.theme)
  const setTheme = usePlaygroundStore((s) => s.setTheme)

  const hasCss = initialCss !== undefined
  const hasJs = initialJs !== undefined
  const hasHtml = initialCode !== undefined
  const hasPage = hasHtml || react
  const tailwind = isTailwindPage || (react && /@import\s+["']tailwindcss["']/.test(initialCss ?? ""))
  const hasWidths = hasCss || tailwind
  const dataName = initialData?.name
  const starter: Record<TFile, string> = { html: (initialCode ?? "").replace(/\n$/, ""), css: initialCss ?? "", data: initialData?.text ?? "", js: initialJs ?? "" }
  const fileNames = (["html", "css", "data", "js"] as const).filter((name) => ({ html: hasHtml, css: hasCss, data: dataName, js: hasJs })[name])
  const [files, setFiles] = useState(starter)
  const [file, setFile] = useState<TFile>(isTailwindPage ? "html" : fileNames[fileNames.length - 1] ?? "html")
  const code = files[file]
  const setCode = (next: string) => setFiles((f) => ({ ...f, [file]: next }))
  // `run` counts up so running unchanged code still reloads the page.
  const [preview, setPreview] = useState({ files: starter, run: 0, saved: {} as TSavedItems })
  // What the script has saved since. The next run starts with it.
  const [saved, setSaved] = useState<TSavedItems>({})
  const [address, setAddress] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const releaseTab = useRef(false)
  const [mapNodes, setMapNodes] = useState<IMapNode[]>([])
  const [entries, setEntries] = useState<IConsoleEntry[]>([])
  const toldHeight = useRef<number | undefined>(undefined)

  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLIFrameElement>(null)
  // 0 until measured; the frame then simply fills its space.
  const [space, setSpace] = useState(0)
  const [chosenView, setChosenView] = useState<TView | null>(null)
  const view: TView = chosenView ?? (tailwind || (space > 0 && space < COMPUTER_MIN_WIDTH) ? "phone" : "computer")
  const size = hasWidths && space > 0 ? sizePreview(view, space, tailwind ? TAILWIND_COMPUTER_WIDTH : COMPUTER_MIN_WIDTH) : null
  const width = size?.width
  const scale = size?.scale ?? 1

  useEffect(() => {
    const stage = stageRef.current
    if (!hasWidths || !stage) return
    const observer = new ResizeObserver(() => setSpace(stage.clientWidth))
    observer.observe(stage)
    return () => observer.disconnect()
  }, [hasWidths])

  // A new width wraps the page differently, which changes its height.
  useEffect(() => {
    if (width && frameRef.current) fitPreview(frameRef.current, stageRef.current, scale, toldHeight.current)
  }, [width, scale])

  // A layout effect, so it listens before the frame can load. On a busy page a
  // plain effect can run after the script has already logged, and miss it all.
  useLayoutEffect(() => {
    if (!hasJs) return
    const onMessage = (event: MessageEvent) => {
      const frame = frameRef.current
      // Every editor on the page hears every frame; the source tells them apart.
      if (!frame || event.source !== frame.contentWindow) return
      const nodes = readMap(event.data)
      if (nodes) return setMapNodes(nodes)
      const message = readPreviewMessage(event.data)
      if (message?.type === "start") {
        setEntries([])
        setMapNodes([])
      }
      // The preview stops itself after MAX_ENTRIES, plus a note and any errors.
      if (message?.type === "console") setEntries((all) => [...all, ...message.entries].slice(0, MAX_ENTRIES + 50))
      if (message?.type === "storage") setSaved(message.items)
      if (message?.type === "height") {
        toldHeight.current = message.height
        fitPreview(frame, stageRef.current, scale, message.height)
      }
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [hasJs, scale])

  const siteTheme: TPlaygroundTheme = resolvedTheme === "light" ? "light" : "dark"
  const theme = hydrated ? storedTheme ?? siteTheme : "dark"
  const isDark = theme === "dark"
  const colors = TOKEN_COLORS[theme]

  const lines = useMemo(() => (react && file === "js" ? tokenizeJsxLines : TOKENIZERS[file])(code), [react, file, code])
  const origin = hydrated ? window.location.origin : ""
  const tailwindPage = useTailwind(isTailwindPage && hydrated, preview.files.html, preview.files.css, theme, preview.run)
  const app = useReactApp(sectionRef, { enabled: react && hydrated, source: preview, usesTailwind: tailwind, theme })
  // A change of theme alone keeps the run, and can be shown at once.
  const ran = !app || app.source.run === preview.run ? preview : app.source
  const previewDocument = useMemo(
    () => {
      const texts = { loop: t("playgroundLoopStopped"), tooMany: t("playgroundTooManyLogs"), fetchBlocked: t("playgroundFetchBlocked") }
      const data = dataName ? { name: dataName, text: ran.files.data } : undefined
      if (react) {
        // Nothing runs while the code has a mistake, as in a real project.
        if (!app?.react || !app.code) return ""
        return buildReactPreviewDocument(
          { code: app.code, react: app.react, css: app.tailwind?.css ?? ran.files.css, data },
          theme,
          origin,
          { ...texts, noApp: t("playgroundReactNoApp") },
          ran.saved,
          tailwind
        )
      }
      if (tailwind) return tailwindPage ? buildPreviewDocument(tailwindPage.html, theme, origin, tailwindPage.result?.css ?? "", { hasOwnFont: true }) : ""
      const css = hasCss ? preview.files.css : undefined
      if (!hasJs) return buildPreviewDocument(preview.files.html, theme, origin, css)
      // Before hydration nobody would hear what the script logs.
      if (!hydrated) return ""
      return buildJsPreviewDocument(
        { ...preview.files, css, data },
        theme,
        origin,
        texts,
        preview.saved
      )
    },
    [preview.files, preview.saved, ran, theme, origin, react, app, tailwind, tailwindPage, hasCss, hasJs, dataName, hydrated, t]
  )

  const show = (next: Record<TFile, string>, nextSaved = saved) => {
    setPreview((p) => ({ files: next, run: p.run + 1, saved: nextSaved }))
    setAddress(null)
  }

  const reset = () => {
    setFiles(starter)
    setSaved({})
    show(starter, {})
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // Clipboard blocked by the browser; the code can still be selected.
    }
  }

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.nativeEvent.isComposing) return
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault()
      show(files)
      return
    }
    if (e.key === "Escape") {
      // Lets keyboard users leave: after Escape, Tab moves focus as usual.
      releaseTab.current = true
      return
    }
    if (e.key === "Tab" && !e.shiftKey && !releaseTab.current) {
      e.preventDefault()
      const field = e.currentTarget
      // execCommand keeps the browser's undo history; setRangeText is the fallback.
      if (!document.execCommand?.("insertText", false, INDENT)) {
        field.setRangeText(INDENT, field.selectionStart, field.selectionEnd, "end")
        setCode(field.value)
      }
    }
    if (e.key !== "Shift") releaseTab.current = false
  }

  const toolButton = cn(
    "inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-semibold whitespace-nowrap transition-colors sm:px-2.5",
    "outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-40",
    isDark ? "text-slate-300 hover:bg-slate-800 hover:text-white" : "text-slate-600 hover:bg-slate-200 hover:text-slate-900"
  )
  const bar = isDark ? "border-slate-700 bg-slate-900" : "border-slate-200 bg-slate-100"
  const changed = Object.keys(saved).length > 0 || [files, preview.files].some((f) => fileNames.some((name) => f[name] !== starter[name]))
  const pageTitle = address ?? readPageTitle(preview.files.html) ?? (hasWidths || hasJs ? null : t("playgroundNoTitle"))
  const choice = (pressed: boolean) =>
    cn(
      toolButton,
      pressed && (isDark ? "bg-slate-700 text-white hover:bg-slate-700" : "bg-white text-slate-900 shadow-sm hover:bg-white")
    )
  // The preview is empty then, so what it said before is out of date.
  const problem: IConsoleEntry | null =
    app?.react === null
      ? { level: "error", parts: [{ kind: "text", text: t("playgroundReactOffline") }] }
      : app?.problem
        ? { level: "error", parts: [{ kind: "text", text: t(`playgroundJsx_${app.problem.kind}`, { name: app.problem.name ?? "" }) }], place: `App.jsx:${app.problem.line}` }
        : null
  const explain = (message: string) => {
    const hint = findHint(message)
    return hint && t(hint.key, hint.values)
  }
  const themeLabel = isDark ? t("playgroundLight") : t("playgroundDark")

  return (
    <section
      ref={sectionRef}
      aria-label={t(react ? "playgroundReactTitle" : hasJs ? "playgroundJsTitle" : tailwind ? "playgroundTwTitle" : "playgroundTitle")}
      data-playground-theme={theme}
      className={cn("my-5 overflow-hidden rounded-2xl border shadow-sm", isDark ? "border-slate-700" : "border-slate-300")}
    >
      <div className={cn("flex flex-wrap items-center justify-end gap-1 border-b px-2 py-1.5", bar)}>
        {/* Phones need the room for the Khmer button labels. */}
        {fileNames.length > 1 ? (
          <div role="group" aria-label={t("playgroundFiles")} className="flex w-full flex-wrap gap-1 sm:mr-auto sm:w-auto">
            {fileNames.map((name) => (
              <button key={name} type="button" aria-pressed={file === name} onClick={() => setFile(name)} className={cn(choice(file === name), "font-mono")}>
                {name === "data" ? dataName : react && name === "js" ? "App.jsx" : FILE_NAMES[name]}
              </button>
            ))}
          </div>
        ) : (
          <span className={cn("mr-auto hidden pl-2 font-mono text-xs font-semibold sm:inline", isDark ? "text-slate-300" : "text-slate-600")}>
            {react ? "App.jsx" : hasJs ? FILE_NAMES.js : "HTML"}
          </span>
        )}
        <button
          type="button"
          onClick={() => {
            // A new theme runs the script again, which should find what it saved.
            setPreview((p) => ({ ...p, saved }))
            setTheme(isDark ? "light" : "dark")
          }}
          aria-label={themeLabel}
          title={themeLabel}
          className={toolButton}
        >
          {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </button>
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? t("playgroundCopied") : t("playgroundCopy")}
          title={copied ? t("playgroundCopied") : t("playgroundCopy")}
          className={toolButton}
        >
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
        </button>
        <button type="button" onClick={reset} disabled={!changed} className={toolButton}>
          <RotateCcw className="size-4" />
          {t("playgroundReset")}
        </button>
        <button
          type="button"
          onClick={() => show(files)}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-600 px-2.5 text-xs font-semibold whitespace-nowrap text-white sm:px-3.5 transition-colors outline-none hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-1"
        >
          <Play className="size-3.5 fill-current" />
          {t("playgroundRun")}
        </button>
      </div>

      <div className={cn("max-h-[28rem] overflow-y-auto", isDark ? "bg-slate-950" : "bg-white")}>
        <div className="relative min-h-32 py-3">
          <div aria-hidden className={CODE_TEXT}>
            {lines.map((line, i) => (
              <div key={i} className="relative">
                <span
                  className={cn(
                    "absolute -left-12 w-9 text-right select-none",
                    isDark ? "text-slate-500" : "text-slate-400"
                  )}
                >
                  {i + 1}
                </span>
                {line.length === 0 ? <br /> : line.map((token, j) => (
                  <span key={j} className={colors[token.kind]}>{token.text}</span>
                ))}
              </div>
            ))}
          </div>
          <textarea
            key={file}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={onKeyDown}
            onBlur={() => { releaseTab.current = false }}
            aria-label={t(react && file === "js" ? "playgroundJsxEditor" : EDITOR_LABELS[file])}
            aria-describedby={hintId}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            autoComplete="off"
            className={cn(
              CODE_TEXT,
              "absolute inset-0 h-full w-full resize-none overflow-hidden bg-transparent py-3 text-transparent outline-none",
              "focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-inset",
              isDark ? "caret-white selection:bg-blue-500/40" : "caret-slate-900 selection:bg-blue-300/50"
            )}
          />
        </div>
      </div>
      <p id={hintId} className="sr-only">{t("playgroundHint")}</p>

      <div className={cn("flex items-center gap-2 border-y px-4 py-2 text-xs", bar, !hasPage && "hidden")}>
        <span className={cn("shrink-0 font-semibold", isDark ? "text-slate-300" : "text-slate-600")}>
          {t("playgroundResult")}
        </span>
        {pageTitle && (
          <span
            data-testid="playground-page-title"
            className={cn("rounded-md px-2 py-0.5", address ? "break-all font-mono" : "truncate", isDark ? "bg-slate-800 text-slate-200" : "bg-white text-slate-700")}
          >
            {pageTitle}
          </span>
        )}
        {hasWidths && (
          <div role="group" aria-label={t("playgroundWidth")} className="ml-auto flex shrink-0 items-center gap-1">
            {width && <span data-testid="playground-width" className={cn("mr-1 font-mono", isDark ? "text-slate-300" : "text-slate-600")}>{width}px</span>}
            {([["phone", Smartphone, "playgroundPhone"], ...(tailwind ? ([["tablet", Tablet, "playgroundTablet"]] as const) : []), ["computer", Monitor, "playgroundComputer"]] as const).map(([name, Icon, label]) => (
              <button key={name} type="button" aria-pressed={view === name} aria-label={t(label)} title={t(label)} onClick={() => setChosenView(name)} className={choice(view === name)}>
                <Icon className={cn("size-4", name === "tablet" && "size-5 -rotate-90")} />
              </button>
            ))}
          </div>
        )}
      </div>
      <div ref={stageRef} aria-hidden={!hasPage} className={cn("overflow-hidden", !hasPage && "h-0", hasWidths && (isDark ? "bg-slate-800" : "bg-slate-200"))}>
        <iframe
          key={ran.run}
          ref={frameRef}
          title={t("playgroundResult")}
          tabIndex={hasPage ? undefined : -1}
          sandbox={hasJs ? JS_SANDBOX : PREVIEW_SANDBOX}
          srcDoc={previewDocument}
          onLoad={(event) => {
            if (hasJs) return
            fitPreview(event.currentTarget, stageRef.current, scale)
            setAddress(readPreviewAddress(event.currentTarget.contentDocument?.URL))
          }}
          style={{ colorScheme: theme, ...(width && { width }), ...(scale < 1 && { transform: `scale(${scale})` }) }}
          className={cn("mx-auto block h-56 w-full origin-top-left border-0", isDark ? "bg-[#121212]" : "bg-white")}
        />
      </div>
      {react && !problem && mapNodes.length > 0 && <ComponentMap nodes={mapNodes} isDark={isDark} className={bar} />}
      {app?.tailwind?.problem && <TailwindClasses result={{ ...app.tailwind, classes: [] }} isDark={isDark} colors={colors} className={bar} />}
      {tailwind && tailwindPage && <TailwindClasses result={tailwindPage.result} isDark={isDark} colors={colors} className={bar} />}
      {hasJs && <PlaygroundConsole entries={problem ? [problem] : entries} isDark={isDark} isLive={preview.run > 0} className={bar} explain={react ? explain : undefined} />}
    </section>
  )
}
