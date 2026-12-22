import { describeStat, done, fail, line, update, type ICommandResult, type IOutputLine, type TGitCommand } from "./git-output"
import {
  addCommit, contains, findChanges, headCommit, historyOf, lastTime, readStatus, shortId, withFile,
  type ICommit, type IGitState, type IRepository,
} from "./git-state"
import { mergeFiles } from "./merge-files"
import { describeUpstream } from "./git-remote"

/** Branches: making them, moving between them, and joining them again. */

const usesOnly = (words: string[], known: string[]) => words.filter((word) => word.startsWith("-")).every((word) => known.includes(word))

type TFindCommit = (repository: IRepository, name: string) => ICommit | null

export const branchCommand = (findCommit: TFindCommit): TGitCommand => (state, repository, words) => {
  const { branches, head, tracking, upstreams } = repository
  const names = words.filter((word) => !word.startsWith("-"))
  const option = words.find((word) => word.startsWith("-"))
  if (names.length === 0 && (!option || option === "-a" || option === "--all")) {
    const elsewhere = option ? Object.keys(tracking).filter((name) => name !== "origin/HEAD").sort() : []
    return done(state, [
      ...Object.keys(branches).sort().map((name) => line(`${name === head ? "*" : " "} ${name}`, name === head ? "add" : "plain")),
      ...elsewhere.map((name) => line(`  remotes/${name}`, "remove")),
    ])
  }
  const keep = <T,>(all: Readonly<Record<string, T>>, name: string) => Object.fromEntries(Object.entries(all).filter(([one]) => one !== name))
  if ((option === "-M" || option === "-m") && names.length === 1) {
    const rename = (all: Readonly<Record<string, string>>) => Object.fromEntries(Object.entries(all).map(([name, value]) => [name === head ? names[0] : name, value]))
    return done(update(state, { head: names[0], branches: rename(branches), upstreams: rename(upstreams) }))
  }
  if ((option === "-d" || option === "-D" || option === "--delete") && names.length === 1) {
    const [name] = names
    if (!(name in branches)) return fail(state, `error: branch '${name}' not found`)
    if (name === head) return fail(state, `error: cannot delete branch '${name}' used by worktree at '/home/student/my-website'`)
    const into = tracking[upstreams[name]] ?? branches[head]
    if (option !== "-D" && !contains(repository.commits, into, branches[name])) {
      return fail(state, `error: the branch '${name}' is not fully merged\nhint: If you are sure you want to delete it, run 'git branch -D ${name}'\nhint: Disable this message with "git config set advice.forceDeleteBranch false"`)
    }
    const isOnlyThere = option !== "-D" && !contains(repository.commits, branches[head], branches[name])
    const warning = isOnlyThere ? `warning: deleting branch '${name}' that has been merged to\n         'refs/remotes/${upstreams[name]}', but not yet merged to HEAD\n` : ""
    return done(update(state, { branches: keep(branches, name), upstreams: keep(upstreams, name) }), `${warning}Deleted branch ${name} (was ${shortId(branches[name])}).`)
  }
  if (option || names.length > 2) return fail(state, [], "option")
  const [name, from = "HEAD"] = names
  if (name in branches) return fail(state, `fatal: a branch named '${name}' already exists`)
  const start = findCommit(repository, from)
  if (!start) return fail(state, `fatal: not a valid object name: '${from === "HEAD" ? head : from}'`)
  return done(update(state, { branches: { ...branches, [name]: start.id } }))
}

/** Puts another commit's files in the folder, but never over work that is not committed. */
function openFiles(state: IGitState, repository: IRepository, target: ICommit | null): { files: IGitState["files"]; kept: string[] } | { blocked: string[]; untracked: boolean } {
  const before = headCommit(repository)?.files ?? {}
  const changed = findChanges(before, target?.files ?? {}).map(({ path }) => path)
  const { staged, unstaged, untracked } = readStatus(state)
  const local = [...new Set([...staged, ...unstaged].map(({ path }) => path))].sort()
  const blocked = local.filter((path) => changed.includes(path))
  if (blocked.length > 0) return { blocked, untracked: false }
  const strange = untracked.filter((path) => changed.includes(path))
  if (strange.length > 0) return { blocked: strange, untracked: true }
  return { files: changed.reduce((all, path) => withFile(all, path, target?.files[path]), state.files), kept: local }
}

function switchTo(state: IGitState, repository: IRepository, name: string, start: ICommit | null, isNew: boolean, extra: string[] = []): ICommandResult {
  if (repository.merging) return fail(state, 'fatal: cannot switch branch while merging\nConsider "git merge --quit" or "git worktree add".')
  const opened = openFiles(state, repository, start)
  if ("blocked" in opened) {
    const what = opened.untracked ? "The following untracked working tree files" : "Your local changes to the following files"
    const advice = opened.untracked ? "Please move or remove them before you switch branches." : "Please commit your changes or stash them before you switch branches."
    return fail(state, [`error: ${what} would be overwritten by checkout:`, ...opened.blocked.map((path) => `\t${path}`), advice, "Aborting"])
  }
  // Files that were not committed come along; their staged versions too.
  const index = findChanges(headCommit(repository)?.files ?? {}, start?.files ?? {}).reduce((all, { path }) => withFile(all, path, start?.files[path]), repository.index)
  const branches = start ? { ...repository.branches, [name]: start.id } : repository.branches
  const next = update(state, { head: name, index, branches }, opened.files)
  const status = readStatus(next)
  const letters = [...new Set([...status.staged, ...status.unstaged].map(({ path, kind }) => `${kind === "modified" ? "M" : kind === "added" ? "A" : "D"}\t${path}`))]
  return done(next, [
    ...(isNew && extra.length === 0 ? [] : letters),
    ...extra,
    `Switched to ${isNew ? "a new " : ""}branch '${name}'`,
    ...(isNew ? [] : describeUpstream(next.repository!).slice(0, -1)),
  ])
}

/** Both `git switch` and the older `git checkout`. */
export const switchCommand = (findCommit: TFindCommit, createOption: "-c" | "-b"): TGitCommand => (state, repository, words) => {
  if (!usesOnly(words, [createOption, "--create"])) return fail(state, [], "option")
  const isNew = words.includes(createOption) || words.includes("--create")
  const [name, from] = words.filter((word) => !word.startsWith("-"))
  if (!name) return fail(state, isNew ? `error: switch \`${createOption[1]}' requires a value` : "fatal: missing branch or commit argument")
  if (isNew) {
    if (name in repository.branches) return fail(state, `fatal: a branch named '${name}' already exists`)
    const start = from ? findCommit(repository, from) : headCommit(repository)
    if (from && !start) return fail(state, `fatal: invalid reference: ${from}`)
    return switchTo(state, repository, name, start, true)
  }
  if (name === repository.head) return done(state, [`Already on '${name}'`, ...describeUpstream(repository).slice(0, -1)])
  if (name in repository.branches) return switchTo(state, repository, name, repository.commits[repository.branches[name]], false)
  const upstream = `origin/${name}`
  if (upstream in repository.tracking) {
    const linked = { ...repository, upstreams: { ...repository.upstreams, [name]: upstream } }
    return switchTo({ ...state, repository: linked }, linked, name, repository.commits[repository.tracking[upstream]], true, [`branch '${name}' set up to track '${upstream}'.`])
  }
  return createOption === "-c" ? fail(state, `fatal: invalid reference: ${name}`) : fail(state, `error: pathspec '${name}' did not match any file(s) known to git`)
}

/** The newest commit that both have. */
export function findMergeBase(commits: IRepository["commits"], a: string, b: string): ICommit | null {
  const others = new Set(historyOf({ commits, branches: {}, head: "" }, commits[b]).map(({ id }) => id))
  return historyOf({ commits, branches: {}, head: "" }, commits[a]).find(({ id }) => others.has(id)) ?? null
}

/** Joins a commit into the open branch. Also the second half of `git pull`. */
export function mergeInto(state: IGitState, repository: IRepository, target: ICommit, message: string, label: string, isNoFastForward = false): ICommandResult {
  const head = headCommit(repository)!
  if (contains(repository.commits, head.id, target.id)) return done(state, "Already up to date.")
  const isForward = contains(repository.commits, target.id, head.id)
  const base = findMergeBase(repository.commits, head.id, target.id)?.files ?? {}
  const merged = isForward ? { files: target.files, conflicts: {}, joined: [] } : mergeFiles(base, head.files, target.files, { ours: "HEAD", theirs: label })
  const updating = isForward && !isNoFastForward ? [`Updating ${shortId(head.id)}..${shortId(target.id)}`] : []

  const { staged, unstaged, untracked } = readStatus(state)
  const changed = findChanges(head.files, merged.files).map(({ path }) => path)
  const blocks = (paths: string[], what: string, advice: string) =>
    fail(state, [...updating, `error: ${what} would be overwritten by merge:`, ...paths.map((path) => `\t${path}`), advice, "Aborting", ...(isForward ? [] : ["Merge with strategy ort failed."])])
  const local = [...new Set([...staged, ...unstaged].map(({ path }) => path))].filter((path) => changed.includes(path)).sort()
  if (local.length > 0) return blocks(local, "Your local changes to the following files", "Please commit your changes or stash them before you merge.")
  const strange = untracked.filter((path) => changed.includes(path)).sort()
  if (strange.length > 0) return blocks(strange, "The following untracked working tree files", "Please move or remove them before you merge.")

  const files = changed.reduce((all, path) => withFile(all, path, merged.files[path]), state.files)
  if (isForward && !isNoFastForward) {
    return done(update(state, { index: target.files, branches: { ...repository.branches, [repository.head]: target.id } }, files), [
      line(updating[0]), line("Fast-forward"), ...describeStat(head.files, target.files),
    ])
  }
  const joining = merged.joined.map((path) => line(`Auto-merging ${path}`))
  if (Object.keys(merged.conflicts).length > 0) {
    const describe = ([path, kind]: [string, string]): IOutputLine => {
      if (kind === "both modified" || kind === "both added") return line(`CONFLICT (${kind === "both added" ? "add/add" : "content"}): Merge conflict in ${path}`, "remove")
      const [gone, kept] = kind === "deleted by them" ? [label, "HEAD"] : ["HEAD", label]
      return line(`CONFLICT (modify/delete): ${path} deleted in ${gone} and modified in ${kept}.  Version ${kept} of ${path} left in tree.`, "remove")
    }
    // Until it is decided, a conflicted file keeps our version in the staging area.
    const index = Object.keys(merged.conflicts).reduce((all, path) => withFile(all, path, head.files[path]), merged.files)
    const output = [...new Set([...merged.joined, ...Object.keys(merged.conflicts)])].sort().flatMap((path) => [
      ...(merged.joined.includes(path) ? [line(`Auto-merging ${path}`)] : []),
      ...(path in merged.conflicts ? [describe([path, merged.conflicts[path]])] : []),
    ])
    return {
      ...done(update(state, { index, merging: { commit: target.id, message, conflicts: merged.conflicts } }, files), [...output, line("Automatic merge failed; fix conflicts and then commit the result.")], "merging"),
      isError: true,
    }
  }
  const made = addCommit({ ...repository, index: merged.files }, { files: merged.files, message, author: `${state.config["user.name"]} <${state.config["user.email"]}>`, parents: [head.id, target.id] }, lastTime(state))
  return done({ ...state, files, repository: made.repository }, [...joining, line("Merge made by the 'ort' strategy."), ...describeStat(head.files, merged.files)])
}

export const mergeCommand = (findCommit: TFindCommit): TGitCommand => (state, repository, words) => {
  const { merging, head } = repository
  if (words.includes("--abort")) {
    if (!merging) return fail(state, "fatal: There is no merge to abort (MERGE_HEAD missing).")
    const before = headCommit(repository)!.files
    const theirs = repository.commits[merging.commit].files
    const files = findChanges(before, { ...theirs, ...repository.index }).reduce((all, { path }) => withFile(all, path, before[path]), state.files)
    return done(update(state, { index: before, merging: null }, Object.keys(merging.conflicts).reduce((all, path) => withFile(all, path, before[path]), files)))
  }
  if (merging) return fail(state, "error: Merging is not possible because you have unmerged files.\nhint: Fix them up in the work tree, and then use 'git add/rm <file>'\nhint: as appropriate to mark resolution and make a commit.\nfatal: Exiting because of an unresolved conflict.")
  if (!usesOnly(words, ["--no-edit", "--no-ff", "-m"])) return fail(state, [], "option")
  const at = words.indexOf("-m")
  const names = words.filter((word, index) => !word.startsWith("-") && (at < 0 || index !== at + 1))
  const [name] = names
  if (!name) return fail(state, "fatal: No remote for the current branch.")
  const target = findCommit(repository, name)
  if (!target) return fail(state, `merge: ${name} - not something we can merge`)
  if (!headCommit(repository)) return fail(state, [], "option")
  const kind = name in repository.branches ? "branch" : name in repository.tracking ? "remote-tracking branch" : "commit"
  const message = at >= 0 ? words[at + 1] : `Merge ${kind} '${name}'${head === "main" ? "" : ` into ${head}`}`
  const result = mergeInto(state, repository, target, message, name, words.includes("--no-ff"))
  const madeCommit = result.output.some(({ text }) => text.startsWith("Merge made"))
  return madeCommit && at < 0 && !words.includes("--no-edit") ? { ...result, note: "editor" } : result
}
