import { cn } from "@/lib/utils"
import { layOutGraph } from "./commit-graph"
import type { ICommit } from "./git-state"

/** Commits as a picture: a dot for each, and a line for each branch. */

const COLUMN = 18
const DOT_Y = 20
/** One colour for each column, so that a branch can be followed with the eye. */
const LINES = ["stroke-indigo-400 dark:stroke-indigo-400", "stroke-orange-400 dark:stroke-orange-300", "stroke-emerald-500 dark:stroke-emerald-300", "stroke-pink-400 dark:stroke-pink-300"]
const DOTS = ["fill-indigo-600 stroke-indigo-600 dark:fill-indigo-300 dark:stroke-indigo-300", "fill-orange-500 stroke-orange-500 dark:fill-orange-300 dark:stroke-orange-300", "fill-emerald-600 stroke-emerald-600 dark:fill-emerald-300 dark:stroke-emerald-300", "fill-pink-500 stroke-pink-500 dark:fill-pink-300 dark:stroke-pink-300"]

const toX = (column: number) => column * COLUMN + 9

interface IGitHistoryProps {
  /** Newest first. */
  commits: ICommit[]
  mainTip: string | undefined
  selected?: string | null
  /** The card of one commit. */
  children: (commit: ICommit) => React.ReactNode
}

export function GitHistory({ commits, mainTip, selected, children }: IGitHistoryProps) {
  const rows = layOutGraph(commits, mainTip)
  const width = Math.max(...rows.flatMap(({ column, past, out }) => [column, ...past, ...out])) + 1
  return (
    <ol className="max-h-80 overflow-y-auto">
      {rows.map(({ commit, column, into, out, past }) => (
        <li key={commit.id} data-column={column} className="relative pb-2 last:pb-0" style={{ paddingLeft: width * COLUMN + 6 }}>
          <svg aria-hidden className="absolute inset-y-0 left-0 h-full overflow-visible" width={width * COLUMN} strokeWidth={2.5} fill="none">
            {past.map((at) => <line key={`past${at}`} x1={toX(at)} x2={toX(at)} y1="0" y2="100%" className={LINES[at % LINES.length]} />)}
            {into.map((at) => <line key={`into${at}`} x1={toX(at)} x2={toX(column)} y1="0" y2={DOT_Y} className={LINES[at % LINES.length]} />)}
            {out.map((at) => <line key={`out${at}`} x1={toX(column)} x2={toX(at)} y1={DOT_Y} y2="100%" className={LINES[Math.max(at, column) % LINES.length]} />)}
            <circle cx={toX(column)} cy={DOT_Y} r={selected === commit.id ? 7 : 5.5} className={cn(DOTS[column % DOTS.length], selected !== commit.id && "fill-card dark:fill-card")} />
          </svg>
          {children(commit)}
        </li>
      ))}
    </ol>
  )
}
