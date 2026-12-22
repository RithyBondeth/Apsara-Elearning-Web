import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { NextIntlClientProvider } from "next-intl"
import { Component, type ReactNode } from "react"
import { beforeEach, describe, expect, it, vi } from "vitest"
import messages from "@/language/en.json"
import { ApiError } from "@/lib/api/client"

const { getCourseBySlug } = vi.hoisted(() => ({ getCourseBySlug: vi.fn() }))

vi.mock("next/navigation", () => ({
  useParams: () => ({ slug: "html" }),
  useRouter: () => ({ push: vi.fn() }),
  notFound: () => {
    throw new Error("NOT_FOUND")
  },
}))
vi.mock("@/lib/api/catalog", () => ({
  getCourseBySlug,
  getCourseStructure: vi.fn(async () => []),
  getGradeLevels: vi.fn(async () => []),
}))
vi.mock("@/components/utils/app-shell", () => ({
  AppShell: ({ children }: { children: ReactNode }) => <div>{children}</div>,
}))
vi.mock("@/components/course/course-ratings", () => ({
  CourseRatings: () => null,
}))

import CourseDetailPage from "./page"

class Boundary extends Component<{ children: ReactNode }> {
  state = { message: "" }
  static getDerivedStateFromError(error: Error) {
    return { message: error.message }
  }
  render() {
    return this.state.message || this.props.children
  }
}

const renderPage = () =>
  render(
    <NextIntlClientProvider locale="en" messages={messages}>
      <Boundary>
        <CourseDetailPage />
      </Boundary>
    </NextIntlClientProvider>
  )

/* Braces matter: Vitest calls a returned function as the cleanup hook. */
beforeEach(() => {
  getCourseBySlug.mockReset()
})

describe("course page load failures", () => {
  it("shows not-found for a real 404", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {})
    getCourseBySlug.mockRejectedValue(new ApiError(404, "Course not found"))
    renderPage()
    expect(await screen.findByText("NOT_FOUND")).toBeInTheDocument()
  })

  it.each([
    ["an expired session", new ApiError(401, "Session expired")],
    ["a server error", new ApiError(503, "Unavailable")],
    ["a network failure", new TypeError("Failed to fetch")],
  ])("offers a retry after %s", async (_name, error) => {
    getCourseBySlug.mockRejectedValueOnce(error)
    getCourseBySlug.mockResolvedValue({
      id: "c1",
      slug: "html",
      title: "HTML basics",
      programType: "programming",
      level: "beginner",
    })
    renderPage()
    expect(await screen.findByRole("alert")).toHaveTextContent(
      messages.courseDetail.loadError
    )
    await userEvent.click(screen.getByRole("button", { name: "Retry" }))
    expect(
      await screen.findByRole("heading", { name: "HTML basics" })
    ).toBeInTheDocument()
  })
})
