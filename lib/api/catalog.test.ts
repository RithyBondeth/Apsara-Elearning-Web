import { afterEach, expect, it, vi } from "vitest"
import { findCourseBySlug } from "./catalog"

afterEach(() => vi.unstubAllGlobals())

const answer = (status: number) =>
  vi.stubGlobal("fetch", async () => Response.json({ message: "x" }, { status }))

it("findCourseBySlug is null only for a real 404", async () => {
  answer(404)
  await expect(findCourseBySlug("html")).resolves.toBeNull()
  answer(503)
  await expect(findCourseBySlug("html")).rejects.toMatchObject({ status: 503 })
})
