// @vitest-environment node
import { NextRequest } from "next/server"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import {
  ACCESS_COOKIE,
  ENDED_COOKIE,
  REFRESH_COOKIE,
} from "@/lib/auth/cookie-names"
import { refreshTokenId } from "@/lib/auth/ended-session"

const { jar } = vi.hoisted(() => {
  process.env.API_URL = "http://gateway.test"
  return { jar: new Map<string, string>() }
})

vi.mock("server-only", () => ({}))
vi.mock("next/headers", () => ({
  headers: async () => new Headers(),
  cookies: async () => ({
    get: (name: string) =>
      jar.has(name) ? { name, value: jar.get(name) } : undefined,
    set: (name: string, value: string) => void jar.set(name, value),
    delete: (name: string) => void jar.delete(name),
  }),
}))

import { GET } from "./route"

const jwt = (id: string, expInSeconds: number) =>
  [
    "h",
    Buffer.from(
      JSON.stringify({ id, exp: Math.floor(Date.now() / 1000) + expInSeconds })
    ).toString("base64url"),
    "s",
  ].join(".")

const expired = jwt("old", -60)
const renewed = jwt("new", 600)

/** What /auth/refresh answers; everything else follows the real guards. */
let refresh: () => Response
const fetchMock = vi.fn<typeof fetch>(async (input, init) => {
  const path = new URL(String(input)).pathname
  if (path === "/auth/refresh") return refresh()
  const auth = new Headers(init?.headers).get("authorization")
  if (auth && auth !== `Bearer ${renewed}`) {
    return Response.json({ message: "Invalid token" }, { status: 401 })
  }
  if (!auth && !path.startsWith("/course/")) {
    return Response.json({ message: "Token required" }, { status: 401 })
  }
  return Response.json({ as: auth ? "learner" : "guest" })
})
const refreshCalls = () =>
  fetchMock.mock.calls.filter(([url]) => String(url).endsWith("/auth/refresh"))

const get = (path: string) =>
  GET(new NextRequest(`http://localhost:3000/api/proxy/${path}`), {
    params: Promise.resolve({ path: path.split("/") }),
  })

let n = 0
let refreshToken: string

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock)
  fetchMock.mockClear()
  refreshToken = `refresh-${++n}`
  jar.clear()
  jar.set(ACCESS_COOKIE, expired)
  jar.set(REFRESH_COOKIE, refreshToken)
})
afterEach(() => vi.unstubAllGlobals())

describe("API proxy with an expired access token", () => {
  it("renews once and every concurrent request succeeds", async () => {
    let used = false
    refresh = () => {
      if (used) return new Response("{}", { status: 401 })
      used = true
      return Response.json({ accessToken: renewed, refreshToken: "next" })
    }
    const responses = await Promise.all(
      ["user/me", "enrollment", "badge", "course/slug/html"].map(get)
    )
    expect(responses.map((r) => r.status)).toEqual([200, 200, 200, 200])
    expect(refreshCalls()).toHaveLength(1)
    expect(jar.get(REFRESH_COOKIE)).toBe("next")
  })

  it("serves public data as a guest and marks a dead session", async () => {
    refresh = () => new Response("{}", { status: 401 })
    const res = await get("course/slug/html")
    expect(await res.json()).toEqual({ as: "guest" })
    expect(jar.get(ENDED_COOKIE)).toBe(refreshTokenId(refreshToken))

    expect((await get("user/me")).status).toBe(401)
    expect(refreshCalls()).toHaveLength(1)
  })

  it("reports a rate-limited renewal as 503 and keeps the session", async () => {
    refresh = () => new Response("{}", { status: 429 })
    expect((await get("user/me")).status).toBe(503)
    expect((await get("course/slug/html")).status).toBe(200)
    expect(jar.get(REFRESH_COOKIE)).toBe(refreshToken)
    expect(jar.has(ENDED_COOKIE)).toBe(false)
  })
})
