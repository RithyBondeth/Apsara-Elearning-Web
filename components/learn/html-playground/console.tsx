import { useEffect, useRef } from "react"
import { useTranslations } from "next-intl"
import { cn } from "@/lib/utils"
import type { IConsoleEntry, TConsoleKind } from "./js-preview"

/** What the student's script logged, and its errors, as in a browser's developer tools. */

const PART_COLORS: Record<"light" | "dark", Record<TConsoleKind, string>> = {
  light: { text: "", string: "text-emerald-700", number: "text-blue-700", other: "text-violet-700" },
  dark: { text: "", string: "text-emerald-300", number: "text-sky-300", other: "text-violet-300" },
}

interface IPlaygroundConsoleProps {
  entries: IConsoleEntry[]
  isDark: boolean
  /** Reads new lines aloud. Off until the student presses Run, or every example would speak on opening the lesson. */
  isLive: boolean
  className?: string
  /** A sentence that explains a warning or an error, if there is one. */
  explain?: (message: string) => string | null
}

export function PlaygroundConsole({ entries, isDark, isLive, className, explain }: IPlaygroundConsoleProps) {
  const t = useTranslations("learn")
  const colors = PART_COLORS[isDark ? "dark" : "light"]
  const logRef = useRef<HTMLDivElement>(null)

  // An error stops the script, so it comes last: under hundreds of lines when a
  // loop never ended. Long output without one stays at its first line.
  useEffect(() => {
    const log = logRef.current
    if (log && entries.at(-1)?.level === "error") log.scrollTop = log.scrollHeight
  }, [entries])

  return (
    <>
      <div className={cn("border-y px-4 py-2 text-xs font-semibold", className, isDark ? "text-slate-300" : "text-slate-600")}>
        {t("playgroundConsole")}
      </div>
      <div
        ref={logRef}
        role="log"
        aria-label={t("playgroundConsole")}
        aria-live={isLive ? "polite" : "off"}
        tabIndex={0}
        className={cn(
          "max-h-72 min-h-12 overflow-y-auto font-mono text-[13px] leading-[1.8] [font-variant-ligatures:none] outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-inset",
          isDark ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"
        )}
      >
        {entries.length === 0 && (
          <p className={cn("px-4 py-2.5", isDark ? "text-slate-400" : "text-slate-500")}>{t("playgroundConsoleEmpty")}</p>
        )}
        {entries.map((entry, i) => {
          const hint = entry.level === "log" ? null : explain?.(entry.parts.map((part) => part.text).join(" "))
          return (
          <div
            key={i}
            data-level={entry.level}
            className={cn(
              "flex items-start gap-3 border-b px-4 py-1.5",
              isDark ? "border-slate-800" : "border-slate-100",
              entry.level === "error" && (isDark ? "bg-red-950/60 text-red-200" : "bg-red-50 text-red-800"),
              entry.level === "warn" && (isDark ? "bg-amber-950/50 text-amber-200" : "bg-amber-50 text-amber-900")
            )}
          >
            <span className="min-w-0 flex-1 whitespace-pre-wrap [overflow-wrap:anywhere]">
              {entry.parts.map((part, j) => (
                <span key={j}>
                  {j > 0 && " "}
                  <span className={entry.level === "log" ? colors[part.kind] : undefined}>{part.text}</span>
                </span>
              ))}
              {hint && <span className="mt-0.5 block font-sans leading-relaxed">💡 {hint}</span>}
            </span>
            {entry.place && <span className="shrink-0 text-xs leading-[1.95] underline decoration-dotted underline-offset-4">{entry.place}</span>}
          </div>
          )
        })}
      </div>
    </>
  )
}
