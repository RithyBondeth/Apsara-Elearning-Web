import { diffLines, toHunks } from "./line-diff"
import { findChanges, makeId, shortId, type ICommit, type IGitState, type IRepository, type TFiles } from "./git-state"

/** What the commands of the Git simulator share: their results, and texts that several of them print. */

export type TTone = "plain" | "add" | "remove" | "hunk" | "strong" | "id" | "error"
export type TNote = "editor" | "unknown" | "option" | "folder" | "conflict" | "help" | "clone" | "diverged" | "merging" | "graph"

export interface IOutputLine {
  text: string
  tone: TTone
}

export interface ICommandResult {
  state: IGitState
  output: IOutputLine[]
  isError: boolean
  note?: TNote
  /** `clear` empties the terminal. */
  clears?: boolean
}

export type TOutput = string | IOutputLine | (string | IOutputLine)[]

export const line = (text: string, tone: TTone = "plain"): IOutputLine => ({ text, tone })

const toOutput = (output: TOutput, tone: TTone = "plain"): IOutputLine[] =>
  (Array.isArray(output) ? output : [output]).flatMap((one) => (typeof one === "string" ? one.split("\n").map((text) => line(text, tone)) : [one]))

export const done = (state: IGitState, output: TOutput = [], note?: TNote): ICommandResult => ({ state, output: toOutput(output), isError: false, note })
export const fail = (state: IGitState, output: TOutput, note?: TNote): ICommandResult => ({ state, output: toOutput(output, "error"), isError: true, note })

/** The paths that `git add images` or `git add .` means, among those given. */
export const matchPaths = (paths: string[], wanted: string): string[] => {
  const name = wanted.replace(/^\.\//, "").replace(/\/$/, "")
  if (name === "." || name === "") return paths
  if (name.includes("*")) {
    const pattern = new RegExp(`^${name.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*")}$`)
    return paths.filter((path) => pattern.test(path))
  }
  return paths.filter((path) => path === name || path.startsWith(`${name}/`))
}

export function describeDiff(before: TFiles, after: TFiles, paths?: string[]): IOutputLine[] {
  return findChanges(before, after).filter(({ path }) => !paths || paths.includes(path)).flatMap(({ path, kind }) => {
    const id = (files: TFiles) => (path in files ? shortId(makeId(files[path])) : "0000000")
    const hunks = toHunks(diffLines(before[path] ?? "", after[path] ?? ""))
    return [
      line(`diff --git a/${path} b/${path}`, "strong"),
      ...(kind === "added" ? [line("new file mode 100644", "strong")] : []),
      ...(kind === "deleted" ? [line("deleted file mode 100644", "strong")] : []),
      line(`index ${id(before)}..${id(after)}${kind === "modified" ? " 100644" : ""}`, "strong"),
      ...(hunks.length > 0 ? [line(`--- ${kind === "added" ? "/dev/null" : `a/${path}`}`, "strong"), line(`+++ ${kind === "deleted" ? "/dev/null" : `b/${path}`}`, "strong")] : []),
      ...hunks.flatMap(({ header, lines }) => [
        line(header, "hunk"),
        ...lines.map(({ kind: change, text }) => (change === "same" ? line(` ${text}`) : change === "add" ? line(`+${text}`, "add") : line(`-${text}`, "remove"))),
      ]),
    ]
  })
}

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? "" : "s"}`

export function describeTotals(before: TFiles, after: TFiles): string[] {
  const changes = findChanges(before, after)
  const lines = changes.flatMap(({ path }) => diffLines(before[path] ?? "", after[path] ?? ""))
  const added = lines.filter(({ kind }) => kind === "add").length
  const removed = lines.filter(({ kind }) => kind === "remove").length
  const parts = [`${plural(changes.length, "file")} changed`]
  if (added > 0 || removed === 0) parts.push(`${plural(added, "insertion")}(+)`)
  if (removed > 0 || added === 0) parts.push(`${plural(removed, "deletion")}(-)`)
  return [
    ` ${parts.join(", ")}`,
    ...changes.flatMap(({ kind, path }) => (kind === "added" ? [` create mode 100644 ${path}`] : kind === "deleted" ? [` delete mode 100644 ${path}`] : [])),
  ]
}

/** The bars of `git pull`: how many lines changed in each file. */
export function describeStat(before: TFiles, after: TFiles): IOutputLine[] {
  const rows = findChanges(before, after).map(({ path }) => {
    const lines = diffLines(before[path] ?? "", after[path] ?? "")
    const count = (kind: "add" | "remove") => lines.filter((one) => one.kind === kind).length
    return { path, added: count("add"), removed: count("remove") }
  })
  const width = Math.max(...rows.map(({ path }) => path.length))
  const digits = Math.max(...rows.map(({ added, removed }) => String(added + removed).length))
  return [
    ...rows.map(({ path, added, removed }) => line(` ${path.padEnd(width)} | ${String(added + removed).padStart(digits)} ${"+".repeat(added)}${"-".repeat(removed)}`.trimEnd())),
    ...describeTotals(before, after).map((text) => line(text)),
  ]
}

export const titleOf = (commit: ICommit) => commit.message.split("\n")[0]

export const badRevision = (name: string) =>
  `fatal: ambiguous argument '${name}': unknown revision or path not in the working tree.\nUse '--' to separate paths from revisions, like this:\n'git <command> [<revision>...] -- [<file>...]'`

export type TGitCommand = (state: IGitState, repository: IRepository, words: string[]) => ICommandResult

export const update = (state: IGitState, repository: Partial<IRepository>, files = state.files): IGitState => ({
  ...state, files, repository: { ...state.repository!, ...repository },
})

