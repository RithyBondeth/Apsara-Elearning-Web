import { useTranslations } from "next-intl"
import { GitMerge, GitPullRequest, MessageSquare, TriangleAlert } from "lucide-react"
import { cn } from "@/lib/utils"
import { describeDiff } from "./git-output"
import { previewPull, type TPullEvent } from "./git-remote"
import type { IGitHub, IPullRequest } from "./git-state"
import { OutputLines } from "./git-terminal"

const BUTTON = "inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 py-1.5 text-left text-xs font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-offset-2"

interface IGitPullsProps {
  gitHub: IGitHub | null
  onEvent: (event: TPullEvent) => void
}

function PullRequest({ pull, gitHub, onEvent }: { pull: IPullRequest; gitHub: IGitHub } & Pick<IGitPullsProps, "onEvent">) {
  const t = useTranslations("learn")
  const merge = pull.mergeCommit ? gitHub.commits[pull.mergeCommit] : null
  const change = merge ? { before: gitHub.commits[merge.parents[0]].files, after: merge.files } : previewPull(gitHub, pull.branch)
  const Icon = merge ? GitMerge : GitPullRequest
  return (
    <li className="rounded-xl border bg-card p-3 shadow-sm">
      <p className="text-sm leading-7 font-semibold [overflow-wrap:anywhere] text-foreground">{pull.title} <span className="font-normal text-muted-foreground">#{pull.number}</span></p>
      <p className="flex flex-wrap items-center gap-2 text-xs leading-6 text-muted-foreground">
        <span className={cn("inline-flex items-center gap-1 rounded-full px-2 font-semibold text-white", merge ? "bg-purple-700" : "bg-emerald-700")}>
          <Icon className="size-3.5" aria-hidden />
          {t(merge ? "gitPullMerged" : "gitPullOpen")}
        </span>
        <span className="font-mono text-[11px]">{pull.branch} → main</span>
      </p>
      {change ? (
        <div tabIndex={0} role="group" aria-label={t("gitPullFiles")} className="mt-2 max-h-52 overflow-y-auto rounded-lg bg-slate-950 px-3 py-2 font-mono text-xs leading-[1.6] outline-none [font-variant-ligatures:none] focus-visible:ring-2 focus-visible:ring-emerald-500">
          <OutputLines lines={describeDiff(change.before, change.after)} />
        </div>
      ) : (
        <p className="mt-2 flex items-start gap-2 rounded-lg bg-rose-50 px-3 py-2 text-xs leading-6 text-rose-800 dark:bg-rose-500/10 dark:text-rose-200">
          <TriangleAlert className="mt-1 size-4 shrink-0" aria-hidden />
          {t("gitPullConflict")}
        </p>
      )}
      {pull.comments.length > 0 && (
        <ul className="mt-2 space-y-2">
          {pull.comments.map(({ author, text }, at) => (
            <li key={at} className="flex items-start gap-2 rounded-lg bg-muted/60 px-3 py-2 text-sm leading-7 text-foreground">
              <MessageSquare className="mt-1.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
              <span className="min-w-0"><strong className="font-semibold">{author}</strong>: {text}</span>
            </li>
          ))}
        </ul>
      )}
      {!merge && change && (
        <button type="button" onClick={() => onEvent("merge")} className={cn(BUTTON, "mt-3 bg-emerald-700 hover:bg-emerald-800 focus-visible:ring-emerald-500")}>
          <GitMerge className="size-4 shrink-0" aria-hidden />
          {t("gitPullMerge")}
        </button>
      )}
    </li>
  )
}

/** The Pull requests page on GitHub: what a branch would change in main, talked about before it is joined. */
export function GitPulls({ gitHub, onEvent }: IGitPullsProps) {
  const t = useTranslations("learn")
  const pulls = gitHub?.pulls ?? []
  const main = gitHub?.branches.main
  // A branch can be proposed when it has something that main has not.
  const ready = Object.entries(gitHub?.branches ?? {}).filter(([name, id]) => {
    if (name === "main" || !main || pulls.some((pull) => pull.branch === name && !pull.mergeCommit)) return false
    const change = previewPull(gitHub!, name)
    return id !== main && (change === null || describeDiff(change.before, change.after).length > 0)
  })
  return (
    <div className="border-t" role="group" aria-label={t("gitPulls")}>
      <p className="flex flex-wrap items-center gap-2 bg-muted/60 px-4 py-2 text-xs font-semibold text-foreground">
        <GitPullRequest className="size-4" aria-hidden />
        {t("gitPulls")}
        <span className="font-mono text-[11px] font-normal text-muted-foreground">GitHub</span>
      </p>
      <div className="space-y-3 p-3 sm:p-4">
        {ready.map(([name, id]) => (
          <button key={name} type="button" onClick={() => onEvent({ open: name, title: gitHub!.commits[id].message.split("\n")[0] })} className={cn(BUTTON, "bg-emerald-700 hover:bg-emerald-800 focus-visible:ring-emerald-500")}>
            <GitPullRequest className="size-4 shrink-0" aria-hidden />
            {t("gitPullCreate", { branch: name })}
          </button>
        ))}
        {pulls.length > 0 && (
          <ul className="space-y-3">
            {pulls.toReversed().map((pull) => <PullRequest key={pull.number} pull={pull} gitHub={gitHub!} onEvent={onEvent} />)}
          </ul>
        )}
        {pulls.length === 0 && ready.length === 0 && <p className="text-xs leading-6 text-muted-foreground">{t("gitPullsEmpty")}</p>}
      </div>
    </div>
  )
}
