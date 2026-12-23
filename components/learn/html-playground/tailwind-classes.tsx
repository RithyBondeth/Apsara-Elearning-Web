"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { cn } from "@/lib/utils"
import { tokenizeCssLines } from "./css-tokens"
import type { TTokenKind } from "./html-tokens"
import type { ITailwindResult } from "./tailwind-compile"

interface ITailwindClassesProps {
  result: ITailwindResult | null
  isDark: boolean
  colors: Record<TTokenKind, string>
  /** The editor's bar colours. */
  className: string
}

/**
 * The classes of the page, each a button that shows the CSS it stands for, so
 * students can tie Tailwind to the CSS they already know. A class that Tailwind
 * does not know is marked: that is how a spelling mistake shows.
 */
export function TailwindClasses({ result, isDark, colors, className }: ITailwindClassesProps) {
  const t = useTranslations("learn")
  const [chosen, setChosen] = useState<string | null>(null)
  const classes = result?.classes ?? []
  const shown = classes.find(({ name }) => name === chosen) ?? classes[0]
  const problem = result?.problem
  const message = !result
    ? t("playgroundTwOffline")
    : problem?.kind === "unknownApply"
      ? t("playgroundTwUnknownApply", { name: problem.name })
      : problem
        ? t(problem.kind === "blocked" ? "playgroundTwBlocked" : "playgroundTwSyntax")
        : null

  return (
    <div className={cn("border-t px-4 py-3 text-xs", className)}>
      {message && (
        <p role="alert" className={cn("mb-3 rounded-lg px-3 py-2 leading-relaxed", isDark ? "bg-rose-500/15 text-rose-200" : "bg-rose-50 text-rose-800")}>
          {message}
        </p>
      )}
      {shown && (
        <>
          <p className={cn("mb-2 font-semibold", isDark ? "text-slate-300" : "text-slate-600")}>{t("playgroundTwClasses")}</p>
          <div role="group" aria-label={t("playgroundTwClasses")} className="flex max-h-36 flex-wrap gap-1.5 overflow-y-auto p-0.5">
            {classes.map(({ name, css, color }) => (
              <button
                key={name}
                type="button"
                aria-pressed={name === shown.name}
                onClick={() => setChosen(name)}
                className={cn(
                  "inline-flex min-h-8 max-w-full items-center gap-1.5 rounded-md border px-2 py-1 text-left font-mono break-all outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                  isDark ? "border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700" : "border-slate-300 bg-white text-slate-800 hover:bg-slate-50",
                  !css && (isDark ? "border-dashed border-rose-400 text-rose-300" : "border-dashed border-rose-500 text-rose-700"),
                  name === shown.name && "border-blue-600 bg-blue-600 text-white hover:bg-blue-600"
                )}
              >
                {color && <span aria-hidden className="size-3 shrink-0 rounded-sm border border-black/20" style={{ backgroundColor: color }} />}
                {name}
                {!css && <span className="sr-only">{t("playgroundTwUnknownShort")}</span>}
              </button>
            ))}
          </div>
          <div aria-live="polite" className={cn("mt-2 rounded-lg px-3 py-2", isDark ? "bg-slate-950" : "bg-white")}>
            {shown.css ? (
              <pre data-testid="tailwind-css" className="m-0! max-h-60 overflow-auto rounded-none! border-0! bg-transparent! p-0! font-mono text-[13px] leading-relaxed whitespace-pre-wrap [font-variant-ligatures:none]">
                {tokenizeCssLines(shown.css).map((line, i) => (
                  <span key={i} className="block min-h-[1em]">
                    {line.map((token, j) => (
                      <span key={j} className={colors[token.kind]}>{token.text}</span>
                    ))}
                  </span>
                ))}
              </pre>
            ) : (
              <p className={cn("leading-relaxed", isDark ? "text-rose-200" : "text-rose-800")}>{t("playgroundTwUnknown", { name: shown.name })}</p>
            )}
          </div>
        </>
      )}
    </div>
  )
}
