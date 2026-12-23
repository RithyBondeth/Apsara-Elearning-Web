import { useMemo } from "react"
import { useTranslations } from "next-intl"
import { Cloud, FileText, FolderOpen, GitCommitHorizontal, Globe, PackageOpen, Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import { GitHistory } from "./git-history"
import { allHistory, byPath, isIgnored, labelsOf, makeId, readStatus, shortId, type IGitHub, type IGitState, type TChangeKind } from "./git-state"

/** The places a file can be: the folder, the staging area, the history and, in some lessons, GitHub. */

type TBadge = TChangeKind | "saved" | "ignored" | "conflict"

const BADGES: Record<TBadge, { label: string; className: string }> = {
  added: { label: "gitNew", className: "bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-200" },
  modified: { label: "gitModified", className: "bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200" },
  deleted: { label: "gitDeleted", className: "bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200" },
  saved: { label: "gitSaved", className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200" },
  conflict: { label: "gitConflict", className: "bg-rose-600 text-white" },
  ignored: { label: "gitIgnored", className: "bg-muted text-muted-foreground" },
}

export function ChangeBadge({ kind }: { kind: TBadge }) {
  const t = useTranslations("learn")
  return <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[11px] leading-5 font-semibold", BADGES[kind].className)}>{t(BADGES[kind].label)}</span>
}

interface ILaneProps {
  icon: typeof FolderOpen
  title: string
  hint: string
  isOff?: boolean
  /** Set when cards can fly out of the lane itself. */
  card?: string
  className: string
  children: React.ReactNode
}

function Lane({ icon: Icon, title, hint, isOff, card, className, children }: ILaneProps) {
  return (
    <div
      role="group"
      aria-label={`${title} (${hint})`}
      data-card={card}
      className={cn("flex min-w-0 flex-col rounded-xl border-2 p-3 transition-opacity", isOff ? "border-dashed opacity-60" : className)}
    >
      <div className="mb-2 flex flex-wrap items-baseline gap-x-2">
        <Icon className="size-4 shrink-0 self-center" aria-hidden />
        <span className="text-sm font-semibold text-foreground">{title}</span>
        <span className="font-mono text-[11px] text-muted-foreground">{hint}</span>
      </div>
      {children}
    </div>
  )
}

const Empty = ({ children }: { children: React.ReactNode }) => <p className="text-xs leading-6 text-muted-foreground">{children}</p>

/* The badge goes under a long name instead of cutting it off. */
const CARD = "flex w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border bg-card px-2.5 py-2 text-left text-foreground shadow-sm"

interface IGitStageProps {
  git: IGitState
  selected: string | null
  openFile: string | null
  onOpenFile: (path: string) => void
  onSelect: (id: string) => void
  showsGitHub: boolean
  showsSite: boolean
  onGitHub: (event: "create" | "publish") => void
}

const BranchName = ({ children, isElsewhere }: { children: React.ReactNode; isElsewhere?: boolean }) => (
  <span className={cn("rounded px-1.5 font-mono text-[10px] leading-5 font-semibold [overflow-wrap:anywhere] text-white", isElsewhere ? "bg-emerald-700" : "bg-indigo-600")}>{children}</span>
)

const GITHUB_BUTTON = "mt-2 inline-flex min-h-9 items-center gap-1.5 self-start rounded-lg bg-emerald-700 px-3 py-1.5 text-left text-xs font-semibold text-white outline-none hover:bg-emerald-800 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"

/** What is on GitHub. Commits fly here with `git push`, and from here with `git pull`. */
function GitHubLane({ gitHub, showsSite, onGitHub }: { gitHub: IGitHub | null } & Pick<IGitStageProps, "showsSite" | "onGitHub">) {
  const t = useTranslations("learn")
  const branches = gitHub?.branches ?? {}
  const history = gitHub ? allHistory(gitHub.commits, Object.values(branches)) : []
  const hasBranches = Object.keys(branches).length > 1
  return (
    <Lane icon={Cloud} title="GitHub" hint={gitHub ? "your-name/my-website" : "github.com"} card="github" isOff={!gitHub} className="border-emerald-300 bg-emerald-50/60 dark:border-emerald-500/40 dark:bg-emerald-500/10">
      {!gitHub && (
        <>
          <Empty>{t("gitHubNone")}</Empty>
          <button type="button" onClick={() => onGitHub("create")} className={GITHUB_BUTTON}>
            <Plus className="size-4" aria-hidden />
            {t("gitHubCreate")}
          </button>
        </>
      )}
      {gitHub && history.length === 0 && <Empty>{t("gitHubEmpty")}</Empty>}
      {history.length > 0 && (
        <GitHistory commits={history} mainTip={branches.main}>
          {(commit) => (
            <div data-card={`github:${commit.id}`} data-from={`commit:${commit.id}`} className={cn(CARD, "block")}>
              <span className="block text-[13px] leading-6 break-words">{commit.message.split("\n")[0]}</span>
              <span className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[11px] text-muted-foreground">{shortId(commit.id)} · {commit.author.split(" <")[0]}</span>
                {hasBranches && Object.keys(branches).filter((name) => branches[name] === commit.id).map((name) => <BranchName key={name} isElsewhere>{name}</BranchName>)}
              </span>
            </div>
          )}
        </GitHistory>
      )}
      {showsSite && history.length > 0 && !gitHub?.pages && (
        <button type="button" onClick={() => onGitHub("publish")} className={GITHUB_BUTTON}>
          <Globe className="size-4 shrink-0" aria-hidden />
          {t("gitHubPublish")}
        </button>
      )}
    </Lane>
  )
}

export function GitStage({ git, selected, openFile, onOpenFile, onSelect, showsGitHub, showsSite, onGitHub }: IGitStageProps) {
  const t = useTranslations("learn")
  const { repository, files } = git
  const { staged, unstaged, untracked, conflicts } = useMemo(() => readStatus(git), [git])
  const history = useMemo(() => (repository ? allHistory(repository.commits, Object.values({ ...repository.branches, ...repository.tracking })) : []), [repository])
  const names = [...new Set([...Object.keys(files), ...unstaged.map(({ path }) => path)])].sort(byPath)

  const badgeOf = (path: string): TBadge | null => {
    if (!repository) return null
    if (path in conflicts) return "conflict"
    const change = unstaged.find((one) => one.path === path)
    if (change) return change.kind
    if (untracked.includes(path)) return "added"
    if (!(path in repository.index)) return isIgnored(files, path) ? "ignored" : null
    return staged.some((one) => one.path === path) ? null : "saved"
  }

  return (
    <div className={cn("grid gap-3 p-3 sm:p-4", showsGitHub ? "sm:grid-cols-2" : "sm:grid-cols-3")}>
      <Lane icon={FolderOpen} title={t("gitWorking")} hint="working folder" className="border-sky-300 bg-sky-50/60 dark:border-sky-500/40 dark:bg-sky-500/10">
        <ul className="space-y-2">
          {names.length === 0 && <li><Empty>{t("gitEmpty")}</Empty></li>}
          {names.map((path) => {
            const badge = badgeOf(path)
            const isDeleted = !(path in files)
            return (
              <li key={path}>
                <button
                  type="button"
                  data-card={`folder:${path}`}
                  data-version={isDeleted ? "" : makeId(files[path])}
                  disabled={isDeleted}
                  aria-expanded={openFile === path}
                  onClick={() => onOpenFile(path)}
                  className={cn(CARD, "outline-none enabled:hover:border-sky-400 focus-visible:ring-2 focus-visible:ring-sky-500", openFile === path && "border-sky-500", isDeleted && "line-through opacity-70")}
                >
                  <FileText className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                  <span className="min-w-0 flex-1 basis-28 font-mono text-xs leading-5 [overflow-wrap:anywhere]">{path}</span>
                  {badge && <ChangeBadge kind={badge} />}
                </button>
              </li>
            )
          })}
        </ul>
      </Lane>

      <Lane icon={PackageOpen} title={t("gitStaging")} hint="staging area" card="staging" isOff={!repository} className="border-amber-300 bg-amber-50/60 dark:border-amber-500/40 dark:bg-amber-500/10">
        {repository && staged.length > 0 ? (
          <ul className="space-y-2">
            {staged.map(({ path, kind }) => (
              <li key={path} data-card={`staged:${path}`} data-from={`folder:${path}`} data-version={makeId(repository.index[path] ?? "")} className={CARD}>
                <FileText className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                <span className={cn("min-w-0 flex-1 basis-28 font-mono text-xs leading-5 [overflow-wrap:anywhere]", kind === "deleted" && "line-through")}>{path}</span>
                <ChangeBadge kind={kind} />
              </li>
            ))}
          </ul>
        ) : (
          <Empty>{t(repository ? "gitStagingEmpty" : "gitNoRepository")}</Empty>
        )}
      </Lane>

      <Lane icon={GitCommitHorizontal} title={t("gitHistory")} hint="commits" isOff={!repository} className="border-indigo-300 bg-indigo-50/60 dark:border-indigo-500/40 dark:bg-indigo-500/10">
        {repository && history.length > 0 ? (
          <GitHistory commits={history} mainTip={repository.branches.main} selected={selected}>
            {(commit) => (
              <button
                type="button"
                data-card={`commit:${commit.id}`}
                // A pulled commit was on GitHub first. A new one comes out of the staging area.
                data-from={git.github && commit.id in git.github.commits ? `github:${commit.id}` : "staging"}
                aria-pressed={selected === commit.id}
                onClick={() => onSelect(commit.id)}
                className={cn(CARD, "block outline-none hover:border-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-500", selected === commit.id && "border-indigo-500")}
              >
                <span className="block text-[13px] leading-6 break-words">{commit.message.split("\n")[0]}</span>
                <span className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-[11px] text-muted-foreground">{shortId(commit.id)}</span>
                  {labelsOf(repository, commit.id).filter((name) => name !== "origin/HEAD").map((name) => (
                    <BranchName key={name} isElsewhere={name in repository.tracking}>{name === repository.head ? `HEAD → ${name}` : name}</BranchName>
                  ))}
                </span>
              </button>
            )}
          </GitHistory>
        ) : (
          <Empty>{t(repository ? "gitHistoryEmpty" : "gitNoRepository")}</Empty>
        )}
      </Lane>

      {showsGitHub && <GitHubLane gitHub={git.github} showsSite={showsSite} onGitHub={onGitHub} />}
    </div>
  )
}
