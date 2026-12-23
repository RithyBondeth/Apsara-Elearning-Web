import {
  badRevision, describeDiff, describeTotals, done, fail, line, matchPaths, titleOf, update,
  type ICommandResult, type IOutputLine, type TGitCommand,
} from "./git-output"
import { branchCommand, mergeCommand, switchCommand } from "./git-branch"
import { addRemote, cloneRepository, describeUpstream, fetchCommits, pullCommits, pushCommits } from "./git-remote"
import {
  addCommit, allHistory, byPath, emptyRepository, findChanges, formatDate, headCommit, isIgnored, labelsOf, lastTime, ONE_DAY, readStatus, shortId, withFile,
  type ICommit, type IChange, type IGitState, type IRepository, type TFiles,
} from "./git-state"

/**
 * The commands of the Git simulator. Messages are those of real Git (compared
 * with version 2.54), so that students recognise them on their own computer.
 * Only a `note` is ours: it says what this simulator does differently, and the
 * screen translates it.
 */

/** Splits a line into words as a shell does, keeping quoted text together. Null when a quote is not closed. */
export function splitWords(input: string): string[] | null {
  const words: string[] = []
  const pattern = /\s*(?:((?:[^\s"']|"(?:\\.|[^"\\])*"|'[^']*')+)|(\S))/gy
  while (pattern.lastIndex < input.trimEnd().length) {
    const match = pattern.exec(input)
    if (!match || match[1] === undefined) return null
    words.push(match[1].replace(/"((?:\\.|[^"\\])*)"|'([^']*)'/g, (_, double?: string, single?: string) => double?.replace(/\\(["\\$`])/g, "$1") ?? single ?? ""))
  }
  return words
}

const LABELS: Record<IChange["kind"], string> = { added: "new file:   ", modified: "modified:   ", deleted: "deleted:    " }

/** A folder with nothing tracked in it is listed once, as `images/`. */
function foldUntracked(untracked: string[], index: TFiles): string[] {
  const tracked = Object.keys(index)
  return [...new Set(untracked.map((path) => {
    const parts = path.split("/")
    for (let depth = 1; depth < parts.length; depth++) {
      const folder = `${parts.slice(0, depth).join("/")}/`
      if (!tracked.some((one) => one.startsWith(folder))) return folder
    }
    return path
  }))]
}

function describeStatus(state: IGitState, repository: IRepository): IOutputLine[] {
  const { staged, unstaged, untracked, conflicts } = readStatus(state)
  const isNew = headCommit(repository) === null
  const lines = [line(`On branch ${repository.head}`)]
  if (isNew) lines.push(line(""), line("No commits yet"), line(""))
  lines.push(...describeUpstream(repository))
  const undecided = Object.entries(conflicts)
  if (undecided.length > 0) lines.push(line("You have unmerged paths."), line('  (fix conflicts and run "git commit")'), line('  (use "git merge --abort" to abort the merge)'), line(""))
  else if (repository.merging) lines.push(line("All conflicts fixed but you are still merging."), line('  (use "git commit" to conclude merge)'), line(""))
  const block = (title: string, hints: string[], items: IOutputLine[]) =>
    lines.push(line(title), ...hints.map((hint) => line(`  (use ${hint})`)), ...items, line(""))
  if (staged.length > 0) {
    block("Changes to be committed:", repository.merging ? [] : [isNew ? '"git rm --cached <file>..." to unstage' : '"git restore --staged <file>..." to unstage'],
      staged.map(({ kind, path }) => line(`\t${LABELS[kind]}${path}`, "add")))
  }
  if (undecided.length > 0) {
    block("Unmerged paths:", [undecided.some(([, kind]) => kind.startsWith("deleted")) ? '"git add/rm <file>..." as appropriate to mark resolution' : '"git add <file>..." to mark resolution'],
      undecided.map(([path, kind]) => line(`\t${`${kind}:`.padEnd(17)}${path}`, "remove")))
  }
  if (unstaged.length > 0) {
    const add = unstaged.some(({ kind }) => kind === "deleted") ? "git add/rm" : "git add"
    block("Changes not staged for commit:", [`"${add} <file>..." to update what will be committed`, '"git restore <file>..." to discard changes in working directory'],
      unstaged.map(({ kind, path }) => line(`\t${LABELS[kind]}${path}`, "remove")))
  }
  if (untracked.length > 0) {
    block("Untracked files:", ['"git add <file>..." to include in what will be committed'],
      foldUntracked(untracked, repository.index).map((path) => line(`\t${path}`, "remove")))
  }
  if (staged.length > 0) return lines.slice(0, -1)
  if (undecided.length > 0 || unstaged.length > 0) lines.push(line('no changes added to commit (use "git add" and/or "git commit -a")'))
  else if (untracked.length > 0) lines.push(line('nothing added to commit but untracked files present (use "git add" to track)'))
  else if (isNew) lines.push(line('nothing to commit (create/copy files and use "git add" to track)'))
  else lines.push(line("nothing to commit, working tree clean"))
  return lines
}

function describeShortStatus(state: IGitState, repository: IRepository): IOutputLine[] {
  const { staged, unstaged, untracked, conflicts } = readStatus(state)
  const pairs = { "both modified": "UU", "both added": "AA", "deleted by us": "DU", "deleted by them": "UD" }
  const letters = { added: "A", modified: "M", deleted: "D" }
  const letter = (changes: IChange[], path: string) => {
    const change = changes.find((one) => one.path === path)
    return change ? letters[change.kind] : " "
  }
  const paths = [...new Set([...[...staged, ...unstaged].map(({ path }) => path), ...Object.keys(conflicts)])].sort(byPath)
  return [
    ...paths.map((path) => (path in conflicts ? line(`${pairs[conflicts[path]]} ${path}`, "remove") : line(`${letter(staged, path)}${letter(unstaged, path)} ${path}`, letter(unstaged, path) === " " ? "add" : "remove"))),
    ...foldUntracked(untracked, repository.index).map((path) => line(`?? ${path}`, "remove")),
  ]
}

const authorOf = ({ config }: IGitState) => `${config["user.name"]} <${config["user.email"]}>`

function describeNewCommit(state: IGitState, repository: IRepository, commit: ICommit, withDate = false): string[] {
  const parent = commit.parents[0] ? repository.commits[commit.parents[0]] : null
  return [
    `[${repository.head}${parent ? "" : " (root-commit)"} ${shortId(commit.id)}] ${titleOf(commit)}`,
    ...(withDate ? [` Date: ${formatDate(commit.time)}`] : []),
    ...(commit.parents.length > 1 || (parent && findChanges(parent.files, commit.files).length === 0) ? [] : describeTotals(parent?.files ?? {}, commit.files)),
  ]
}

function describeCommit(repository: IRepository, commit: ICommit): IOutputLine[] {
  const labels = labelsOf(repository, commit.id).map((name) => (name === repository.head ? `HEAD -> ${name}` : name))
  return [
    line(`commit ${commit.id}${labels.length > 0 ? ` (${labels.join(", ")})` : ""}`, "id"),
    ...(commit.parents.length > 1 ? [line(`Merge: ${commit.parents.map(shortId).join(" ")}`)] : []),
    line(`Author: ${commit.author}`),
    line(`Date:   ${formatDate(commit.time)}`),
    line(""),
    ...commit.message.split("\n").map((text) => line(`    ${text}`)),
  ]
}

/** `HEAD`, `HEAD~2`, `HEAD^`, a branch, or the start of a commit id. */
export function findCommit(repository: IRepository, name: string): ICommit | null {
  const [, base, steps] = /^(.+?)((?:~\d*|\^)*)$/.exec(name) ?? []
  if (!base) return null
  const matches = Object.values(repository.commits).filter(({ id }) => base.length >= 4 && id.startsWith(base))
  let commit: ICommit | null = base === "HEAD" ? headCommit(repository) : repository.commits[repository.branches[base] ?? repository.tracking[base]] ?? (matches.length === 1 ? matches[0] : null)
  for (const step of steps.match(/~\d*|\^/g) ?? []) {
    const count = step === "^" || step === "~" ? 1 : Number(step.slice(1))
    for (let at = 0; at < count && commit; at++) commit = repository.commits[commit.parents[0]] ?? null
  }
  return commit
}

const addFiles: TGitCommand = (state, repository, words) => {
  const isAll = words.some((word) => word === "-A" || word === "--all")
  const wanted = words.filter((word) => !word.startsWith("-"))
  if (wanted.length === 0 && !isAll) return done(state, "Nothing specified, nothing added.\nhint: Maybe you wanted to say 'git add .'?\nhint: Disable this message with \"git config set advice.addEmptyPathspec false\"")
  let index = repository.index
  let conflicts = repository.merging?.conflicts ?? {}
  const paths = [...new Set([...Object.keys(state.files), ...Object.keys(index), ...Object.keys(conflicts)])]
  for (const name of isAll ? ["."] : wanted) {
    const matches = matchPaths(paths, name)
    if (matches.length === 0 && name !== ".") return fail(state, `fatal: pathspec '${name}' did not match any files`)
    const ignored = matches.filter((path) => !(path in index) && isIgnored(state.files, path))
    if (ignored.includes(name)) return fail(state, `The following paths are ignored by one of your .gitignore files:\n${name}\nhint: Use -f if you really want to add them.\nhint: Disable this message with "git config set advice.addIgnoredFile false"`)
    for (const path of matches) if (!ignored.includes(path)) index = withFile(index, path, state.files[path])
    // Adding a file says that its conflict is decided.
    conflicts = Object.fromEntries(Object.entries(conflicts).filter(([path]) => !matches.includes(path)))
  }
  return done(update(state, { index, merging: repository.merging && { ...repository.merging, conflicts } }))
}

const commitFiles: TGitCommand = (state, repository, words) => {
  let index = repository.index
  let undecided = Object.keys(repository.merging?.conflicts ?? {})
  const messages: string[] = []
  let amends = false
  for (let at = 0; at < words.length; at++) {
    const word = words[at]
    if (word === "--amend") amends = true
    else if (word === "--no-edit") continue
    else if (word === "-a" || word === "--all" || word === "-am") {
      for (const path of [...readStatus(state).unstaged.map((change) => change.path), ...undecided]) index = withFile(index, path, state.files[path])
      undecided = []
    }
    if (word === "-m" || word === "-am" || word === "--message") {
      const message = words[++at]
      if (message === undefined) return fail(state, "error: switch `m' requires a value")
      messages.push(message)
    } else if (word.startsWith("--message=")) messages.push(word.slice("--message=".length))
    else if (!word.startsWith("-")) return fail(state, `error: pathspec '${word}' did not match any file(s) known to git`)
    else if (!["-a", "--all", "--amend", "--no-edit"].includes(word)) return fail(state, `error: unknown option \`${word.replace(/^-+/, "")}'`, "option")
  }
  const last = headCommit(repository)
  const { merging } = repository
  if (undecided.length > 0) {
    return fail(state, [...undecided.map((path) => `U\t${path}`), "error: Committing is not possible because you have unmerged files.", "hint: Fix them up in the work tree, and then use 'git add/rm <file>'", "hint: as appropriate to mark resolution and make a commit.", "fatal: Exiting because of an unresolved conflict."])
  }
  if (amends && !last) return fail(state, "fatal: You have nothing to amend.")
  const next = update(state, { index })
  if (!amends && !merging && findChanges(last?.files ?? {}, index).length === 0) return { ...done(state, describeStatus(next, next.repository!)), isError: true }
  const message = messages.join("\n\n").trim() || (amends && last ? last.message : merging && words.includes("--no-edit") ? merging.message : "")
  if (messages.length > 0 && !message) return fail(state, "Aborting commit due to empty commit message.")
  if (!message) return fail(state, [], "editor")
  const made = addCommit(next.repository!, { files: index, message, author: authorOf(state), parents: amends ? last!.parents : [...(last ? [last.id] : []), ...(merging ? [merging.commit] : [])] }, amends ? last!.time - ONE_DAY : lastTime(state))
  return done({ ...next, repository: made.repository }, describeNewCommit(state, made.repository, made.commit, amends))
}

const showLog: TGitCommand = (state, repository, words) => {
  const isShort = words.includes("--oneline")
  const limit = words.map((word, at) => (word === "-n" ? Number(words[at + 1]) : Number(/^-n?(\d+)$/.exec(word)?.[1]))).find((count) => count > 0)
  if (!headCommit(repository)) return fail(state, `fatal: your current branch '${repository.head}' does not have any commits yet`)
  const { branches, tracking, commits: all } = repository
  const tips = words.includes("--all") ? Object.values({ ...branches, ...tracking }) : [branches[repository.head]]
  const commits = allHistory(all, tips).slice(0, limit)
  // The picture above the terminal draws the branches better than letters can.
  const note = words.includes("--graph") ? "graph" : undefined
  return done(state, commits.flatMap((commit, at) => {
    const [first, ...rest] = describeCommit(repository, commit)
    if (isShort) return [line(`${shortId(commit.id)}${first.text.slice("commit ".length + 40)} ${titleOf(commit)}`, "id")]
    return [...(at > 0 ? [line("")] : []), first, ...rest]
  }), note)
}

const showDiff: TGitCommand = (state, repository, words) => {
  const isStaged = words.some((word) => word === "--staged" || word === "--cached")
  const names = words.filter((word) => !word.startsWith("-"))
  const revisions: ICommit[] = []
  while (names[0] && !(names[0] in state.files) && !(names[0] in repository.index)) {
    const commit = findCommit(repository, names[0])
    if (!commit) return fail(state, badRevision(names[0]))
    revisions.push(commit)
    names.shift()
  }
  const head = headCommit(repository)?.files ?? {}
  const before = revisions[0]?.files ?? (isStaged ? head : repository.index)
  // Untracked files are not part of a comparison.
  const tracked = Object.fromEntries(Object.entries(state.files).filter(([path]) => path in repository.index))
  const after = revisions[1]?.files ?? (isStaged ? repository.index : tracked)
  const paths = names.flatMap((name) => matchPaths([...Object.keys(before), ...Object.keys(after)], name))
  return done(state, describeDiff(before, after, names.length > 0 ? paths : undefined))
}

const showCommit: TGitCommand = (state, repository, words) => {
  const name = words.find((word) => !word.startsWith("-")) ?? "HEAD"
  const commit = findCommit(repository, name)
  if (!commit) return fail(state, headCommit(repository) ? badRevision(name) : `fatal: your current branch '${repository.head}' does not have any commits yet`)
  const parent = repository.commits[commit.parents[0]]
  // A clean merge changes nothing of its own.
  if (commit.parents.length > 1) return done(state, describeCommit(repository, commit))
  return done(state, [...describeCommit(repository, commit), line(""), ...describeDiff(parent?.files ?? {}, commit.files)])
}

const restoreFiles: TGitCommand = (state, repository, words) => {
  const isStaged = words.some((word) => word === "--staged" || word === "-S")
  const isWorktree = !isStaged || words.some((word) => word === "--worktree" || word === "-W")
  const source = words.map((word, at) => (word === "-s" || word === "--source" ? words[at + 1] : /^--source=(.+)$/.exec(word)?.[1])).find(Boolean)
  const names = words.filter((word, at) => !word.startsWith("-") && !["-s", "--source"].includes(words[at - 1]))
  if (names.length === 0) return fail(state, "fatal: you must specify path(s) to restore")
  const commit = source ? findCommit(repository, source) : headCommit(repository)
  if ((isStaged || source) && !commit) return fail(state, `fatal: could not resolve '${source ?? "HEAD"}'`)
  const from = source || isStaged ? commit!.files : repository.index
  let { files } = state
  let { index } = repository
  for (const name of names) {
    const paths = matchPaths([...new Set([...Object.keys(from), ...Object.keys(repository.index)])], name)
    if (paths.length === 0) return fail(state, `error: pathspec '${name}' did not match any file(s) known to git`)
    for (const path of paths) {
      if (isWorktree) files = withFile(files, path, from[path])
      if (isStaged) index = withFile(index, path, from[path])
    }
  }
  return done(update(state, { index }, files))
}

const revertCommit: TGitCommand = (state, repository, words) => {
  const name = words.find((word) => !word.startsWith("-"))
  if (!name) return fail(state, "usage: git revert [--no-edit] <commit>")
  const target = findCommit(repository, name)
  if (!target) return fail(state, `fatal: bad revision '${name}'`)
  const { staged, unstaged } = readStatus(state)
  const before = repository.commits[target.parents[0]]?.files ?? {}
  const changes = findChanges(before, target.files)
  if (staged.length > 0) {
    return fail(state, "error: your local changes would be overwritten by revert.\nhint: commit your changes or stash them to proceed.\nfatal: revert failed")
  }
  const unsaved = unstaged.filter(({ path }) => changes.some((change) => change.path === path))
  if (unsaved.length > 0) {
    return fail(state, `error: Your local changes to the following files would be overwritten by merge:\n${unsaved.map(({ path }) => `\t${path}`).join("\n")}\nPlease commit your changes or stash them before you merge.\nAborting\nfatal: revert failed`)
  }
  const head = headCommit(repository)!
  let files = head.files
  for (const { path } of changes) {
    if (head.files[path] !== target.files[path]) return fail(state, `error: could not revert ${shortId(target.id)}... ${titleOf(target)}`, "conflict")
    files = withFile(files, path, before[path])
  }
  let working = state.files
  for (const { path } of changes) working = withFile(working, path, files[path])
  // Undoing an undo has a title of its own.
  const undone = /^Revert "(.*)"$/.exec(titleOf(target))
  const title = undone ? `Reapply "${undone[1]}"` : `Revert "${titleOf(target)}"`
  const made = addCommit({ ...repository, index: files }, { files, message: `${title}\n\nThis reverts commit ${target.id}.`, author: authorOf(state), parents: [head.id] }, lastTime(state))
  return done({ ...state, files: working, repository: made.repository }, describeNewCommit(state, made.repository, made.commit, true), words.includes("--no-edit") ? undefined : "editor")
}

const resetTo: TGitCommand = (state, repository, words) => {
  const mode = words.find((word) => ["--soft", "--mixed", "--hard"].includes(word)) ?? "--mixed"
  const name = words.find((word) => !word.startsWith("-")) ?? "HEAD"
  const commit = findCommit(repository, name)
  if (!commit) return fail(state, badRevision(name))
  const branches = { ...repository.branches, [repository.head]: commit.id }
  if (mode === "--soft") return done(update(state, { branches }))
  if (mode === "--mixed") {
    const next = update(state, { branches, index: commit.files })
    const { unstaged } = readStatus(next)
    return done(next, unstaged.length === 0 ? [] : ["Unstaged changes after reset:", ...unstaged.map(({ kind, path }) => `${kind === "deleted" ? "D" : "M"}\t${path}`)])
  }
  // Untracked files are the only ones that --hard leaves alone.
  const untracked = Object.fromEntries(Object.entries(state.files).filter(([path]) => !(path in repository.index)))
  return done(update(state, { branches, index: commit.files }, { ...untracked, ...commit.files }), `HEAD is now at ${shortId(commit.id)} ${titleOf(commit)}`)
}

const removeFiles: TGitCommand = (state, repository, words) => {
  const isCached = words.includes("--cached")
  const names = words.filter((word) => !word.startsWith("-"))
  if (names.length === 0) return fail(state, "fatal: No pathspec was given. Which files should I remove?")
  let { files } = state
  let { index } = repository
  let conflicts = repository.merging?.conflicts ?? {}
  const removed: string[] = []
  for (const name of names) {
    const paths = matchPaths([...new Set([...Object.keys(index), ...Object.keys(conflicts)])], name)
    if (paths.length === 0) return fail(state, `fatal: pathspec '${name}' did not match any files`)
    if (!paths.includes(name) && !words.includes("-r")) return fail(state, `fatal: not removing '${name}' recursively without -r`)
    for (const path of paths) {
      index = withFile(index, path, undefined)
      if (!isCached) files = withFile(files, path, undefined)
      removed.push(`rm '${path}'`)
    }
    // Removing a file also decides its conflict.
    conflicts = Object.fromEntries(Object.entries(conflicts).filter(([path]) => !paths.includes(path)))
  }
  return done(update(state, { index, merging: repository.merging && { ...repository.merging, conflicts } }, files), removed)
}

const GIT_COMMANDS: Record<string, TGitCommand> = {
  add: addFiles,
  branch: branchCommand(findCommit),
  checkout: switchCommand(findCommit, "-b"),
  commit: commitFiles,
  diff: showDiff,
  fetch: fetchCommits,
  log: showLog,
  merge: mergeCommand(findCommit),
  "ls-files": (state, repository) => done(state, Object.keys(repository.index).sort(byPath)),
  pull: pullCommits,
  push: pushCommits,
  remote: addRemote,
  reset: resetTo,
  restore: restoreFiles,
  revert: revertCommit,
  rm: removeFiles,
  show: showCommit,
  switch: switchCommand(findCommit, "-c"),
  status: (state, repository, words) =>
    done(state, words.some((word) => word === "-s" || word === "--short") ? describeShortStatus(state, repository) : describeStatus(state, repository)),
}

/** How many letters to change to turn one word into the other. */
function distance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, at) => at)
  for (let i = 1; i <= a.length; i++) {
    row = row.reduce<number[]>((next, above, j) => {
      next.push(j === 0 ? i : Math.min(above + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)))
      return next
    }, [])
  }
  return row[b.length]
}

function runGit(state: IGitState, [name, ...words]: string[]): ICommandResult {
  if (!name || name === "help" || name === "--help") return done(state, [], "help")
  if (name === "--version" || name === "version") return done(state, "git version 2.54.0")
  if (name === "init") {
    const branch = words[words.findIndex((word) => word === "-b" || word.startsWith("--initial-branch")) + 1] ?? "main"
    if (state.repository) return done(state, "Reinitialized existing Git repository in /home/student/my-website/.git/")
    return done({ ...state, repository: emptyRepository(words.includes("-b") ? branch : "main") }, "Initialized empty Git repository in /home/student/my-website/.git/")
  }
  if (name === "clone") return cloneRepository(state, words)
  if (name === "config") {
    const [key, value] = words.filter((word) => !word.startsWith("-"))
    if (words.includes("--list") || words.includes("-l")) return done(state, Object.entries(state.config).map(([one, text]) => `${one}=${text}`))
    if (!key) return fail(state, "error: no action specified")
    if (value === undefined) return key in state.config ? done(state, state.config[key]) : { ...done(state), isError: true }
    return done({ ...state, config: { ...state.config, [key]: value } })
  }
  const command = Object.hasOwn(GIT_COMMANDS, name) ? GIT_COMMANDS[name] : null
  if (!command) {
    const known = [...Object.keys(GIT_COMMANDS), "clone", "init", "config"]
    const similar = known.filter((one) => distance(one, name) <= Math.max(1, Math.floor(one.length / 3)))
    const advice = similar.length > 0 ? `\n\nThe most similar command${similar.length > 1 ? "s are" : " is"}\n${similar.map((one) => `\t${one}`).join("\n")}` : ""
    return fail(state, `git: '${name}' is not a git command. See 'git --help'.${advice}`, similar.length > 0 ? undefined : "unknown")
  }
  if (!state.repository) return fail(state, "fatal: not a git repository (or any of the parent directories): .git")
  return command(state, state.repository, words)
}

const endWithBreak = (text: string) => (text === "" || text.endsWith("\n") ? text : `${text}\n`)

/** Runs one line from the terminal: a Git command, or one of the few shell commands lessons use. */
export function runCommand(state: IGitState, input: string): ICommandResult {
  const words = splitWords(input)
  if (!words) return fail(state, "bash: unexpected EOF while looking for matching quote")
  const [name, ...rest] = words
  if (!name) return done(state)
  if (name === "git") return runGit(state, rest)
  if (name === "clear") return { ...done(state), clears: true }
  if (name === "help") return done(state, [], "help")
  if (name === "pwd") return done(state, "/home/student/my-website")
  if (name === "ls") {
    const shows = rest.some((word) => /^-\w*a/.test(word))
    const names = [...new Set(Object.keys(state.files).map((path) => path.split("/")[0]))].filter((one) => shows || !one.startsWith("."))
    return done(state, [...(shows && state.repository ? [".git"] : []), ...names.sort(byPath)].join("  ") || [])
  }
  if (name === "cat") {
    const missing = rest.find((path) => !(path in state.files))
    if (missing) return fail(state, `cat: ${missing}: No such file or directory`)
    return done(state, rest.map((path) => state.files[path].replace(/\n$/, "")))
  }
  if (name === "touch") return done({ ...state, files: rest.reduce((files, path) => withFile(files, path, files[path] ?? ""), state.files) })
  if (name === "rm") {
    const paths = rest.filter((word) => !word.startsWith("-"))
    const missing = paths.find((path) => matchPaths(Object.keys(state.files), path).length === 0)
    if (missing) return fail(state, `rm: ${missing}: No such file or directory`)
    const gone = paths.flatMap((path) => matchPaths(Object.keys(state.files), path))
    return done({ ...state, files: gone.reduce((files, path) => withFile(files, path, undefined), state.files) })
  }
  if (name === "echo") {
    const at = rest.findIndex((word) => word === ">" || word === ">>")
    if (at < 0) return done(state, rest.join(" "))
    const path = rest[at + 1]
    if (!path) return fail(state, "bash: syntax error near unexpected token `newline'")
    const text = `${rest.slice(0, at).join(" ")}\n`
    return done({ ...state, files: withFile(state.files, path, rest[at] === ">>" ? endWithBreak(state.files[path] ?? "") + text : text) })
  }
  if (name === "cd" || name === "mkdir") return fail(state, [], "folder")
  return fail(state, `bash: ${name}: command not found`, "unknown")
}

export const writeFile = (state: IGitState, path: string, text: string): IGitState => ({ ...state, files: withFile(state.files, path, endWithBreak(text)) })

export function startState(files: TFiles = {}, setup: string[] = []): IGitState {
  const first: IGitState = {
    files: Object.fromEntries(Object.entries(files).map(([path, text]) => [path, endWithBreak(text)])),
    repository: null,
    github: null,
    config: { "user.name": "Sophea", "user.email": "sophea@example.com", "init.defaultbranch": "main" },
  }
  return setup.reduce((state, input) => runCommand(state, input).state, first)
}
