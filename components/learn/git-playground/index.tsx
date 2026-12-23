"use client"

import { useMemo, useReducer, useRef, useState } from "react"
import { useTranslations } from "next-intl"
import { useTheme } from "next-themes"
import { ArrowRight, Check, Cloud, GitBranch, Pencil, Play, RotateCcw, Undo2, X } from "lucide-react"
import { useHydrated } from "@/hooks/utils/use-hydrated"
import { buildPreviewDocument } from "@/components/learn/html-playground/html-tokens"
import { cn } from "@/lib/utils"
import { describeDiff } from "./git-output"
import { changeSession, readPrompt, startSession, type TGitHubEvent, type TGitLesson } from "./git-lesson"
import { readConflict } from "./merge-files"
import { GitConflict } from "./git-conflict"
import { GitPulls } from "./git-pulls"
import { GitReadme } from "./git-readme"
import { GitSite } from "./git-site"
import { GitStage } from "./git-stage"
import { findChanges, formatDate, shortId } from "./git-state"
import { GitTerminal, OutputLines } from "./git-terminal"
import { useFlyingCards } from "./use-flying-cards"

/**
 * A Git simulator for lessons, written in markdown as a ```git-live fence (see
 * git-lesson.ts). It draws the folder, the staging area and the history, and
 * files move between them as commands run. A student follows the guided steps,
 * types commands freely, or both.
 *
 * Nothing real happens: see git-state.ts. The page preview is a frame that may
 * do nothing at all, not even run scripts.
 */

/** Lesson text with `code` in it. */
function StepText({ children }: { children: string }) {
  return children.split("`").map((part, at) =>
    at % 2 === 1 ? <code key={at} className="rounded bg-foreground/10 px-1.5 py-0.5 font-mono text-[0.9em]">{part}</code> : part
  )
}

/** The words on the button of a step that happens on GitHub. */
function labelOf(event: TGitHubEvent): string {
  if (event === "create" || event === "publish") return event === "create" ? "gitHubCreate" : "gitHubPublish"
  if (event === "merge") return "gitPullMerge"
  return "write" in event ? "gitHubEdit" : "open" in event ? "gitPullOpenOne" : "gitPullComment"
}

const TOOL = "inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-muted-foreground outline-none transition-colors hover:bg-foreground/10 hover:text-foreground focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:pointer-events-none disabled:opacity-40"

export function GitPlayground({ lesson }: { lesson: TGitLesson }) {
  const t = useTranslations("learn")
  const hydrated = useHydrated()
  const { resolvedTheme } = useTheme()
  const [session, dispatch] = useReducer(changeSession, lesson, startSession)
  const [chosenFile, setOpenFile] = useState<string | null>(null)
  const rootRef = useRef<HTMLElement>(null)
  useFlyingCards(rootRef, session.git)

  const { git, selected } = session
  // A conflict opens by itself, because nothing else can go on before it is decided.
  const conflicted = Object.keys(git.repository?.merging?.conflicts ?? {}).find((path) => readConflict(git.files[path] ?? ""))
  const openFile = chosenFile ?? conflicted ?? null
  const step = lesson.steps[session.step]
  const isStepDone = session.isStepDone || (step && !step.run && !step.write && !step.gitHub)
  const commit = selected ? git.repository?.commits[selected] : undefined
  const before = commit?.parents[0] ? git.repository!.commits[commit.parents[0]].files : {}
  const pageFiles = commit?.files ?? git.files
  const theme = hydrated && resolvedTheme === "dark" ? "dark" : "light"
  const page = useMemo(
    () => (hydrated ? buildPreviewDocument(pageFiles["index.html"] ?? "", theme, window.location.origin, pageFiles["style.css"]) : ""),
    [hydrated, pageFiles, theme]
  )

  return (
    <section ref={rootRef} aria-label={t("gitTitle")} data-git-playground className="relative my-5 overflow-hidden rounded-2xl border bg-card shadow-sm">
      <div className="flex flex-wrap items-center gap-1 border-b bg-muted/60 px-3 py-1.5">
        <GitBranch className="size-4 text-indigo-600 dark:text-indigo-400" aria-hidden />
        <span className="mr-auto text-xs font-semibold text-foreground">{t("gitTitle")}</span>
        <button type="button" className={TOOL} aria-label={t("gitBack")} title={t("gitBack")} disabled={session.past.length === 0} onClick={() => dispatch({ type: "back" })}>
          <Undo2 className="size-4" aria-hidden />
          <span className="hidden sm:inline">{t("gitBack")}</span>
        </button>
        <button
          type="button"
          className={TOOL}
          aria-label={t("gitReset")}
          title={t("gitReset")}
          disabled={session.past.length === 0}
          onClick={() => {
            setOpenFile(null)
            dispatch({ type: "reset", lesson })
          }}
        >
          <RotateCcw className="size-4" aria-hidden />
          <span className="hidden sm:inline">{t("gitReset")}</span>
        </button>
      </div>

      {lesson.steps.length > 0 && (
        <div className="border-b bg-indigo-50/70 px-4 py-3 dark:bg-indigo-500/10">
          <div className="mb-2 flex items-center gap-1.5" aria-hidden>
            {lesson.steps.map((_, at) => (
              <span key={at} className={cn("h-1.5 flex-1 rounded-full transition-colors", at < session.step || (at === session.step && isStepDone) ? "bg-indigo-600 dark:bg-indigo-400" : at === session.step ? "bg-indigo-300 dark:bg-indigo-500/60" : "bg-foreground/15")} />
            ))}
          </div>
          <div aria-live="polite">
            {step ? (
              <>
                <p className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">{t("gitStep", { step: session.step + 1, total: lesson.steps.length })}</p>
                <p className="text-sm leading-7 text-foreground"><StepText>{isStepDone && step.then ? step.then : step.text}</StepText></p>
              </>
            ) : (
              <p className="flex items-center gap-2 text-sm leading-7 font-semibold text-emerald-700 dark:text-emerald-300">
                <Check className="size-4 shrink-0" aria-hidden />
                {t("gitFinished")}
              </p>
            )}
          </div>
          {step && (
            <button
              type="button"
              onClick={() => dispatch(isStepDone ? { type: "next" } : { type: "step", step })}
              className="mt-2 inline-flex min-h-10 max-w-full items-center gap-2 rounded-lg bg-indigo-600 px-3.5 py-2 text-left text-sm font-semibold text-white outline-none hover:bg-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2"
            >
              {isStepDone ? <ArrowRight className="size-4 shrink-0" aria-hidden /> : step.run ? <Play className="size-3.5 shrink-0 fill-current" aria-hidden /> : step.gitHub ? <Cloud className="size-4 shrink-0" aria-hidden /> : <Pencil className="size-4 shrink-0" aria-hidden />}
              {isStepDone || !step.run ? t(isStepDone ? "gitNext" : step.gitHub ? labelOf(step.gitHub) : "gitDoEdit") : <span className="font-mono text-[13px] [font-variant-ligatures:none] [overflow-wrap:anywhere]">{step.run}</span>}
            </button>
          )}
        </div>
      )}

      <GitStage
        git={git}
        selected={selected}
        openFile={openFile}
        onOpenFile={(path) => setOpenFile(path === openFile ? null : path)}
        onSelect={(id) => dispatch({ type: "select", id })}
        showsGitHub={lesson.gitHub}
        showsSite={lesson.site}
        onGitHub={(event) => dispatch({ type: "gitHub", event })}
      />

      {openFile !== null && openFile in git.files && (
        <div className="border-t px-4 py-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <label htmlFor={`file-${openFile}`} className="text-xs font-semibold text-foreground">{t("gitEdit", { file: openFile })}</label>
            <button type="button" className={TOOL} aria-label={t("gitClose")} onClick={() => setOpenFile(null)}><X className="size-4" aria-hidden /></button>
          </div>
          <GitConflict text={git.files[openFile]} onDecide={(text) => dispatch({ type: "write", path: openFile, text })} />
          <textarea
            id={`file-${openFile}`}
            value={git.files[openFile].replace(/\n$/, "")}
            onChange={(event) => dispatch({ type: "write", path: openFile, text: event.target.value })}
            rows={Math.min(Math.max(git.files[openFile].split("\n").length, 3), 12)}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            className="w-full rounded-lg border bg-background p-3 font-mono text-base leading-7 text-foreground outline-none [font-variant-ligatures:none] focus-visible:ring-2 focus-visible:ring-sky-500 sm:text-[13px]"
          />
        </div>
      )}

      {commit && (
        <div className="border-t px-4 py-3" data-testid="git-commit">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-sm font-semibold break-words text-foreground">{commit.message.split("\n")[0]}</p>
              <p className="font-mono text-[11px] leading-5 text-muted-foreground">{shortId(commit.id)} · {commit.author.split(" <")[0]} · {formatDate(commit.time).slice(0, 10)}</p>
              <p className="text-xs leading-6 text-muted-foreground">{t("gitChanged", { count: findChanges(before, commit.files).length })}</p>
            </div>
            <button type="button" className={TOOL} aria-label={t("gitClose")} onClick={() => dispatch({ type: "select", id: null })}><X className="size-4" aria-hidden /></button>
          </div>
          <div tabIndex={0} role="group" aria-label={t("gitChanges")} className="mt-2 max-h-56 overflow-y-auto rounded-lg bg-slate-950 px-3 py-2 font-mono text-xs leading-[1.6] outline-none [font-variant-ligatures:none] focus-visible:ring-2 focus-visible:ring-indigo-500">
            <OutputLines lines={describeDiff(before, commit.files)} />
          </div>
        </div>
      )}

      {lesson.pulls && <GitPulls gitHub={git.github} onEvent={(event) => dispatch({ type: "gitHub", event })} />}

      {lesson.site && <GitSite git={git} theme={theme} onPublished={() => dispatch({ type: "published" })} />}

      {lesson.readme && <GitReadme text={git.files["README.md"] ?? ""} />}

      {lesson.preview && (
        <div className="border-t">
          <p className="flex flex-wrap items-center gap-2 bg-muted/60 px-4 py-2 text-xs font-semibold text-foreground">
            {t("gitPreview")}
            <span className={cn("rounded-full px-2 py-0.5", commit ? "bg-indigo-600 text-white" : "bg-foreground/10")}>{commit ? t("gitPreviewThen", { id: shortId(commit.id) }) : t("gitPreviewNow")}</span>
          </p>
          <iframe title={t("gitPreview")} sandbox="" srcDoc={page} className="block h-44 w-full border-0 bg-white dark:bg-[#121212]" />
        </div>
      )}

      <GitTerminal entries={session.entries} branch={readPrompt(git)} hasGitHub={lesson.gitHub} onRun={(input) => dispatch({ type: "command", input })} />
    </section>
  )
}
