// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

vi.hoisted(() => {
  process.env.API_URL = "http://gateway.test"
})

import { renewSession, retireSession } from "./renew-session"

const incoming = new Headers()
const fetchMock = vi.fn<typeof fetch>()

/** Same rule as the gateway: a refresh token works exactly once. */
function singleUseGateway(initial: string) {
  let stored = initial
  let n = 0
  fetchMock.mockImplementation(async (_url, init) => {
    const { refreshToken } = JSON.parse(String(init?.body))
    if (refreshToken !== stored) return new Response("{}", { status: 401 })
    stored = `${initial}-${++n}`
    return Response.json({ accessToken: `access-${n}`, refreshToken: stored })
  })
}

beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal("fetch", fetchMock)
  fetchMock.mockReset()
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe("renewSession", () => {
  it("renews once for concurrent requests and answers them all", async () => {
    singleUseGateway("burst")
    const results = await Promise.all(
      Array.from({ length: 7 }, () => renewSession("burst", incoming))
    )
    expect(fetchMock).toHaveBeenCalledTimes(1)
    for (const result of results) {
      expect(result).toEqual({
        status: "renewed",
        tokens: { accessToken: "access-1", refreshToken: "burst-1" },
      })
    }
  })

  it("still answers the old token shortly after, if the response was lost", async () => {
    singleUseGateway("lost")
    const first = await renewSession("lost", incoming)
    vi.advanceTimersByTime(30_000)
    expect(await renewSession("lost", incoming)).toEqual(first)

    vi.advanceTimersByTime(31_000)
    expect(await renewSession("lost", incoming)).toEqual({ status: "ended" })
  })

  it("keeps different sessions apart", async () => {
    singleUseGateway("mine")
    await renewSession("mine", incoming)
    expect(await renewSession("theirs", incoming)).toEqual({ status: "ended" })
  })

  it.each([429, 500, 503])(
    "treats %i as unavailable and asks again next time",
    async (status) => {
      const token = `busy-${status}`
      fetchMock.mockResolvedValueOnce(new Response("{}", { status }))
      expect(await renewSession(token, incoming)).toEqual({
        status: "unavailable",
      })
      singleUseGateway(token)
      expect((await renewSession(token, incoming)).status).toBe("renewed")
    }
  )

  it("treats an unreachable gateway as unavailable", async () => {
    fetchMock.mockRejectedValue(new Error("ECONNREFUSED"))
    expect(await renewSession("offline", incoming)).toEqual({
      status: "unavailable",
    })
  })
})

describe("retireSession", () => {
  it("returns the token that replaced a lost one and stops handing it out", async () => {
    singleUseGateway("bye")
    await renewSession("bye", incoming)
    expect(await retireSession("bye")).toBe("bye-1")
    expect(await renewSession("bye", incoming)).toEqual({ status: "ended" })
  })

  it("returns the token itself when it was never renewed", async () => {
    expect(await retireSession("plain")).toBe("plain")
  })
})
