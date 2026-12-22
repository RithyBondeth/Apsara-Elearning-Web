"use client"

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react"
import { useTranslations } from "next-intl"
import { useTheme } from "next-themes"
import { Check, Copy, Monitor, Moon, Play, RotateCcw, Smartphone, Sun } from "lucide-react"
import { cn } from "@/lib/utils"
import { useHydrated } from "@/hooks/utils/use-hydrated"
import { usePlaygroundStore, type TPlaygroundTheme } from "@/stores/playground/playground-store"
import { tokenizeCssLines } from "./css-tokens"
import { buildPreviewDocument, readPageTitle, readPreviewAddress, tokenizeHtmlLines, type TTokenKind } from "./html-tokens"

/**
 * An HTML practice editor: the student edits the lesson's code and presses Run
 * to see the page it makes. Written in lesson markdown as an ```html-live fence.
 *
 * A ```css-live fence passes `css` too. The editor then has two files,
 * index.html and style.css, and the result can be seen at phone or computer width.
 *
 * The preview is a sandboxed iframe that never runs scripts, and whose forms can only
 * reach our sample pages, so whatever is typed or pasted stays harmless. See PREVIEW_SANDBOX.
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
     site as the signed-in student. A JavaScript editor must drop this one.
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

type TFile = "html" | "css"
type TView = "phone" | "computer"

/**
 * Grows the preview to show its whole page, so a picture or a video's buttons
 * are not cut off. Long pages stop at the limit and scroll. The default height
 * comes back first, or the frame could never shrink again.
 *
 * A scaled frame still takes up its full size, so its stage is cut to match.
 */
function fitPreview(frame: HTMLIFrameElement, stage: HTMLElement | null, scale: number) {
  frame.style.height = ""
  // Null when a link has taken the frame to another website.
  const page = frame.contentDocument?.documentElement
  if (page) frame.style.height = `${Math.min(Math.max(page.scrollHeight, frame.clientHeight), PREVIEW_MAX_HEIGHT)}px`
  if (stage) stage.style.height = scale < 1 ? `${frame.offsetHeight * scale}px` : ""
}

/** The preview's width for a view, and how far to shrink it to fit the space. */
function sizePreview(view: TView, space: number) {
  const width = view === "phone" ? Math.min(PHONE_WIDTH, space) : Math.max(COMPUTER_MIN_WIDTH, space)
  return { width, scale: Math.min(1, space / width) }
}

/* The textarea lies exactly over the coloured layer, so both must share every
   property that affects where a glyph lands. Khmer needs the tall line. The
   code font's ligatures are off: beginners must see `</` as two characters. */
const CODE_TEXT = "whitespace-pre-wrap break-words pl-12 pr-4 font-mono text-[14px] leading-[1.9] tracking-normal [font-variant-ligatures:none]"

export function HtmlPlayground({ code: initialCode, css: initialCss }: { code: string; css?: string }) {
  const t = useTranslations("learn")
  const hintId = useId()
  const hydrated = useHydrated()
  const { resolvedTheme } = useTheme()
  const storedTheme = usePlaygroundStore((s) => s.theme)
  const setTheme = usePlaygroundStore((s) => s.setTheme)

  const hasCss = initialCss !== undefined
  const starter: Record<TFile, string> = { html: initialCode.replace(/\n$/, ""), css: initialCss ?? "" }
  const [files, setFiles] = useState(starter)
  const [file, setFile] = useState<TFile>(hasCss ? "css" : "html")
  const code = files[file]
  const setCode = (next: string) => setFiles((f) => ({ ...f, [file]: next }))
  // `run` counts up so running unchanged code still reloads the page.
  const [preview, setPreview] = useState({ files: starter, run: 0 })
  const [address, setAddress] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const releaseTab = useRef(false)

  const stageRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLIFrameElement>(null)
  // 0 until measured; the frame then simply fills its space.
  const [space, setSpace] = useState(0)
  const [chosenView, setChosenView] = useState<TView | null>(null)
  const view: TView = chosenView ?? (space > 0 && space < COMPUTER_MIN_WIDTH ? "phone" : "computer")
  const size = hasCss && space > 0 ? sizePreview(view, space) : null
  const width = size?.width
  const scale = size?.scale ?? 1

  useEffect(() => {
    const stage = stageRef.current
    if (!hasCss || !stage) return
    const observer = new ResizeObserver(() => setSpace(stage.clientWidth))
    observer.observe(stage)
    return () => observer.disconnect()
  }, [hasCss])

  // A new width wraps the page differently, which changes its height.
  useEffect(() => {
    if (width && frameRef.current) fitPreview(frameRef.current, stageRef.current, scale)
  }, [width, scale])

  const siteTheme: TPlaygroundTheme = resolvedTheme === "light" ? "light" : "dark"
  const theme = hydrated ? storedTheme ?? siteTheme : "dark"
  const isDark = theme === "dark"
  const colors = TOKEN_COLORS[theme]

  const lines = useMemo(() => (file === "css" ? tokenizeCssLines(code) : tokenizeHtmlLines(code)), [file, code])
  const origin = hydrated ? window.location.origin : ""
  const previewDocument = useMemo(
    () => buildPreviewDocument(preview.files.html, theme, origin, hasCss ? preview.files.css : undefined),
    [preview.files, theme, origin, hasCss]
  )

  const show = (next: Record<TFile, string>) => {
    setPreview((p) => ({ files: next, run: p.run + 1 }))
    setAddress(null)
  }

  const reset = () => {
    setFiles(starter)
    show(starter)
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
  const changed = [files, preview.files].some((f) => f.html !== starter.html || f.css !== starter.css)
  const pageTitle = address ?? readPageTitle(preview.files.html) ?? (hasCss ? null : t("playgroundNoTitle"))
  const choice = (pressed: boolean) =>
    cn(
      toolButton,
      pressed && (isDark ? "bg-slate-700 text-white hover:bg-slate-700" : "bg-white text-slate-900 shadow-sm hover:bg-white")
    )
  const themeLabel = isDark ? t("playgroundLight") : t("playgroundDark")

  return (
    <section
      aria-label={t("playgroundTitle")}
      data-playground-theme={theme}
      className={cn("my-5 overflow-hidden rounded-2xl border shadow-sm", isDark ? "border-slate-700" : "border-slate-300")}
    >
      <div className={cn("flex flex-wrap items-center justify-end gap-1 border-b px-2 py-1.5", bar)}>
        {/* Phones need the room for the Khmer button labels. */}
        {hasCss ? (
          <div role="group" aria-label={t("playgroundFiles")} className="flex w-full gap-1 sm:mr-auto sm:w-auto">
            {(["html", "css"] as const).map((name) => (
              <button key={name} type="button" aria-pressed={file === name} onClick={() => setFile(name)} className={cn(choice(file === name), "font-mono")}>
                {name === "html" ? "index.html" : "style.css"}
              </button>
            ))}
          </div>
        ) : (
          <span className={cn("mr-auto hidden pl-2 font-mono text-xs font-semibold sm:inline", isDark ? "text-slate-300" : "text-slate-600")}>
            HTML
          </span>
        )}
        <button
          type="button"
          onClick={() => setTheme(isDark ? "light" : "dark")}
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
            aria-label={file === "css" ? t("playgroundCssEditor") : t("playgroundEditor")}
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

      <div className={cn("flex items-center gap-2 border-y px-4 py-2 text-xs", bar)}>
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
        {hasCss && (
          <div role="group" aria-label={t("playgroundWidth")} className="ml-auto flex shrink-0 items-center gap-1">
            {width && <span data-testid="playground-width" className={cn("mr-1 font-mono", isDark ? "text-slate-300" : "text-slate-600")}>{width}px</span>}
            {([["phone", Smartphone, "playgroundPhone"], ["computer", Monitor, "playgroundComputer"]] as const).map(([name, Icon, label]) => (
              <button key={name} type="button" aria-pressed={view === name} aria-label={t(label)} title={t(label)} onClick={() => setChosenView(name)} className={choice(view === name)}>
                <Icon className="size-4" />
              </button>
            ))}
          </div>
        )}
      </div>
      <div ref={stageRef} className={cn("overflow-hidden", hasCss && (isDark ? "bg-slate-800" : "bg-slate-200"))}>
        <iframe
          key={preview.run}
          ref={frameRef}
          title={t("playgroundResult")}
          sandbox={PREVIEW_SANDBOX}
          srcDoc={previewDocument}
          onLoad={(event) => {
            fitPreview(event.currentTarget, stageRef.current, scale)
            setAddress(readPreviewAddress(event.currentTarget.contentDocument?.URL))
          }}
          style={{ colorScheme: theme, ...(width && { width }), ...(scale < 1 && { transform: `scale(${scale})` }) }}
          className={cn("mx-auto block h-56 w-full origin-top-left border-0", isDark ? "bg-[#121212]" : "bg-white")}
        />
      </div>
    </section>
  )
}
