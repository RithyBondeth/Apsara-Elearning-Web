/** A line-by-line comparison of two texts, printed the way `git diff` does. */

export interface IDiffLine {
  kind: "same" | "add" | "remove"
  text: string
}

const CONTEXT = 3

/** Files always end with a line break here, so that is not a line of its own. */
export const toLines = (text: string): string[] => (text === "" ? [] : text.replace(/\n$/, "").split("\n"))

/** Longest common subsequence: fine for lesson files, which have a few dozen lines. */
export function diffLines(before: string, after: string): IDiffLine[] {
  const a = toLines(before)
  const b = toLines(after)
  // common[i][j]: how many lines a[i…] and b[j…] can share.
  const common = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0))
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      common[i][j] = a[i] === b[j] ? common[i + 1][j + 1] + 1 : Math.max(common[i + 1][j], common[i][j + 1])
    }
  }
  const lines: IDiffLine[] = []
  let i = 0
  let j = 0
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      lines.push({ kind: "same", text: a[i] })
      i++
      j++
    } else if (i < a.length && (j === b.length || common[i + 1][j] >= common[i][j + 1])) {
      lines.push({ kind: "remove", text: a[i++] })
    } else {
      lines.push({ kind: "add", text: b[j++] })
    }
  }
  return lines
}

export interface IHunk {
  header: string
  lines: IDiffLine[]
}

const range = (start: number, count: number) => `${count === 0 ? start - 1 : start}${count === 1 ? "" : `,${count}`}`

/** The changed parts, each with up to three unchanged lines around it. */
export function toHunks(lines: IDiffLine[]): IHunk[] {
  const keep = lines.map((_, at) =>
    lines.slice(Math.max(0, at - CONTEXT), at + CONTEXT + 1).some((line) => line.kind !== "same")
  )
  const hunks: IHunk[] = []
  let oldLine = 1
  let newLine = 1
  let heading = ""
  let open: { old: number; new: number; heading: string; lines: IDiffLine[] } | null = null
  const close = () => {
    if (!open) return
    const count = (kind: IDiffLine["kind"]) => open!.lines.filter((line) => line.kind !== kind).length
    const title = open.heading ? ` ${open.heading}` : ""
    hunks.push({ header: `@@ -${range(open.old, count("add"))} +${range(open.new, count("remove"))} @@${title}`, lines: open.lines })
    open = null
  }
  lines.forEach((line, at) => {
    if (keep[at]) {
      open ??= { old: oldLine, new: newLine, heading, lines: [] }
      open.lines.push(line)
    } else {
      close()
    }
    // Git repeats the last line above that starts with a letter, such as `function show() {`.
    if (line.kind !== "add" && /^[A-Za-z_$]/.test(line.text)) heading = line.text.trimEnd().slice(0, 80)
    if (line.kind !== "add") oldLine++
    if (line.kind !== "remove") newLine++
  })
  close()
  return hunks
}
