import { act, fireEvent, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { NextIntlClientProvider } from "next-intl"
import type { ReactNode } from "react"
import { describe, expect, it, vi } from "vitest"
import { LessonContent } from "@/components/learn/lesson-content"
import en from "@/language/en.json"

const wrap = (ui: ReactNode) => render(<NextIntlClientProvider locale="en" messages={en}>{ui}</NextIntlClientProvider>)
const show = (lesson: object) => wrap(<LessonContent content={`## A\n\n\`\`\`git-live\n${JSON.stringify(lesson)}\n\`\`\``} />)
/** A step's button comes before a shortcut with the same command. */
const click = (name: string | RegExp) => userEvent.click(screen.getAllByRole("button", { name })[0])
const lane = (name: RegExp) => within(screen.getByRole("group", { name }))
const type = async (command: string) => userEvent.type(screen.getByLabelText("Command"), `${command.replace(/[[{]/g, "$&$&")}{Enter}`)

const lesson = {
  files: { "index.html": "<h1>One</h1>" },
  setup: ["git init"],
  preview: true,
  steps: [
    { text: "Add `index.html`.", run: "git add index.html", then: "It is ready." },
    { text: "Save it.", run: 'git commit -m "First"', then: "Saved." },
    { text: "Change the title.", write: { "index.html": "<h1>Two</h1>" }, then: "Changed." },
  ],
}

describe("GitPlayground", () => {
  it("walks through the steps, moving the file from place to place", async () => {
    show(lesson)
    expect(lane(/staging area/).queryByText("index.html")).toBeNull()
    await click("git add index.html")
    expect(screen.getByText("It is ready.")).toBeInTheDocument()
    expect(lane(/staging area/).getByText("index.html")).toBeInTheDocument()
    await click("Next")
    await click('git commit -m "First"')
    expect(lane(/staging area/).queryByText("index.html")).toBeNull()
    expect(lane(/commits/).getByText("First")).toBeInTheDocument()
    await click("Next")
    await click("Make this change")
    expect(lane(/working folder/).getByText("Changed")).toBeInTheDocument()
    await click("Next")
    expect(screen.getByText(/All steps done/)).toBeInTheDocument()
  })

  it("shows the website as it was at a commit, in a frame that may do nothing", async () => {
    show({ ...lesson, setup: ["git init", "git add .", 'git commit -m "First"', 'echo "<h1>Two</h1>" > index.html'], steps: [] })
    const frame = screen.getByTitle("Website")
    expect(frame.getAttribute("sandbox")).toBe("")
    expect(frame.getAttribute("srcdoc")).toContain("<h1>Two</h1>")
    await click(/First/)
    expect(frame.getAttribute("srcdoc")).toContain("<h1>One</h1>")
    expect(screen.getByTestId("git-commit")).toHaveTextContent("+<h1>One</h1>")
  })

  it("runs typed commands, and goes back one moment at a time", async () => {
    show({ ...lesson, steps: [] })
    await type("git status -s")
    expect(screen.getByRole("log")).toHaveTextContent("?? index.html")
    await type("git add .")
    expect(lane(/staging area/).getByText("index.html")).toBeInTheDocument()
    await click("Back")
    expect(lane(/staging area/).queryByText("index.html")).toBeNull()
    expect(screen.getByRole("log")).toHaveTextContent("?? index.html")
    await click("Start again")
    expect(screen.getByRole("log")).not.toHaveTextContent("??")
    expect(screen.getByRole("button", { name: "Back" })).toBeDisabled()
  })

  it("undoes a whole edit at once", async () => {
    show({ ...lesson, setup: ["git init", "git add .", 'git commit -m "First"'], steps: [] })
    await click(/^index.html/)
    const editor = screen.getByLabelText("Edit index.html")
    fireEvent.change(editor, { target: { value: "a" } })
    fireEvent.change(editor, { target: { value: "ab" } })
    expect(lane(/working folder/).getByText("Changed")).toBeInTheDocument()
    await click("Back")
    expect(screen.getByLabelText("Edit index.html")).toHaveValue("<h1>One</h1>")
  })

  it("has steps that only explain, and setups with files", async () => {
    show({ setup: ["git init", { "a.txt": "a" }, "git add .", 'git commit -m "Has a"'], steps: [{ text: "Look at the history." }] })
    expect(lane(/commits/).getByText("Has a")).toBeInTheDocument()
    expect(screen.getByText("Look at the history.")).toBeInTheDocument()
    await click("Next")
    expect(screen.getByText(/All steps done/)).toBeInTheDocument()
  })

  it("shows commits arriving on GitHub, and coming back from it", async () => {
    show({
      files: { "a.txt": "a" },
      setup: ["git init", "git add .", 'git commit -m "First"', "git remote add origin https://github.com/your-name/my-website.git"],
      gitHub: true,
      steps: [
        { text: "Send it.", run: "git push -u origin main" },
        { text: "A friend edits.", gitHub: { write: { "b.txt": "b" }, message: "From Dara" } },
        { text: "Get it.", run: "git pull" },
      ],
    })
    expect(lane(/github.com/).queryByText("First")).toBeNull()
    await click("Create a repository on GitHub")
    await click("git push -u origin main")
    expect(lane(/^GitHub/).getByText("First")).toBeInTheDocument()
    expect(lane(/commits/).getByText("origin/main")).toBeInTheDocument()
    await click("Next")
    await click("Make this change on GitHub")
    expect(lane(/^GitHub/).getByText("From Dara")).toBeInTheDocument()
    expect(lane(/commits/).queryByText("From Dara")).toBeNull()
    await click("Next")
    await click("git pull")
    expect(lane(/commits/).getByText("From Dara")).toBeInTheDocument()
    expect(lane(/working folder/).getByText("b.txt")).toBeInTheDocument()
  })

  it("shows the README without loading or opening anything in it", () => {
    show({ files: { "README.md": '# My site\n\n[link](https://example.com) ![Home](https://example.com/a.png)\n\n<img src=x onerror="alert(1)">' }, readme: true })
    const readme = screen.getByTestId("git-readme")
    expect(within(readme).getByRole("heading", { name: "My site" })).toBeInTheDocument()
    expect(readme).toHaveTextContent("Picture: Home")
    expect(readme.querySelector("a, img, script")).toBeNull()
  })

  it("publishes a while after each push, and shows what breaks online", async () => {
    vi.useFakeTimers()
    try {
      const page = (title: string) => `<h1>${title}</h1><img src="images/Dog.svg" alt="Dog">`
      show({
        files: { "index.html": page("One"), "images/dog.svg": "<svg/>" },
        setup: ["git init", "git add .", 'git commit -m "First"', { gitHub: "create" }, "git remote add origin https://github.com/your-name/my-website.git", "git push -u origin main"],
        gitHub: true,
        site: true,
      })
      const online = () => screen.getByRole("group", { name: "On the internet" })
      const press = (name: string) => fireEvent.click(screen.getAllByRole("button", { name })[0])
      const enter = (command: string) => {
        fireEvent.change(screen.getByLabelText("Command"), { target: { value: command } })
        fireEvent.submit(screen.getByLabelText("Command").closest("form")!)
      }
      expect(online()).toHaveTextContent("Nobody can open this address")
      press("Turn on GitHub Pages")
      expect(online()).toHaveTextContent("GitHub is publishing")
      act(() => { vi.advanceTimersByTime(3000) })
      expect(online()).toHaveTextContent("Live")
      expect(within(online()).getByTitle("On the internet").getAttribute("srcdoc")).toContain("<h1>One</h1>")
      expect(online()).toHaveTextContent("404 images/Dog.svg")
      expect(screen.getByRole("group", { name: "On your computer" })).not.toHaveTextContent("404")

      enter('echo "<h1>Two</h1>" > index.html')
      enter('git commit -am "Second"')
      expect(online()).toHaveTextContent("Live")
      enter("git push")
      expect(online()).toHaveTextContent("GitHub is publishing")
      expect(within(online()).getByTitle("On the internet").getAttribute("srcdoc")).toContain("<h1>One</h1>")
      act(() => { vi.advanceTimersByTime(3000) })
      expect(within(online()).getByTitle("On the internet").getAttribute("srcdoc")).toContain("<h1>Two</h1>")
    } finally {
      vi.useRealTimers()
    }
  })

  it("lets the student decide a conflict", async () => {
    show({
      files: { "a.txt": "one" },
      setup: ["git init", "git add .", 'git commit -m "First"', "git switch -c red", { "a.txt": "red" }, 'git commit -am "Red"', "git switch main", { "a.txt": "blue" }, 'git commit -am "Blue"'],
    })
    await type("git merge red")
    expect(lane(/working folder/).getByText("Conflict")).toBeInTheDocument()
    expect(within(screen.getByRole("group", { name: "Yours" })).getByText("blue")).toBeInTheDocument()
    await userEvent.click(within(screen.getByRole("group", { name: "Theirs" })).getByRole("button", { name: "Keep this one" }))
    expect(screen.queryByTestId("git-conflict")).toBeNull()
    await type("git add .")
    await type("git commit --no-edit")
    expect(lane(/commits/).getByText("Merge branch 'red'")).toBeInTheDocument()
    expect(document.querySelectorAll("[data-column='1']")).toHaveLength(1)
  })

  it("opens, discusses and merges a pull request", async () => {
    show({
      files: { "a.txt": "one" },
      setup: ["git init", "git add .", 'git commit -m "First"', { gitHub: "create" }, "git remote add origin https://github.com/your-name/my-website.git", "git push -u origin main", "git switch -c red", { "a.txt": "red" }, 'git commit -am "Red"', "git push -u origin red"],
      gitHub: true,
      pulls: true,
      steps: [{ text: "Wait for Dara.", gitHub: { comment: "Lovely" }, then: "Merge it." }],
    })
    const pulls = () => within(screen.getByRole("group", { name: "Pull requests" }))
    await click("Open a pull request for red")
    expect(pulls().getByText("red → main")).toBeInTheDocument()
    expect(pulls().getByRole("group", { name: "Files changed" })).toHaveTextContent("+red")
    await click("Read the review")
    expect(pulls().getByText(/Lovely/)).toBeInTheDocument()
    await click("Merge pull request")
    expect(pulls().getByText("Merged")).toBeInTheDocument()
    expect(lane(/^GitHub/).getByText("Merge pull request #1 from your-name/red")).toBeInTheDocument()
    expect(lane(/commits/).queryByText(/Merge pull request/)).toBeNull()
  })

  it("shows a broken block as plain code", () => {
    wrap(<LessonContent content={"## A\n\n```git-live\n{ nope\n```"} />)
    expect(screen.getByText("{ nope")).toBeInTheDocument()
    expect(document.querySelector("[data-git-playground]")).toBeNull()
  })
})
