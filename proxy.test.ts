// @vitest-environment node
import { NextRequest } from "next/server"
import { beforeEach, describe, expect, it, vi } from "vitest"
import {
  ACCESS_COOKIE,
  ENDED_COOKIE,
  REFRESH_COOKIE,
} from "@/lib/auth/cookie-names"
import { refreshTokenId } from "@/lib/auth/ended-session"

const renewSession = vi.fn()
vi.mock("@/lib/auth/renew-session", () => ({
  renewSession: (...args: unknown[]) => renewSession(...args),
}))

import { proxy } from "./proxy"

const jwt = (expInSeconds: number) =>
  [
    "h",
    Buffer.from(
      JSON.stringify({ exp: Math.floor(Date.now() / 1000) + expInSeconds })
    ).toString("base64url"),
    "s",
  ].join(".")

function request(
  path: string,
  cookies: Record<string, string>,
  headers: Record<string, string> = {}
) {
  return new NextRequest(`http://localhost:3000${path}`, {
    headers: {
      ...headers,
      cookie: Object.entries(cookies)
        .map(([k, v]) => `${k}=${v}`)
        .join("; "),
    },
  })
}

const renewedWith = (accessToken: string, refreshToken: string) => ({
  status: "renewed",
  tokens: { accessToken, refreshToken },
})

beforeEach(() => renewSession.mockReset())

describe("proxy session renewal", () => {
  it("renews an expired access token before an admin page renders", async () => {
    renewSession.mockResolvedValue(
      renewedWith("new-access", "new-refresh")
    )

    const res = await proxy(
      request("/admin/users", {
        [ACCESS_COOKIE]: jwt(-60),
        [REFRESH_COOKIE]: "old-refresh",
      })
    )

    expect(renewSession).toHaveBeenCalledWith("old-refresh", expect.anything())
    // Persisted in the browser…
    expect(res.cookies.get(ACCESS_COOKIE)?.value).toBe("new-access")
    expect(res.cookies.get(REFRESH_COOKIE)?.value).toBe("new-refresh")
    expect(res.cookies.get(ACCESS_COOKIE)).toMatchObject({
      httpOnly: true,
      path: "/",
    })
    // …and forwarded to this request's server render.
    expect(res.headers.get("x-middleware-request-cookie")).toContain(
      `${ACCESS_COOKIE}=new-access`
    )
  })

  it("also renews when the access cookie is gone but the session isn't", async () => {
    renewSession.mockResolvedValue(renewedWith("a", "r"))
    await proxy(request("/dashboard", { [REFRESH_COOKIE]: "old-refresh" }))
    expect(renewSession).toHaveBeenCalled()
  })

  it("leaves a live access token alone", async () => {
    const res = await proxy(
      request("/admin/users", {
        [ACCESS_COOKIE]: jwt(600),
        [REFRESH_COOKIE]: "r",
      })
    )
    expect(renewSession).not.toHaveBeenCalled()
    expect(res.cookies.get(ACCESS_COOKIE)).toBeUndefined()
  })

  it("doesn't renew on prefetches or API routes", async () => {
    const expired = { [ACCESS_COOKIE]: jwt(-60), [REFRESH_COOKIE]: "r" }
    await proxy(
      request("/admin/users", expired, { "next-router-prefetch": "1" })
    )
    await proxy(request("/api/proxy/user/me", expired))
    expect(renewSession).not.toHaveBeenCalled()
  })

  it("carries on unchanged when the gateway cannot answer", async () => {
    renewSession.mockResolvedValue({ status: "unavailable" })
    const res = await proxy(
      request("/admin/users", {
        [ACCESS_COOKIE]: jwt(-60),
        [REFRESH_COOKIE]: "r",
      })
    )
    expect(res.cookies.get(ACCESS_COOKIE)).toBeUndefined()
    expect(res.headers.get("location")).toBeNull()
  })

  it("still sends visitors without a session to login", async () => {
    const res = await proxy(request("/admin/users", {}))
    expect(res.headers.get("location")).toBe(
      "http://localhost:3000/login?next=%2Fadmin%2Fusers"
    )
    expect(renewSession).not.toHaveBeenCalled()
  })
})

describe("proxy with a session the gateway rejects", () => {
  const dead = { [ACCESS_COOKIE]: jwt(-60), [REFRESH_COOKIE]: "dead" }
  const marked = { ...dead, [ENDED_COOKIE]: refreshTokenId("dead") }

  beforeEach(() => renewSession.mockResolvedValue({ status: "ended" }))

  it("opens the login form instead of redirecting to the dashboard", async () => {
    const res = await proxy(request("/login", dead))
    expect(res.headers.get("location")).toBeNull()
    expect(res.cookies.get(ENDED_COOKIE)?.value).toBe(refreshTokenId("dead"))
  })

  it("renders public pages as a guest", async () => {
    const res = await proxy(request("/courses/html", dead))
    expect(res.headers.get("location")).toBeNull()
    expect(res.headers.get("x-middleware-request-cookie") ?? "").not.toContain(
      REFRESH_COOKIE
    )
  })

  it("sends protected pages to login", async () => {
    const res = await proxy(request("/dashboard", dead))
    expect(res.headers.get("location")).toBe(
      "http://localhost:3000/login?next=%2Fdashboard"
    )
  })

  it("only marks the rejected token, so a newer one can't be deleted", async () => {
    const res = await proxy(request("/courses", dead))
    expect(res.cookies.get(REFRESH_COOKIE)).toBeUndefined()
    expect(res.cookies.get(ACCESS_COOKIE)).toBeUndefined()

    renewSession.mockResolvedValue(renewedWith("a", "r"))
    const newer = await proxy(
      request("/dashboard", { ...marked, [REFRESH_COOKIE]: "newer" })
    )
    expect(newer.headers.get("location")).toBeNull()
    expect(newer.cookies.get(ACCESS_COOKIE)?.value).toBe("a")
  })

  it("deletes the leftovers on the next page load, without asking again", async () => {
    const res = await proxy(request("/login", marked))
    expect(renewSession).not.toHaveBeenCalled()
    for (const name of [ACCESS_COOKIE, REFRESH_COOKIE, ENDED_COOKIE]) {
      expect(res.cookies.get(name)).toMatchObject({ value: "", maxAge: 0 })
    }
  })

  it("doesn't delete cookies on a prefetch, which may overlap a login", async () => {
    const res = await proxy(
      request("/register", marked, { "next-router-prefetch": "1" })
    )
    expect(res.cookies.get(REFRESH_COOKIE)).toBeUndefined()
  })
})

describe("proxy on auth pages", () => {
  it("skips the login form for a live or renewed session", async () => {
    const dashboard = "http://localhost:3000/dashboard"
    const live = await proxy(
      request("/login", { [ACCESS_COOKIE]: jwt(600), [REFRESH_COOKIE]: "r" })
    )
    expect(live.headers.get("location")).toBe(dashboard)

    renewSession.mockResolvedValue(renewedWith("a", "r2"))
    const renewed = await proxy(request("/login", { [REFRESH_COOKIE]: "r" }))
    expect(renewed.headers.get("location")).toBe(dashboard)
    expect(renewed.cookies.get(REFRESH_COOKIE)?.value).toBe("r2")
  })

  it("shows the form but keeps the cookies when renewal can't be checked", async () => {
    renewSession.mockResolvedValue({ status: "unavailable" })
    const res = await proxy(request("/login", { [REFRESH_COOKIE]: "r" }))
    expect(res.headers.get("location")).toBeNull()
    expect(res.cookies.getAll()).toEqual([])
  })
})
