import type { TConflictKind } from "./merge-files"

/**
 * The state of the Git simulator. Nothing here touches a real file or runs a
 * real command: every command is a function from one state to the next, so a
 * step can be undone and a lesson always starts the same way.
 */

export type TFiles = Readonly<Record<string, string>>

export interface ICommit {
  id: string
  parents: string[]
  files: TFiles
  /** The first line is the title. */
  message: string
  author: string
  time: number
}

export interface IRepository {
  /** The staging area: every file as it would be in the next commit. */
  index: TFiles
  commits: Readonly<Record<string, ICommit>>
  /** A branch without commits yet is not in here, as in Git. */
  branches: Readonly<Record<string, string>>
  /** The branch that is open. */
  head: string
  /** Names for repositories elsewhere, such as `origin`, with their addresses. */
  remotes: Readonly<Record<string, string>>
  /** Where the branches elsewhere were when Git last looked, such as `origin/main`. */
  tracking: Readonly<Record<string, string>>
  /** Which of those a branch belongs to, after `git push -u`. */
  upstreams: Readonly<Record<string, string>>
  /** A merge that stopped, until its conflicts are decided and it is committed. */
  merging: { commit: string; message: string; conflicts: Readonly<Record<string, TConflictKind>> } | null
}

export interface IPullRequest {
  number: number
  title: string
  branch: string
  /** Null while it is open. */
  mergeCommit: string | null
  comments: { author: string; text: string }[]
}

/** The repository on GitHub. It knows only what was pushed, or changed there. */
export interface IGitHub {
  url: string
  commits: Readonly<Record<string, ICommit>>
  branches: Readonly<Record<string, string>>
  /** GitHub Pages, once it is on: the commit that visitors see, or null while the first is being published. */
  pages: { commit: string | null } | null
  pulls: readonly IPullRequest[]
}

export const emptyRepository = (head: string): IRepository => ({ index: {}, commits: {}, branches: {}, head, remotes: {}, tracking: {}, upstreams: {}, merging: null })

export interface IGitState {
  /** The working folder. */
  files: TFiles
  repository: IRepository | null
  /** Null until it is created there. */
  github: IGitHub | null
  config: Readonly<Record<string, string>>
}

export type TChangeKind = "added" | "modified" | "deleted"

export interface IChange {
  path: string
  kind: TChangeKind
}

/** Git lists paths by their bytes, not by the reader's alphabet. */
export const byPath = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0)

export function findChanges(before: TFiles, after: TFiles): IChange[] {
  const paths = [...new Set([...Object.keys(before), ...Object.keys(after)])].sort(byPath)
  return paths.flatMap((path): IChange[] => {
    if (!(path in before)) return [{ path, kind: "added" }]
    if (!(path in after)) return [{ path, kind: "deleted" }]
    return before[path] === after[path] ? [] : [{ path, kind: "modified" }]
  })
}

export const withFile = (files: TFiles, path: string, text: string | undefined): TFiles => {
  if (text !== undefined) return { ...files, [path]: text }
  return Object.fromEntries(Object.entries(files).filter(([name]) => name !== path))
}

export const headCommit = ({ branches, commits, head }: IRepository): ICommit | null => commits[branches[head]] ?? null

/** The branches at a commit, here and elsewhere: the open one first. */
export function labelsOf({ branches, head, tracking }: IRepository, id: string): string[] {
  const at = (names: Readonly<Record<string, string>>) => Object.keys(names).filter((name) => names[name] === id).sort(byPath)
  // `origin/HEAD` stands for the main branch there. It is stored only to say that Git knows it.
  const elsewhere = at(tracking).filter((name) => name !== "origin/HEAD")
  if ("origin/HEAD" in tracking && elsewhere.includes("origin/main")) elsewhere.push("origin/HEAD")
  return [...at(branches).sort((a, b) => Number(b === head) - Number(a === head)), ...elsewhere]
}

/** From the newest commit back to the first. */
export function historyOf(repository: Pick<IRepository, "commits" | "branches" | "head">, from: ICommit | null = repository.commits[repository.branches[repository.head]] ?? null): ICommit[] {
  const seen = new Map<string, ICommit>()
  const queue = from ? [from] : []
  for (const commit of queue) {
    if (seen.has(commit.id)) continue
    seen.set(commit.id, commit)
    queue.push(...commit.parents.map((id) => repository.commits[id]))
  }
  return [...seen.values()].sort((a, b) => b.time - a.time)
}

/** Whether .gitignore hides a path. Knows names, `*` and folders, which is what beginners need. */
export function isIgnored(files: TFiles, path: string): boolean {
  const rules = (files[".gitignore"] ?? "").split("\n").map((line) => line.trim()).filter((line) => line && !line.startsWith("#"))
  return rules.some((rule) => {
    const isFolder = rule.endsWith("/")
    const source = rule.replace(/^\/|\/$/g, "").replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, "[^/]*")
    const start = rule.replace(/\/$/, "").includes("/") ? "^" : "(^|/)"
    return new RegExp(`${start}${source}${isFolder ? "/" : "(/|$)"}`).test(path)
  })
}

/** Whether one commit is, or comes after, another. */
export const contains = (commits: IRepository["commits"], newer: string, older: string): boolean =>
  newer === older || (newer in commits && historyOf({ commits, branches: {}, head: "" }, commits[newer]).some(({ id }) => id === older))

/** The commits of several branches together, newest first. */
export const allHistory = (commits: IRepository["commits"], tips: string[]): ICommit[] =>
  [...new Map(tips.flatMap((id) => historyOf({ commits, branches: {}, head: "" }, commits[id])).map((one) => [one.id, one])).values()].sort((a, b) => b.time - a.time)

export interface IStatus {
  staged: IChange[]
  unstaged: IChange[]
  untracked: string[]
  /** Files with a conflict that is not decided yet. They are in none of the other lists. */
  conflicts: Readonly<Record<string, TConflictKind>>
}

export function readStatus({ files, repository }: IGitState): IStatus {
  if (!repository) return { staged: [], unstaged: [], untracked: Object.keys(files).sort(byPath), conflicts: {} }
  const conflicts = repository.merging?.conflicts ?? {}
  const changes = findChanges(repository.index, files).filter(({ path }) => !(path in conflicts))
  return {
    conflicts,
    staged: findChanges(headCommit(repository)?.files ?? {}, repository.index).filter(({ path }) => !(path in conflicts)),
    unstaged: changes.filter((change) => change.kind !== "added"),
    untracked: changes.filter((change) => change.kind === "added" && !isIgnored(files, change.path)).map((change) => change.path),
  }
}

/** Forty characters that depend on the content, like a real commit id, but not the same ones. */
export function makeId(content: string): string {
  let id = ""
  for (let part = 0; part < 5; part++) {
    let hash = 0x811c9dc5 ^ (part * 0x9e3779b1)
    for (let at = 0; at < content.length; at++) hash = Math.imul(hash ^ content.charCodeAt(at), 0x01000193)
    hash = Math.imul(hash ^ (hash >>> 15), 0x85ebca6b)
    hash = Math.imul(hash ^ (hash >>> 13), 0xc2b2ae35)
    id += ((hash ^ (hash >>> 16)) >>> 0).toString(16).padStart(8, "0")
  }
  return id
}

export const shortId = (id: string) => id.slice(0, 7)

/* Each commit is a day after the last one anywhere, so a history tells a story
   and does not depend on when the lesson is opened. */
export const ONE_DAY = 24 * 60 * 60 * 1000
const BEFORE_FIRST = Date.UTC(2027, 0, 3, 8, 30)

export const lastTime = ({ repository, github }: IGitState): number =>
  Math.max(BEFORE_FIRST, ...[repository, github].flatMap((one) => Object.values(one?.commits ?? {}).map(({ time }) => time)))

export const makeCommit = (commit: Omit<ICommit, "id" | "time">, after: number): ICommit => {
  const time = after + ONE_DAY
  return { ...commit, time, id: makeId(JSON.stringify([commit, time])) }
}

/** Commits on the open branch. `after` is the lastTime; an amended commit takes the place of the one it replaces. */
export function addCommit(repository: IRepository, commit: Omit<ICommit, "id" | "time">, after: number): { repository: IRepository; commit: ICommit } {
  const made = makeCommit(commit, after)
  return {
    commit: made,
    repository: {
      ...repository,
      commits: { ...repository.commits, [made.id]: made },
      branches: { ...repository.branches, [repository.head]: made.id },
      merging: null,
    },
  }
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

/** The date as `git log` prints it, in Cambodia's time. */
export function formatDate(time: number): string {
  const date = new Date(time)
  const clock = [date.getUTCHours(), date.getUTCMinutes(), date.getUTCSeconds()].map((part) => String(part).padStart(2, "0")).join(":")
  return `${DAYS[date.getUTCDay()]} ${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()} ${clock} ${date.getUTCFullYear()} +0700`
}
