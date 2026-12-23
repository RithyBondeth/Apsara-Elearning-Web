import { useTranslations } from "next-intl"
import { Split } from "lucide-react"
import { cn } from "@/lib/utils"
import { decideConflict, readConflict } from "./merge-files"

const CHOICE = "min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-offset-2"

/** The first conflict of a file as two versions to choose from, like the buttons in an editor. */
export function GitConflict({ text, onDecide }: { text: string; onDecide: (text: string) => void }) {
  const t = useTranslations("learn")
  const conflict = readConflict(text)
  if (!conflict) return null
  const sides = [
    { side: "ours", name: t("gitOurs"), label: conflict.oursLabel, text: conflict.ours, box: "border-indigo-300 bg-indigo-50 dark:border-indigo-500/40 dark:bg-indigo-500/10", button: "bg-indigo-600 hover:bg-indigo-700 focus-visible:ring-indigo-400" },
    { side: "theirs", name: t("gitTheirs"), label: conflict.theirsLabel, text: conflict.theirs, box: "border-orange-300 bg-orange-50 dark:border-orange-500/40 dark:bg-orange-500/10", button: "bg-orange-700 hover:bg-orange-800 focus-visible:ring-orange-400" },
  ] as const
  return (
    <div className="mb-3" data-testid="git-conflict">
      <p className="mb-2 flex items-center gap-2 text-sm leading-7 text-foreground">
        <Split className="size-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden />
        {t("gitConflictChoose")}
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {sides.map(({ side, name, label, text: lines, box, button }) => (
          <div key={side} role="group" aria-label={name} className={cn("flex min-w-0 flex-col gap-2 rounded-xl border-2 p-3", box)}>
            <p className="text-xs leading-6 font-semibold text-foreground">{name} <span className="font-mono text-[11px] font-normal [overflow-wrap:anywhere] text-muted-foreground">{label}</span></p>
            <pre className="flex-1 rounded-lg bg-card p-2 font-mono text-xs leading-6 whitespace-pre-wrap [font-variant-ligatures:none] [overflow-wrap:anywhere] text-foreground">{lines.replace(/\n$/, "") || t("gitConflictNothing")}</pre>
            <button type="button" className={cn(CHOICE, "self-start", button)} onClick={() => onDecide(decideConflict(text, side))}>{t("gitConflictKeep")}</button>
          </div>
        ))}
      </div>
      <button type="button" className={cn(CHOICE, "mt-3 bg-slate-700 hover:bg-slate-800 focus-visible:ring-slate-400")} onClick={() => onDecide(decideConflict(text, "both"))}>{t("gitConflictBoth")}</button>
      <p className="mt-2 text-xs leading-6 text-muted-foreground">{t("gitConflictEdit")}</p>
    </div>
  )
}
