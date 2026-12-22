import { describe, expect, it } from "vitest"
import { runCommand, startState, writeFile } from "./git-commands"
import { commentOnPull, createOnGitHub, GITHUB_URL, mergePull, openPull, previewPull } from "./git-remote"
import { headCommit, readStatus, type IGitState } from "./git-state"
import { decideConflict, mergeTexts, readConflict } from "./merge-files"

/* The expected texts are the output of real Git 2.54 for the same commands. */

const text = (state: IGitState, input: string) => runCommand(state, input).output.map((line) => line.text).join("\n")
const after = (state: IGitState, ...inputs: string[]) => inputs.reduce((now, input) => runCommand(now, input).state, state)
const LINES = "a\nb\nc\nd\ne\n"
const change = (state: IGitState, from: string, to: string, message: string) => after(writeFile(state, "a.txt", state.files["a.txt"].replace(from, to)), `git commit -am "${message}"`)

const first = after(startState({ "a.txt": LINES }), "git init", "git add .", 'git commit -m "First"')
const onFeature = change(after(first, "git switch -c feature"), "a", "A", "Feature")

describe("branches", () => {
  it("keep their own files", () => {
    expect(text(onFeature, "git branch")).toBe("* feature\n  main")
    const main = after(onFeature, "git switch main")
    expect(main.files["a.txt"]).toBe(LINES)
    expect(after(main, "git switch feature").files["a.txt"]).toBe(LINES.replace("a", "A"))
  })

  it("never lose work that was not committed", () => {
    const dirty = writeFile(after(onFeature, "git switch main"), "a.txt", "mine")
    expect(runCommand(dirty, "git switch feature")).toMatchObject({ isError: true, state: { files: { "a.txt": "mine\n" }, repository: { head: "main" } } })
    const extra = after(writeFile(onFeature, "new.txt", "x"), "git switch main")
    expect(extra.files["new.txt"]).toBe("x\n")
  })

  it("are deleted only after merging, unless forced", () => {
    const main = after(onFeature, "git switch main")
    expect(text(main, "git branch -d feature")).toContain("error: the branch 'feature' is not fully merged")
    expect(text(after(main, "git merge feature"), "git branch -d feature")).toMatch(/^Deleted branch feature \(was [0-9a-f]{7}\)\.$/)
    expect(runCommand(main, "git branch -d main").isError).toBe(true)
  })
})

describe("git merge", () => {
  it("only moves forward when nothing else happened", () => {
    expect(text(after(onFeature, "git switch main"), "git merge feature")).toMatch(/^Updating [0-9a-f]{7}\.\.[0-9a-f]{7}\nFast-forward\n a\.txt \| 2 \+-\n/)
  })

  it("joins changes in different places", () => {
    const merged = after(change(after(onFeature, "git switch main"), "e", "E", "Main"), "git merge feature --no-edit")
    expect(merged.files["a.txt"]).toBe("A\nb\nc\nd\nE\n")
    expect(headCommit(merged.repository!)).toMatchObject({ message: "Merge branch 'feature'", parents: expect.objectContaining({ length: 2 }) })
  })

  const clash = change(after(onFeature, "git switch main"), "a", "1", "Main")

  it("stops at a conflict, and finishes with git add and git commit", () => {
    expect(text(clash, "git merge feature")).toBe("Auto-merging a.txt\nCONFLICT (content): Merge conflict in a.txt\nAutomatic merge failed; fix conflicts and then commit the result.")
    const stopped = after(clash, "git merge feature")
    expect(stopped.files["a.txt"]).toBe("<<<<<<< HEAD\n1\n=======\nA\n>>>>>>> feature\nb\nc\nd\ne\n")
    expect(readStatus(stopped)).toMatchObject({ conflicts: { "a.txt": "both modified" }, staged: [], unstaged: [] })
    expect(runCommand(stopped, 'git commit -m "x"').isError).toBe(true)
    const decided = writeFile(stopped, "a.txt", decideConflict(stopped.files["a.txt"], "theirs"))
    const done = after(decided, "git add .", "git commit --no-edit")
    expect(done.files["a.txt"]).toBe(LINES.replace("a", "A"))
    expect(headCommit(done.repository!)!.parents).toHaveLength(2)
    expect(done.repository!.merging).toBeNull()
  })

  it("can be given up", () => {
    const back = after(clash, "git merge feature", "git merge --abort")
    expect(back.files).toEqual(clash.files)
    expect(back.repository).toEqual(clash.repository)
  })
})

describe("mergeTexts", () => {
  const labels = { ours: "HEAD", theirs: "x" }
  it("takes the same change once, and a change from either side", () => {
    expect(mergeTexts(LINES, LINES.replace("c", "C"), LINES.replace("c", "C"), labels)).toEqual({ text: LINES.replace("c", "C"), hasConflict: false })
    expect(mergeTexts(LINES, LINES, "", labels)).toEqual({ text: "", hasConflict: false })
  })
  it("decides conflicts one at a time", () => {
    const { text: both } = mergeTexts("1\n2\n3\n4\n5\n", "a\n2\n3\n4\nb\n", "c\n2\n3\n4\nd\n", labels)
    const one = decideConflict(both, "ours")
    expect(readConflict(one)).toEqual({ ours: "b\n", theirs: "d\n", oursLabel: "HEAD", theirsLabel: "x" })
    expect(decideConflict(one, "both")).toBe("a\n2\n3\n4\nb\nd\n")
  })
})

describe("pull requests", () => {
  const pushed = after(createOnGitHub(first), `git remote add origin ${GITHUB_URL}`, "git push -u origin main")
  const branch = after(change(after(pushed, "git switch -c feature"), "a", "A", "Feature"), "git push -u origin feature")

  it("need a pushed branch, and merge into main on GitHub only", () => {
    expect(openPull(pushed, "feature", "Big A")).toBe(pushed)
    const merged = mergePull(commentOnPull(openPull(branch, "feature", "Big A"), "Nice"))
    expect(merged.github!.pulls).toMatchObject([{ number: 1, mergeCommit: expect.any(String), comments: [{ author: "Dara", text: "Nice" }] }])
    const main = merged.github!.commits[merged.github!.branches.main]
    expect(main).toMatchObject({ message: "Merge pull request #1 from your-name/feature\n\nBig A", files: { "a.txt": LINES.replace("a", "A") } })
    expect(after(merged, "git switch main").files["a.txt"]).toBe(LINES)
    expect(after(merged, "git switch main", "git pull").files["a.txt"]).toBe(LINES.replace("a", "A"))
  })

  it("cannot be merged while they conflict", () => {
    const clash = after(change(after(branch, "git switch main"), "a", "1", "Main"), "git push")
    const open = openPull(clash, "feature", "Big A")
    expect(previewPull(open.github!, "feature")).toBeNull()
    expect(mergePull(open)).toBe(open)
  })
})

describe("git pull with work on both sides", () => {
  it("joins them once that was chosen", () => {
    const pushed = after(createOnGitHub(first), `git remote add origin ${GITHUB_URL}`, "git push -u origin main")
    const theirs = mergePull(openPull(after(change(after(pushed, "git switch -c feature"), "a", "A", "Feature"), "git push -u origin feature"), "feature", "A"))
    const mine = change(after(theirs, "git switch main"), "e", "E", "Mine")
    expect(runCommand(mine, "git pull")).toMatchObject({ isError: true, note: "diverged" })
    expect(after(mine, "git config pull.rebase false", "git pull").files["a.txt"]).toBe("A\nb\nc\nd\nE\n")
  })
})
