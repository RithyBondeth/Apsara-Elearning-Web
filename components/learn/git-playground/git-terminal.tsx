import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react"
import { useTranslations } from "next-intl"
import { CornerDownLeft } from "lucide-react"
import { cn } from "@/lib/utils"
import type { IOutputLine, TNote, TTone } from "./git-output"
import type { ITerminalEntry } from "./git-lesson"
import { GITHUB_URL } from "./git-remote"

/** Always dark, as students will meet it, whatever the theme of the site. */

const TONES: Record<TTone, string> = {
  plain: "text-slate-200",
  add: "text-emerald-300",
  remove: "text-rose-300",
  hunk: "text-cyan-300",
  strong: "font-semibold text-white",
  id: "text-amber-300",
  error: "text-rose-300",
}

const NOTES: Record<TNote, string> = {
  editor: "gitNoteEditor",
  unknown: "gitNoteUnknown",
  option: "gitNoteOption",
  folder: "gitNoteFolder",
  conflict: "gitNoteConflict",
  help: "gitNoteHelp",
  clone: "gitNoteClone",
  diverged: "gitNoteDiverged",
  merging: "gitNoteMerging",
  graph: "gitNoteGraph",
}

export function OutputLines({ lines }: { lines: IOutputLine[] }) {
  return lines.map(({ text, tone }, at) => (
    <div key={at} className={cn("min-h-[1.6em] whitespace-pre-wrap [overflow-wrap:anywhere]", TONES[tone])}>{text}</div>
  ))
}

/** `isShort` leaves out the names on a phone, where the student needs the room to type. */
const Prompt = ({ branch, isShort }: { branch: string | null; isShort?: boolean }) => (
  <span className="shrink-0 text-sky-300 select-none" aria-hidden>
    <span className={cn(isShort && "hidden sm:inline")}>
      my-website{branch && <span className="text-indigo-300"> ({branch})</span>}{" "}
    </span>
    $
  </span>
)

/** Commands to tap instead of type, which matters most on a phone. */
const SHORTCUTS = ["git status", "git add .", 'git commit -m "…"', "git log --oneline", "git diff"]
const GITHUB_SHORTCUTS = ["git push", "git pull", `git remote add origin ${GITHUB_URL}`, "git push -u origin main"]

interface IGitTerminalProps {
  entries: ITerminalEntry[]
  branch: string | null
  hasGitHub: boolean
  onRun: (input: string) => void
}

export function GitTerminal({ entries, branch, hasGitHub, onRun }: IGitTerminalProps) {
  const t = useTranslations("learn")
  const [input, setInput] = useState("")
  /** How far back in the earlier commands the arrow keys are; 0 is the new line. */
  const [recall, setRecall] = useState(0)
  const logRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Only this box scrolls, never the page the student is reading.
  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [entries])

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (input.trim()) onRun(input.trim())
    setInput("")
    setRecall(0)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return
    event.preventDefault()
    const next = Math.min(Math.max(recall + (event.key === "ArrowUp" ? 1 : -1), 0), entries.length)
    setRecall(next)
    setInput(next === 0 ? "" : entries[entries.length - next].input)
  }

  const suggest = (command: string) => {
    const at = command.indexOf("…")
    setInput(command.replace("…", ""))
    // After React has put the text in, so that the cursor can go between the quotes.
    requestAnimationFrame(() => {
      inputRef.current?.focus({ preventScroll: true })
      if (at >= 0) inputRef.current?.setSelectionRange(at, at)
    })
  }

  return (
    <div className="border-t bg-slate-950 font-mono text-[13px] leading-[1.6] [font-variant-ligatures:none]">
      <div ref={logRef} role="log" aria-label={t("gitTerminal")} aria-live="polite" tabIndex={0} className="max-h-72 overflow-y-auto px-4 pt-3 outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-inset">
        {entries.map((entry, at) => (
          <div key={at} className="pb-2">
            <div className="flex flex-wrap gap-x-2">
              <Prompt branch={entry.branch} />
              <span className="font-semibold text-white [overflow-wrap:anywhere]">{entry.input}</span>
            </div>
            <OutputLines lines={entry.output} />
            {entry.note && <p className="mt-1 rounded-md bg-sky-500/15 px-2.5 py-1.5 font-sans text-xs leading-6 text-sky-100">{t(NOTES[entry.note])}</p>}
          </div>
        ))}
      </div>
      <form onSubmit={submit} className="flex items-center gap-2 px-4 py-2">
        <Prompt branch={branch} isShort />
        <input
          ref={inputRef}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={onKeyDown}
          aria-label={t("gitCommand")}
          placeholder="git status"
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          // 16px keeps phones from zooming in on the page.
          className="h-10 min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-slate-500 sm:text-[13px]"
        />
        <button type="submit" aria-label={t("gitRun")} title={t("gitRun")} className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-slate-300 outline-none hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-sky-500">
          <CornerDownLeft className="size-4" aria-hidden />
        </button>
      </form>
      <div role="group" aria-label={t("gitShortcuts")} className="flex gap-2 overflow-x-auto px-4 pb-3">
        {[...SHORTCUTS, ...(hasGitHub ? GITHUB_SHORTCUTS : [])].map((command) => (
          <button key={command} type="button" onClick={() => suggest(command)} className="shrink-0 rounded-full border border-slate-700 px-3 py-1.5 text-xs text-slate-300 outline-none hover:border-slate-500 hover:text-white focus-visible:ring-2 focus-visible:ring-sky-500">
            {command}
          </button>
        ))}
      </div>
    </div>
  )
}
