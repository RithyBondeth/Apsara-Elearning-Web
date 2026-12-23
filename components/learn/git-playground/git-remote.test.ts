import { describe, expect, it } from "vitest"
import { runCommand, startState, writeFile } from "./git-commands"
import { commitOnGitHub, createOnGitHub, GITHUB_URL } from "./git-remote"
import { headCommit, type IGitState } from "./git-state"

/* The expected texts are the output of real Git 2.54 for the same commands. */

const text = (state: IGitState, input: string) => runCommand(state, input).output.map((line) => line.text).join("\n")
const after = (state: IGitState, ...inputs: string[]) => inputs.reduce((now, input) => runCommand(now, input).state, state)

const local = after(startState({ "a.txt": "one\n" }), "git init", "git add .", 'git commit -m "First"')
const linked = after(createOnGitHub(local), `git remote add origin ${GITHUB_URL}`)
const pushed = after(linked, "git push -u origin main")

describe("git push", () => {
  it("needs a repository, an address and a first -u", () => {
    expect(text(local, "git push")).toContain("fatal: No configured push destination.")
    expect(text(after(local, `git remote add origin ${GITHUB_URL}`), "git push -u origin main")).toContain("remote: Repository not found.")
    expect(text(linked, "git push")).toContain("git push --set-upstream origin main")
  })

  it("sends commits, and says when there is nothing to send", () => {
    expect(text(linked, "git push -u origin main")).toBe(`To ${GITHUB_URL}\n * [new branch]      main -> main\nbranch 'main' set up to track 'origin/main'.`)
    expect(pushed.github!.branches.main).toBe(headCommit(pushed.repository!)!.id)
    expect(text(pushed, "git push")).toBe("Everything up-to-date")
  })

  it("does not send what is not committed", () => {
    const changed = after(writeFile(pushed, "a.txt", "two"), "git add .", "git push")
    expect(Object.values(changed.github!.commits).map((commit) => commit.files["a.txt"])).toEqual(["one\n"])
  })

  it("counts the commits that GitHub does not have", () => {
    const ahead = after(writeFile(pushed, "a.txt", "two"), 'git commit -am "Second"')
    expect(text(ahead, "git status")).toContain("Your branch is ahead of 'origin/main' by 1 commit.")
    expect(text(after(ahead, "git push"), "git status")).toContain("Your branch is up to date with 'origin/main'.")
  })

  it("refuses to overwrite someone else's work", () => {
    const theirs = commitOnGitHub(pushed, { "b.txt": "b" }, "Theirs")
    const mine = after(writeFile(theirs, "a.txt", "mine"), 'git commit -am "Mine"')
    expect(runCommand(mine, "git push")).toMatchObject({ isError: true, state: { github: theirs.github } })
    expect(text(mine, "git push")).toContain("! [rejected]        main -> main (fetch first)")
    expect(runCommand(mine, "git pull")).toMatchObject({ isError: true, note: "diverged" })
  })
})

describe("git pull", () => {
  const theirs = commitOnGitHub(pushed, { "README.md": "# Hi" }, "Add README")

  it("brings the new commits and files", () => {
    const pulled = after(theirs, "git pull")
    expect(pulled.files["README.md"]).toBe("# Hi\n")
    expect(text(theirs, "git pull")).toMatch(/Fast-forward\n README\.md \| 1 \+\n 1 file changed, 1 insertion\(\+\)\n create mode 100644 README\.md$/)
    expect(text(pulled, "git pull")).toBe("Already up to date.")
  })

  it("only looks with git fetch", () => {
    const fetched = after(theirs, "git fetch")
    expect(fetched.files).toEqual(pushed.files)
    expect(text(fetched, "git status")).toContain("Your branch is behind 'origin/main' by 1 commit, and can be fast-forwarded.")
  })

  it("never replaces work that was not committed", () => {
    const edited = writeFile(commitOnGitHub(pushed, { "a.txt": "theirs" }, "Edit"), "a.txt", "mine")
    expect(runCommand(edited, "git pull")).toMatchObject({ isError: true, state: { files: { "a.txt": "mine\n" } } })
    const untracked = writeFile(theirs, "README.md", "mine")
    expect(runCommand(untracked, "git pull")).toMatchObject({ isError: true, state: { files: { "README.md": "mine\n" } } })
  })
})

describe("git clone", () => {
  it("copies files and history into an empty folder only", () => {
    const github = commitOnGitHub(startState(), { "index.html": "<h1>Hi</h1>" }, "Start")
    const cloned = after(github, `git clone ${GITHUB_URL}`)
    expect(cloned.files).toEqual({ "index.html": "<h1>Hi</h1>\n" })
    expect(text(cloned, "git status")).toBe("On branch main\nYour branch is up to date with 'origin/main'.\n\nnothing to commit, working tree clean")
    expect(text(cloned, `git clone ${GITHUB_URL}`)).toBe("fatal: destination path 'my-website' already exists and is not an empty directory.")
  })
})
