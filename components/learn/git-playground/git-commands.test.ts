import { describe, expect, it } from "vitest"
import { runCommand, splitWords, startState, writeFile } from "./git-commands"
import { headCommit, historyOf, isIgnored, type IGitState } from "./git-state"
import { diffLines, toHunks } from "./line-diff"

/* The expected texts are the output of real Git 2.54 for the same commands. */

const text = (state: IGitState, input: string) => runCommand(state, input).output.map((line) => line.text).join("\n")
const after = (state: IGitState, ...inputs: string[]) => inputs.reduce((now, input) => runCommand(now, input).state, state)
const page = "<h1>Hi</h1>\n<p>One</p>\n"

describe("a first commit", () => {
  const folder = startState({ "index.html": page, "style.css": "h1 {}\n" })

  it("needs git init", () => {
    expect(runCommand(folder, "git status")).toMatchObject({ isError: true, output: [{ text: "fatal: not a git repository (or any of the parent directories): .git" }] })
  })

  it("lists new files, then the ones that are ready", () => {
    expect(text(after(folder, "git init", "git add index.html"), "git status")).toBe(`On branch main

No commits yet

Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
	new file:   index.html

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	style.css
`.replace(/\n$/, ""))
  })

  it("saves only what is staged", () => {
    const state = after(folder, "git init", "git add index.html")
    expect(text(state, 'git commit -m "First page"')).toMatch(/^\[main \(root-commit\) [0-9a-f]{7}\] First page\n 1 file changed, 2 insertions\(\+\)\n create mode 100644 index\.html$/)
    const saved = after(state, 'git commit -m "First page"')
    expect(Object.keys(headCommit(saved.repository!)!.files)).toEqual(["index.html"])
    expect(runCommand(saved, 'git commit -m "Again"')).toMatchObject({ isError: true })
    expect(text(saved, "git log --oneline")).toMatch(/^[0-9a-f]{7} \(HEAD -> main\) First page$/)
  })

  it("asks for a message, and does not lose the staged files", () => {
    const state = after(folder, "git init", "git add .")
    expect(runCommand(state, "git commit")).toMatchObject({ isError: true, note: "editor", state })
  })
})

it("lists the files that Git knows, not the others", () => {
  expect(text(after(startState({ "b.txt": "b", "a.txt": "a", "c.txt": "c" }), "git init", "git add b.txt a.txt"), "git ls-files")).toBe("a.txt\nb.txt")
})

describe("changes", () => {
  const saved = after(startState({ "a.txt": "one\ntwo\nthree\n" }), "git init", "git add .", 'git commit -m "Start"')
  const changed = writeFile(saved, "a.txt", "one\n2\nthree")

  it("shows the changed lines", () => {
    expect(text(changed, "git diff").split("\n").slice(2)).toEqual(["--- a/a.txt", "+++ b/a.txt", "@@ -1,3 +1,3 @@", " one", "-two", "+2", " three"])
    expect(text(after(changed, "git add ."), "git diff")).toBe("")
    expect(text(after(changed, "git add ."), "git diff --staged")).toContain("+2")
  })

  it("takes a file back out of staging, and then back to the saved version", () => {
    const staged = after(changed, "git add .")
    const unstaged = after(staged, "git restore --staged a.txt")
    expect(text(unstaged, "git status -s")).toBe(" M a.txt")
    expect(unstaged.files["a.txt"]).toBe("one\n2\nthree\n")
    expect(after(unstaged, "git restore a.txt").files["a.txt"]).toBe("one\ntwo\nthree\n")
  })

  it("undoes a commit with a new one, keeping the history", () => {
    const state = after(changed, 'git commit -am "Two"', "git revert HEAD --no-edit")
    expect(state.files["a.txt"]).toBe("one\ntwo\nthree\n")
    expect(historyOf(state.repository!).map((commit) => commit.message.split("\n")[0])).toEqual(['Revert "Two"', "Two", "Start"])
  })

  it("replaces the last message", () => {
    const state = after(changed, 'git commit -am "Tow"', 'git commit --amend -m "Two"')
    expect(historyOf(state.repository!).map((commit) => commit.message)).toEqual(["Two", "Start"])
  })

  it("goes back for good with reset --hard, but leaves untracked files", () => {
    const state = after(changed, 'git commit -am "Two"', "touch new.txt", "git reset --hard HEAD~1")
    expect(state.files).toEqual({ "a.txt": "one\ntwo\nthree\n", "new.txt": "" })
  })

  it("never changes the state it was given", () => {
    const before = JSON.stringify(changed)
    after(changed, "git add .", 'git commit -m "x"', "git reset --hard HEAD~1", "rm a.txt")
    expect(JSON.stringify(changed)).toBe(before)
  })
})

describe("mistakes", () => {
  const state = after(startState({ "a.txt": "a\n" }), "git init")

  it("suggests the command that was meant", () => {
    expect(text(state, "git comit")).toBe("git: 'comit' is not a git command. See 'git --help'.\n\nThe most similar command is\n\tcommit")
  })

  it("explains what it does not know", () => {
    expect(runCommand(state, "git bisect")).toMatchObject({ isError: true, note: "unknown" })
    expect(runCommand(state, "git constructor")).toMatchObject({ isError: true })
    expect(runCommand(state, "npm install")).toMatchObject({ isError: true, note: "unknown" })
    expect(runCommand(state, 'git commit -m "open')).toMatchObject({ isError: true })
    expect(runCommand(state, "   ")).toMatchObject({ isError: false, output: [] })
  })

  it("splits words as a shell does", () => {
    expect(splitWords(`git commit -m "ទំព័រ ថ្មី" 'a b' c"d e"`)).toEqual(["git", "commit", "-m", "ទំព័រ ថ្មី", "a b", "cd e"])
    expect(splitWords('git commit -m ""')).toEqual(["git", "commit", "-m", ""])
  })
})

describe(".gitignore", () => {
  it("hides names, endings and folders", () => {
    const files = { ".gitignore": "# private\nnotes.txt\n*.log\nnode_modules/\n" }
    expect(["notes.txt", "a/notes.txt", "x.log", "node_modules/a/b.js"].every((path) => isIgnored(files, path))).toBe(true)
    expect(["notes.txt.bak", "index.html", "my-node_modules.md"].some((path) => isIgnored(files, path))).toBe(false)
  })
})

describe("line differences", () => {
  it("can always be put back together", () => {
    const before = "a\nb\nc\nd\n"
    const next = "x\na\nc\nd\ne\n"
    const lines = diffLines(before, next)
    expect(lines.filter((line) => line.kind !== "add").map((line) => `${line.text}\n`).join("")).toBe(before)
    expect(lines.filter((line) => line.kind !== "remove").map((line) => `${line.text}\n`).join("")).toBe(next)
  })

  it("starts a new part when changes are far apart", () => {
    const lines = Array.from({ length: 20 }, (_, at) => `line ${at + 1}`)
    const next = lines.with(1, "first").with(17, "second")
    expect(toHunks(diffLines(lines.join("\n"), next.join("\n"))).map((hunk) => hunk.header)).toEqual(["@@ -1,5 +1,5 @@", "@@ -15,6 +15,6 @@ line 14"])
  })
})
