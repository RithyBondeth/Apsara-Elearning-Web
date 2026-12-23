import { z } from "zod"
import { runCommand, startState, writeFile } from "./git-commands"
import { changePulls, commitOnGitHub, createOnGitHub, publishPages, turnOnPages } from "./git-remote"
import type { ICommandResult, IOutputLine, TNote } from "./git-output"
import type { IGitState } from "./git-state"

const filesSchema = z.record(z.string(), z.string())

/**
 * Something that happens on GitHub: the repository is created, Pages is turned
 * on, someone commits files there, or a pull request is opened, talked about or merged.
 */
const gitHubSchema = z.object({
  gitHub: z.union([
    z.enum(["create", "publish", "merge"]),
    z.object({ write: filesSchema, message: z.string(), branch: z.string().optional() }),
    z.object({ open: z.string(), title: z.string() }),
    z.object({ comment: z.string() }),
  ]),
})

/** What a ```git-live lesson block holds, as JSON. */
const lessonSchema = z.object({
  /** The folder's files at the start. */
  files: filesSchema.default({}),
  /** What has already happened when the lesson opens: commands, files that were written, and events on GitHub. */
  setup: z.array(z.union([z.string(), gitHubSchema, filesSchema])).default([]),
  /** Guided steps. Each explains itself, then runs a command or changes files. One with neither only explains. */
  steps: z
    .array(
      z.object({
        text: z.string(),
        run: z.string().optional(),
        write: filesSchema.optional(),
        gitHub: gitHubSchema.shape.gitHub.optional(),
        /** What to notice afterwards. */
        then: z.string().optional(),
      })
    )
    .default([]),
  /** Shows index.html as a page, also as it was at a chosen commit. */
  preview: z.boolean().default(false),
  /** Shows GitHub next to the student's computer. */
  gitHub: z.boolean().default(false),
  /** Shows README.md as GitHub does. */
  readme: z.boolean().default(false),
  /** Shows the website on the student's computer and on GitHub Pages, side by side. */
  site: z.boolean().default(false),
  /** Shows the pull requests on GitHub. */
  pulls: z.boolean().default(false),
})

export type TGitLesson = z.infer<typeof lessonSchema>
export type TGitStep = TGitLesson["steps"][number]

/** Null when the block is not valid, so that a mistake in a lesson shows as plain code. */
export function readGitLesson(source: string): TGitLesson | null {
  try {
    return lessonSchema.parse(JSON.parse(source))
  } catch {
    return null
  }
}

export interface ITerminalEntry {
  input: string
  /** The branch that was open, for the prompt. */
  branch: string | null
  output: IOutputLine[]
  note?: TNote
}

interface IMoment {
  git: IGitState
  entries: ITerminalEntry[]
  /** The guided step on screen; equal to their number when all are finished. */
  step: number
  /** Whether that step has been run, and its result can be explained. */
  isStepDone: boolean
}

export interface ISession extends IMoment {
  selected: string | null
  /** Earlier moments, for the Back button. */
  past: IMoment[]
  /** The file being typed in, so that Back undoes the whole edit and not one letter. */
  editing: string | null
}

export type TSessionAction =
  | { type: "command"; input: string }
  | { type: "write"; path: string; text: string }
  | { type: "step"; step: TGitStep }
  | { type: "gitHub"; event: TGitHubEvent }
  | { type: "published" }
  | { type: "next" }
  | { type: "back" }
  | { type: "select"; id: string | null }
  | { type: "reset"; lesson: TGitLesson }

const MAX_ENTRIES = 60
const MAX_PAST = 100

const writeFiles = (git: IGitState, files: Record<string, string>): IGitState =>
  Object.entries(files).reduce((state, [path, text]) => writeFile(state, path, text), git)

export type TGitHubEvent = z.infer<typeof gitHubSchema>["gitHub"]

function happenOnGitHub(git: IGitState, event: TGitHubEvent): IGitState {
  if (event === "create") return createOnGitHub(git)
  if (event === "publish") return turnOnPages(git)
  return typeof event === "object" && "write" in event ? commitOnGitHub(git, event.write, event.message, event.branch) : changePulls(git, event)
}

const isGitHubEvent = (value: object): value is { gitHub: TGitHubEvent } => "gitHub" in value && typeof value.gitHub !== "undefined"

export const startSession = (lesson: TGitLesson): ISession => ({
  // What was pushed before the lesson has long been published.
  git: publishPages(lesson.setup.reduce<IGitState>(
    (state, one) => {
      if (typeof one === "string") return runCommand(state, one).state
      return isGitHubEvent(one) ? happenOnGitHub(state, one.gitHub) : writeFiles(state, one as Record<string, string>)
    },
    startState(lesson.files)
  )),
  entries: [],
  step: 0,
  isStepDone: false,
  selected: null,
  past: [],
  editing: null,
})

const remember = ({ git, entries, step, isStepDone, past }: ISession): IMoment[] =>
  [...past, { git, entries, step, isStepDone }].slice(-MAX_PAST)

/** The branch in the prompt, as Git Bash writes it. */
export const readPrompt = ({ repository }: IGitState): string | null => repository && `${repository.head}${repository.merging ? "|MERGING" : ""}`

const addEntry = ({ entries, git }: ISession, input: string, { output, note, clears }: ICommandResult): ITerminalEntry[] =>
  clears ? [] : [...entries, { input, branch: readPrompt(git), output, note }].slice(-MAX_ENTRIES)

function runInput(session: ISession, input: string): ISession {
  const result = runCommand(session.git, input)
  // A commit that Back or reset took away cannot stay open.
  const isGone = session.selected !== null && !result.state.repository?.commits[session.selected]
  return { ...session, git: result.state, entries: addEntry(session, input, result), selected: isGone ? null : session.selected }
}

export function changeSession(session: ISession, action: TSessionAction): ISession {
  switch (action.type) {
    case "command":
      return { ...runInput(session, action.input), past: remember(session), editing: null }
    case "write":
      return {
        ...session,
        git: writeFile(session.git, action.path, action.text),
        past: session.editing === action.path ? session.past : remember(session),
        editing: action.path,
      }
    case "step": {
      const { run, write = {}, gitHub } = action.step
      const written = writeFiles(session.git, write)
      const git = gitHub ? happenOnGitHub(written, gitHub) : written
      const next = { ...session, git, past: remember(session), isStepDone: true, editing: null, selected: null }
      return run ? runInput(next, run) : next
    }
    case "gitHub":
      return { ...session, git: happenOnGitHub(session.git, action.event), past: remember(session), editing: null }
    case "published":
      // GitHub did this, not the student, so there is nothing to go back over.
      return { ...session, git: publishPages(session.git) }
    case "next":
      return { ...session, past: remember(session), step: session.step + 1, isStepDone: false, editing: null }
    case "back": {
      const last = session.past.at(-1)
      return last ? { ...last, past: session.past.slice(0, -1), selected: null, editing: null } : session
    }
    case "select":
      return { ...session, selected: action.id === session.selected ? null : action.id }
    case "reset":
      return startSession(action.lesson)
  }
}
