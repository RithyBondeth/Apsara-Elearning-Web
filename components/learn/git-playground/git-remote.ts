import { findMergeBase, mergeInto } from "./git-branch"
import { describeStat, done, fail, line, update, type ICommandResult, type IOutputLine, type TGitCommand } from "./git-output"
import { mergeFiles } from "./merge-files"
import {
  contains, emptyRepository, findChanges, headCommit, historyOf, isIgnored, lastTime, makeCommit, readStatus, shortId, withFile,
  type ICommit, type IGitHub, type IGitState, type IRepository, type TFiles,
} from "./git-state"

/** Working with GitHub: the commands that send and fetch commits, and what happens on GitHub itself. */

/** Not a real address. Lessons ask students to use their own name. */
export const GITHUB_URL = "https://github.com/your-name/my-website.git"
const BRANCH = "main"

export const createOnGitHub = (state: IGitState): IGitState => ({ ...state, github: state.github ?? { url: GITHUB_URL, commits: {}, branches: {}, pages: null, pulls: [] } })

/** Someone edits files on the GitHub website, or pushes them from another computer. */
export function commitOnGitHub(state: IGitState, files: Record<string, string>, message: string, branch = BRANCH): IGitState {
  const { github } = createOnGitHub(state)
  // A new branch starts from main.
  const last = github!.commits[github!.branches[branch] ?? github!.branches[BRANCH]]
  const text = Object.fromEntries(Object.entries(files).map(([path, one]) => [path, one.endsWith("\n") ? one : `${one}\n`]))
  const commit = makeCommit({ files: { ...last?.files, ...text }, message, author: "Dara <dara@example.com>", parents: last ? [last.id] : [] }, lastTime(state))
  return { ...state, github: { ...github!, commits: { ...github!.commits, [commit.id]: commit }, branches: { ...github!.branches, [branch]: commit.id } } }
}

/** Settings → Pages → Deploy from a branch → Save. */
export const turnOnPages = (state: IGitState): IGitState =>
  state.github && !state.github.pages ? { ...state, github: { ...state.github, pages: { commit: null } } } : state

/** Whether GitHub has something newer than what visitors see. */
export const isPublishing = ({ github }: IGitState): boolean => !!github?.pages && !!github.branches[BRANCH] && github.pages.commit !== github.branches[BRANCH]

/** What can happen on the Pull requests page. */
export type TPullEvent = "merge" | { open: string; title: string } | { comment: string }

/** Someone opens a pull request for a branch that was pushed. */
export function openPull(state: IGitState, branch: string, title: string): IGitState {
  const { github } = state
  if (!github?.branches[branch] || github.pulls.some((pull) => pull.branch === branch && !pull.mergeCommit)) return state
  return { ...state, github: { ...github, pulls: [...github.pulls, { number: github.pulls.length + 1, title, branch, mergeCommit: null, comments: [] }] } }
}

export function commentOnPull(state: IGitState, text: string, author = "Dara"): IGitState {
  const { github } = state
  const last = github?.pulls.at(-1)
  return github && last ? { ...state, github: { ...github, pulls: [...github.pulls.slice(0, -1), { ...last, comments: [...last.comments, { author, text }] }] } } : state
}

/** What a pull request would bring into main: the changed files, or null when they conflict. */
export function previewPull({ commits, branches }: IGitHub, branch: string): { before: TFiles; after: TFiles } | null {
  const [ours, theirs] = [commits[branches[BRANCH]], commits[branches[branch]]]
  if (!ours || !theirs) return null
  const base = findMergeBase(commits, ours.id, theirs.id)
  const { files, conflicts } = mergeFiles(base?.files ?? {}, ours.files, theirs.files, { ours: BRANCH, theirs: branch })
  return Object.keys(conflicts).length > 0 ? null : { before: ours.files, after: files }
}

/** The "Merge pull request" button. It always makes a merge commit, and does nothing while there are conflicts. */
export function mergePull(state: IGitState): IGitState {
  const { github } = state
  const pull = github?.pulls.find((one) => !one.mergeCommit)
  const result = github && pull && previewPull(github, pull.branch)
  if (!github || !pull || !result) return state
  const parents = [github.branches[BRANCH], github.branches[pull.branch]]
  const commit = makeCommit({ files: result.after, parents, author: `${state.config["user.name"]} <${state.config["user.email"]}>`, message: `Merge pull request #${pull.number} from your-name/${pull.branch}\n\n${pull.title}` }, lastTime(state))
  return {
    ...state,
    github: {
      ...github,
      commits: { ...github.commits, [commit.id]: commit },
      branches: { ...github.branches, [BRANCH]: commit.id },
      pulls: github.pulls.map((one) => (one === pull ? { ...one, mergeCommit: commit.id } : one)),
    },
  }
}

export function changePulls(state: IGitState, event: TPullEvent): IGitState {
  if (event === "merge") return mergePull(state)
  return "open" in event ? openPull(state, event.open, event.title) : commentOnPull(state, event.comment)
}

/** What GitHub does by itself a while after each push. */
export const publishPages = (state: IGitState): IGitState =>
  isPublishing(state) ? { ...state, github: { ...state.github!, pages: { commit: state.github!.branches[BRANCH] } } } : state

type TCommits = Readonly<Record<string, ICommit>>

const countMissing = (commits: TCommits, from: string, without: string) =>
  historyOf({ commits, branches: {}, head: "" }, commits[from]).filter(({ id }) => !contains(commits, without, id)).length

const commitWord = (count: number) => (count === 1 ? "commit" : "commits")

/** The lines of `git status` that compare a branch with GitHub. */
export function describeUpstream({ upstreams, tracking, commits, branches, head }: IRepository): IOutputLine[] {
  const name = upstreams[head]
  if (!name || !tracking[name] || !branches[head]) return []
  const ahead = countMissing(commits, branches[head], tracking[name])
  const behind = countMissing(commits, tracking[name], branches[head])
  const lines =
    ahead > 0 && behind > 0
      ? [`Your branch and '${name}' have diverged,`, `and have ${ahead} and ${behind} different commits each, respectively.`, '  (use "git pull" if you want to integrate the remote branch with yours)']
      : ahead > 0
        ? [`Your branch is ahead of '${name}' by ${ahead} ${commitWord(ahead)}.`, '  (use "git push" to publish your local commits)']
        : behind > 0
          ? [`Your branch is behind '${name}' by ${behind} ${commitWord(behind)}, and can be fast-forwarded.`, '  (use "git pull" to update your local branch)']
          : [`Your branch is up to date with '${name}'.`]
  return [...lines, ""].map((text) => line(text))
}

const usesOptions = (words: string[], known: string[]) => words.filter((word) => word.startsWith("-")).every((word) => known.includes(word))

export const addRemote: TGitCommand = (state, repository, words) => {
  const [action, name, url] = words.filter((word) => !word.startsWith("-"))
  const { remotes } = repository
  if (!action) {
    const isLong = words.includes("-v") || words.includes("--verbose")
    return done(state, Object.entries(remotes).flatMap(([one, address]) => (isLong ? [`${one}\t${address} (fetch)`, `${one}\t${address} (push)`] : [one])))
  }
  if (action === "add") {
    if (!name || !url) return fail(state, "usage: git remote add [<options>] <name> <url>")
    if (name in remotes) return fail(state, `error: remote ${name} already exists.`)
    return done(update(state, { remotes: { ...remotes, [name]: url } }))
  }
  if (action === "set-url" || action === "remove" || action === "rm") {
    if (!(name in remotes)) return fail(state, `error: No such remote${action === "set-url" ? " " : ": "}'${name}'`)
    if (action === "set-url") return url ? done(update(state, { remotes: { ...remotes, [name]: url } })) : fail(state, "usage: git remote set-url [--push] <name> <newurl> [<oldurl>]")
    const keep = (names: Readonly<Record<string, string>>, isKept: (key: string, value: string) => boolean) => Object.fromEntries(Object.entries(names).filter(([key, value]) => isKept(key, value)))
    return done(update(state, {
      remotes: keep(remotes, (key) => key !== name),
      tracking: keep(repository.tracking, (key) => !key.startsWith(`${name}/`)),
      upstreams: keep(repository.upstreams, (_, value) => !value.startsWith(`${name}/`)),
    }))
  }
  return fail(state, `error: unknown subcommand: \`${action}'`, "unknown")
}

const noAccess = (name: string) =>
  `fatal: '${name}' does not appear to be a git repository\nfatal: Could not read from remote repository.\n\nPlease make sure you have the correct access rights\nand the repository exists.`

/** The repository behind a remote's name, or the message Git gives when there is none. */
function openRemote(state: IGitState, repository: IRepository, name: string): { url: string; github: IGitHub } | string {
  const url = repository.remotes[name]
  if (!url) return noAccess(name)
  const { github } = state
  if (!github || url.replace(/\.git$/, "") !== github.url.replace(/\.git$/, "")) return `remote: Repository not found.\nfatal: repository '${url}/' not found`
  return { url, github }
}

export const pushCommits: TGitCommand = (state, repository, words) => {
  if (!usesOptions(words, ["-u", "--set-upstream"])) return fail(state, [], "option")
  const [named, branch = repository.head] = words.filter((word) => !word.startsWith("-"))
  const upstream = repository.upstreams[repository.head]
  const name = named ?? upstream?.split("/")[0]
  if (!name) {
    if (Object.keys(repository.remotes).length === 0) {
      return fail(state, "fatal: No configured push destination.\nEither specify the URL from the command-line or configure a remote repository using\n\n    git remote add <name> <url>\n\nand then push using the remote name\n\n    git push <name>\n")
    }
    return fail(state, `fatal: The current branch ${repository.head} has no upstream branch.\nTo push the current branch and set the remote as upstream, use\n\n    git push --set-upstream origin ${repository.head}\n\nTo have this happen automatically for branches without a tracking\nupstream, see 'push.autoSetupRemote' in 'git help config'.\n`)
  }
  const remote = openRemote(state, repository, name)
  if (typeof remote === "string") return fail(state, remote)
  const { github, url } = remote
  const commit = repository.commits[repository.branches[branch]]
  if (!commit) return fail(state, `error: src refspec ${branch} does not match any\nerror: failed to push some refs to '${url}'`)
  const sets = words.includes("-u") || words.includes("--set-upstream")
  const tracking = { ...repository.tracking, [`${name}/${branch}`]: commit.id }
  const upstreams = sets ? { ...repository.upstreams, [branch]: `${name}/${branch}` } : repository.upstreams
  const setLine = sets ? [`branch '${branch}' set up to track '${name}/${branch}'.`] : []
  const old = github.branches[branch]
  if (old === commit.id) return done(update(state, { tracking, upstreams }), [...setLine, "Everything up-to-date"])
  if (old && !(old in repository.commits)) {
    return fail(state, `To ${url}\n ! [rejected]        ${branch} -> ${branch} (fetch first)\nerror: failed to push some refs to '${url}'\nhint: Updates were rejected because the remote contains work that you do not\nhint: have locally. This is usually caused by another repository pushing to\nhint: the same ref. If you want to integrate the remote changes, use\nhint: 'git pull' before pushing again.\nhint: See the 'Note about fast-forwards' in 'git push --help' for details.`)
  }
  if (old && !contains(repository.commits, commit.id, old)) {
    return fail(state, `To ${url}\n ! [rejected]        ${branch} -> ${branch} (non-fast-forward)\nerror: failed to push some refs to '${url}'\nhint: Updates were rejected because the tip of your current branch is behind\nhint: its remote counterpart. If you want to integrate the remote changes,\nhint: use 'git pull' before pushing again.\nhint: See the 'Note about fast-forwards' in 'git push --help' for details.`)
  }
  const sent = Object.fromEntries(historyOf(repository, commit).map((one) => [one.id, one]))
  const next = { ...github, commits: { ...github.commits, ...sent }, branches: { ...github.branches, [branch]: commit.id } }
  return done({ ...update(state, { tracking, upstreams }), github: next }, [
    `To ${url}`,
    old ? `   ${shortId(old)}..${shortId(commit.id)}  ${branch} -> ${branch}` : ` * [new branch]      ${branch} -> ${branch}`,
    ...setLine,
  ])
}

/** Copies what is new on GitHub, without touching the folder. */
function download(state: IGitState, repository: IRepository, name: string): { repository: IRepository; output: string[] } | string {
  const remote = openRemote(state, repository, name)
  if (typeof remote === "string") return remote
  const { github, url } = remote
  const news = Object.entries(github.branches).filter(([branch, id]) => repository.tracking[`${name}/${branch}`] !== id)
  const describe = ([branch, id]: [string, string]) => {
    const old = repository.tracking[`${name}/${branch}`]
    return `${old ? `   ${shortId(old)}..${shortId(id)} ` : " * [new branch]     "} ${branch.padEnd(10)} -> ${name}/${branch}`
  }
  return {
    repository: {
      ...repository,
      commits: { ...repository.commits, ...github.commits },
      tracking: { ...repository.tracking, ...Object.fromEntries(news.map(([branch, id]) => [`${name}/${branch}`, id])), ...(github.branches[BRANCH] && { [`${name}/HEAD`]: github.branches[BRANCH] }) },
    },
    output: news.length > 0 ? [`From ${url.replace(/\.git$/, "")}`, ...news.map(describe)] : [],
  }
}

export const fetchCommits: TGitCommand = (state, repository, words) => {
  const name = words.find((word) => !word.startsWith("-")) ?? "origin"
  if (Object.keys(repository.remotes).length === 0 && words.length === 0) return done(state)
  const result = download(state, repository, name)
  return typeof result === "string" ? fail(state, result) : done({ ...state, repository: result.repository }, result.output)
}

export const pullCommits: TGitCommand = (state, repository, words) => {
  const [named, branch = repository.head] = words.filter((word) => !word.startsWith("-"))
  const upstream = named ? `${named}/${branch}` : repository.upstreams[repository.head]
  const result = download(state, repository, upstream?.split("/")[0] ?? "origin")
  if (typeof result === "string") return fail(state, upstream || Object.keys(repository.remotes).length > 0 ? result : noTracking(repository))
  if (!upstream) return fail({ ...state, repository: result.repository }, [...result.output, ...noTracking(repository).split("\n")])
  const got = result.repository
  const target = got.commits[got.tracking[upstream]]
  const now: IGitState = { ...state, repository: got }
  if (!target) return fail(now, `fatal: couldn't find remote ref ${branch}`)
  const head = headCommit(got)
  if (head && contains(got.commits, head.id, target.id)) return done(now, [...result.output, "Already up to date."])
  if (head && !contains(got.commits, target.id, head.id)) {
    if (!words.includes("--no-rebase") && state.config["pull.rebase"] !== "false") return fail(now, [...result.output, ...DIVERGED.split("\n")], "diverged")
    const message = `Merge branch '${branch}' of ${got.remotes[upstream.split("/")[0]].replace(/\.git$/, "")}`
    const joined = mergeInto(now, got, target, message, target.id)
    return { ...joined, output: [...result.output.map((text) => line(text)), ...joined.output], note: joined.note ?? (words.includes("--no-edit") ? undefined : "editor") }
  }
  const before = head?.files ?? {}
  const changed = findChanges(before, target.files).map(({ path }) => path)
  const { staged, unstaged, untracked } = readStatus(state)
  const ignored = Object.keys(state.files).filter((path) => !(path in repository.index) && isIgnored(state.files, path))
  const updating = head ? [`Updating ${shortId(head.id)}..${shortId(target.id)}`] : []
  const blocks = (paths: string[], what: string, advice: string) =>
    fail(now, [...result.output, ...updating, `error: ${what} would be overwritten by merge:`, ...paths.map((path) => `\t${path}`), advice, "Aborting"])
  const local = [...new Set([...staged, ...unstaged].map(({ path }) => path))].filter((path) => changed.includes(path)).sort()
  if (local.length > 0) return blocks(local, "Your local changes to the following files", "Please commit your changes or stash them before you merge.")
  const strange = [...untracked, ...ignored].filter((path) => changed.includes(path)).sort()
  if (strange.length > 0) return blocks(strange, "The following untracked working tree files", "Please move or remove them before you merge.")
  const apply = (files: IGitState["files"]) => changed.reduce((all, path) => withFile(all, path, target.files[path]), files)
  return done(
    { ...now, files: apply(state.files), repository: { ...got, index: apply(got.index), branches: { ...got.branches, [got.head]: target.id } } },
    head ? [...result.output.map((text) => line(text)), line(updating[0]), line("Fast-forward"), ...describeStat(before, target.files)] : result.output
  )
}

const noTracking = ({ head, remotes }: IRepository) =>
  `There is no tracking information for the current branch.\nPlease specify which branch you want to merge with.\nSee git-pull(1) for details.\n\n    git pull <remote> <branch>\n\nIf you wish to set tracking information for this branch you can do so with:\n\n    git branch --set-upstream-to=${Object.keys(remotes)[0] ?? "<remote>"}/<branch> ${head}\n`

const DIVERGED = `hint: You have divergent branches and need to specify how to reconcile them.
hint: You can do so by running one of the following commands sometime before
hint: your next pull:
hint:
hint:   git config pull.rebase false  # merge
hint:   git config pull.rebase true   # rebase
hint:   git config pull.ff only       # fast-forward only
hint:
hint: You can replace "git config" with "git config --global" to set a default
hint: preference for all repositories. You can also pass --rebase, --no-rebase,
hint: or --ff-only on the command line to override the configured default per
hint: invocation.
fatal: Need to specify how to reconcile divergent branches.`

/** In the simulator the folder is always my-website, so a clone fills it instead of making a new one. */
export function cloneRepository(state: IGitState, words: string[]): ICommandResult {
  const url = words.find((word) => !word.startsWith("-"))
  if (!url) return fail(state, "fatal: You must specify a repository to clone.\n\nusage: git clone [<options>] [--] <repo> [<dir>]")
  const folder = url.split("/").at(-1)!.replace(/\.git$/, "")
  if (state.repository || Object.keys(state.files).length > 0) return fail(state, `fatal: destination path '${folder}' already exists and is not an empty directory.`)
  const start = `Cloning into '${folder}'...`
  const remotes = { origin: url }
  const result = download(state, { ...emptyRepository(BRANCH), remotes }, "origin")
  if (typeof result === "string") return fail(state, `${start}\n${result}`)
  const id = result.repository.tracking[`origin/${BRANCH}`]
  if (!id) return done({ ...state, repository: { ...result.repository, upstreams: { [BRANCH]: `origin/${BRANCH}` } } }, `${start}\nwarning: You appear to have cloned an empty repository.`, "clone")
  const { files } = result.repository.commits[id]
  return done(
    { ...state, files, repository: { ...result.repository, index: files, branches: { [BRANCH]: id }, upstreams: { [BRANCH]: `origin/${BRANCH}` } } },
    start,
    "clone"
  )
}
