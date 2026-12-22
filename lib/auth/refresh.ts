import "server-only"

import { headers } from "next/headers"
import { renewSession, type TRenewal } from "@/lib/auth/renew-session"
import {
  getRefreshToken,
  markSessionEnded,
  setSessionCookies,
} from "@/lib/auth/session"

/**
 * Renews the session from a route handler and records the outcome in the
 * browser's cookies: the new pair on success, the ended marker if the session
 * is over, nothing if the gateway couldn't answer.
 */
export async function refreshSession(): Promise<TRenewal> {
  const refreshToken = await getRefreshToken()
  if (!refreshToken) return { status: "ended" }

  const renewal = await renewSession(refreshToken, await headers())
  if (renewal.status === "renewed") await setSessionCookies(renewal.tokens)
  if (renewal.status === "ended") await markSessionEnded(refreshToken)
  return renewal
}
