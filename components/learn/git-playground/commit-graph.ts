import type { ICommit } from "./git-state"

/** Where each commit of a history is drawn when branches split and join. Newest first, one row each. */
export interface IGraphRow {
  commit: ICommit
  column: number
  /** Columns whose line comes down from the row above and ends at this commit. */
  into: number[]
  /** Columns that this commit's lines go to, one for each parent. */
  out: number[]
  /** Columns whose line only passes by. */
  past: number[]
}

/** `mainTip` keeps the first column for the main branch, so that other branches visibly leave it. */
export function layOutGraph(commits: ICommit[], mainTip: string | undefined): IGraphRow[] {
  /** The commit that each column's line leads to. */
  const columns: (string | null)[] = [mainTip ?? null]
  // The first column is reserved, but has no line until something is above the main branch.
  const isDrawn = [false]
  const free = () => {
    const at = columns.indexOf(null, 1)
    return at < 0 ? Math.max(columns.length, 1) : at
  }
  return commits.map((commit) => {
    const waiting = columns.flatMap((id, at) => (id === commit.id ? [at] : []))
    const column = waiting[0] ?? (mainTip ? free() : 0)
    const into = waiting.filter((at) => isDrawn[at])
    const past = columns.flatMap((id, at) => (id !== null && isDrawn[at] && !waiting.includes(at) ? [at] : []))
    for (const at of waiting) {
      columns[at] = null
      isDrawn[at] = false
    }
    const out = commit.parents.map((parent, index) => {
      const known = columns.indexOf(parent)
      const at = known >= 0 ? known : index === 0 ? column : free()
      columns[at] = parent
      isDrawn[at] = true
      return at
    })
    return { commit, column, into, out, past }
  })
}
