import "server-only"

import { refreshSession } from "@/lib/auth/refresh"
import { getAccessToken } from "@/lib/auth/session"
import { isAccessTokenLive } from "@/lib/auth/token-expiry"

/**
 * Sends a gateway request as the current learner, renewing an expired session
 * once if needed. Shared by the public and admin proxies.
 *
 * If the session can't be renewed the request is repeated as a guest, because
 * the gateway answers 401 to an expired token even on endpoints anyone may
 * read. Only an endpoint that really needs a session then fails: 401 if the
 * session is over, 503 if it couldn't be checked — so a hiccup isn't reported
 * to the learner as being signed out.
 */
export async function sendWithSession(
  send: (accessToken: string | null) => Promise<Response>
): Promise<Response> {
  const token = await getAccessToken()
  const res = await send(token)

  /* A 401 on a still-live token is the endpoint's own answer (e.g. a wrong
     password) — pass it through instead of refreshing and asking again. */
  if (res.status !== 401 || isAccessTokenLive(token)) return res

  const renewal = await refreshSession()
  if (renewal.status === "renewed") return send(renewal.tokens.accessToken)

  const asGuest = token ? await send(null) : res
  if (asGuest.status !== 401) return asGuest

  return renewal.status === "ended"
    ? Response.json({ message: "Session expired" }, { status: 401 })
    : Response.json(
        { message: "Cannot reach the server. Please try again." },
        { status: 503 }
      )
}
