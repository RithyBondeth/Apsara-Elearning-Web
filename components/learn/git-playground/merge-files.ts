import { withFile, type TFiles } from "./git-state"
import { diffLines, toLines } from "./line-diff"

/**
 * Joins two versions of the same files, as `git merge` does: a change that only
 * one side made is taken, and lines that both sides changed become a conflict
 * between markers, for a person to decide.
 */

interface IEdit {
  /** The lines of the common version that were replaced, from `start` up to `end`. */
  start: number
  end: number
  lines: string[]
}

function findEdits(base: string, next: string): IEdit[] {
  const edits: IEdit[] = []
  let at = 0
  let open: IEdit | null = null
  for (const { kind, text } of diffLines(base, next)) {
    if (kind === "same") {
      open = null
      at++
      continue
    }
    if (!open) {
      open = { start: at, end: at, lines: [] }
      edits.push(open)
    }
    if (kind === "add") open.lines.push(text)
    else open.end = ++at
  }
  return edits
}

/** One side's lines for a stretch of the common version, with its edits made. */
function applyEdits(base: string[], edits: IEdit[], start: number, end: number): string[] {
  const lines: string[] = []
  let at = start
  for (const edit of edits) {
    lines.push(...base.slice(at, edit.start), ...edit.lines)
    at = edit.end
  }
  return [...lines, ...base.slice(at, end)]
}

export interface IMergeLabels {
  ours: string
  theirs: string
}

const isSame = (a: string[], b: string[]) => a.length === b.length && a.every((line, at) => line === b[at])

export function mergeTexts(baseText: string, ours: string, theirs: string, labels: IMergeLabels): { text: string; hasConflict: boolean } {
  const base = toLines(baseText)
  const mine = findEdits(baseText, ours)
  const yours = findEdits(baseText, theirs)
  const lines: string[] = []
  let at = 0
  let hasConflict = false
  while (mine.length > 0 || yours.length > 0) {
    let start = Math.min(mine[0]?.start ?? Infinity, yours[0]?.start ?? Infinity)
    let end = start
    const taken: [IEdit[], IEdit[]] = [[], []]
    // Edits that touch belong together, even when they are not on the same line.
    for (let grew = true; grew; ) {
      grew = false
      ;[mine, yours].forEach((edits, side) => {
        while (edits[0] && edits[0].start <= end) {
          const edit = edits.shift()!
          taken[side].push(edit)
          start = Math.min(start, edit.start)
          end = Math.max(end, edit.end)
          grew = true
        }
      })
    }
    lines.push(...base.slice(at, start))
    at = end
    const left = applyEdits(base, taken[0], start, end)
    const right = applyEdits(base, taken[1], start, end)
    if (taken[1].length === 0 || isSame(left, right)) lines.push(...left)
    else if (taken[0].length === 0) lines.push(...right)
    else {
      hasConflict = true
      // Lines that are the same on both sides need no decision.
      let first = 0
      while (first < left.length && first < right.length && left[first] === right[first]) first++
      let last = 0
      while (last < left.length - first && last < right.length - first && left[left.length - 1 - last] === right[right.length - 1 - last]) last++
      lines.push(
        ...left.slice(0, first),
        `<<<<<<< ${labels.ours}`,
        ...left.slice(first, left.length - last),
        "=======",
        ...right.slice(first, right.length - last),
        `>>>>>>> ${labels.theirs}`,
        ...left.slice(left.length - last)
      )
    }
  }
  lines.push(...base.slice(at))
  return { text: lines.map((line) => `${line}\n`).join(""), hasConflict }
}

export type TConflictKind = "both modified" | "both added" | "deleted by us" | "deleted by them"

export interface IMergedFiles {
  files: TFiles
  conflicts: Record<string, TConflictKind>
  /** Files that both sides changed, whether that worked out or not. */
  joined: string[]
}

export function mergeFiles(base: TFiles, ours: TFiles, theirs: TFiles, labels: IMergeLabels): IMergedFiles {
  let files = ours
  const conflicts: IMergedFiles["conflicts"] = {}
  const joined: string[] = []
  for (const path of [...new Set([...Object.keys(ours), ...Object.keys(theirs), ...Object.keys(base)])].sort()) {
    const [old, mine, yours] = [base[path], ours[path], theirs[path]]
    if (mine === yours || yours === old) continue
    if (mine === old) {
      files = withFile(files, path, yours)
    } else if (mine === undefined || yours === undefined) {
      // One side deleted what the other changed. The changed file stays for now.
      conflicts[path] = mine === undefined ? "deleted by us" : "deleted by them"
      files = withFile(files, path, mine ?? yours)
    } else {
      joined.push(path)
      const { text, hasConflict } = mergeTexts(old ?? "", mine, yours, labels)
      files = withFile(files, path, text)
      if (hasConflict) conflicts[path] = old === undefined ? "both added" : "both modified"
    }
  }
  return { files, conflicts, joined }
}

const CONFLICT = /^<<<<<<< (.*)\n([\s\S]*?)^=======\n([\s\S]*?)^>>>>>>> (.*)\n/m

/** The first conflict in a file, or null when there is none. */
export function readConflict(text: string): { ours: string; theirs: string; oursLabel: string; theirsLabel: string } | null {
  const [, oursLabel, ours, theirs, theirsLabel] = CONFLICT.exec(text) ?? []
  return oursLabel === undefined ? null : { ours, theirs, oursLabel, theirsLabel }
}

/** Decides the first conflict in a file, as the buttons in an editor do. */
export const decideConflict = (text: string, choice: "ours" | "theirs" | "both") =>
  text.replace(CONFLICT, (_, _label: string, ours: string, theirs: string) => (choice === "ours" ? ours : choice === "theirs" ? theirs : ours + theirs))
