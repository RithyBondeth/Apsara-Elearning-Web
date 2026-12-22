import { proxyIdentityHeaders } from "@/lib/api/proxy-headers"
import { refreshTokenId } from "@/lib/auth/ended-session"

/**
 * Rotates a refresh token with the gateway — the single place that does so, for
 * both middleware and the route handlers. It takes the token and returns the
 * outcome; writing cookies is the caller's job, since the two do it differently.
 *
 * A refresh token works exactly once, but a page fires several requests at once
 * and they all carry the same one. So callers presenting the same token share
 * one gateway call, and its answer is kept for a short while afterwards. The
 * second part matters as much as the first: if the learner navigates away, the
 * browser drops the response carrying the new cookies and comes back with the
 * old token. Without the kept answer that would end the session.
 *
 * The memory is per server process. Requests landing on different instances can
 * still race; `ended-session.ts` keeps the loser from harming the winner.
 */
const GATEWAY_URL = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL

const KEEP_ANSWER_MS = 60_000
const GATEWAY_TIMEOUT_MS = 10_000

export interface IRenewedSession {
  accessToken: string
  refreshToken: string
}

export type TRenewal =
  | { status: "renewed"; tokens: IRenewedSession }
  /** The gateway rejected the token: only signing in again helps. */
  | { status: "ended" }
  /** Rate-limited, down or unreachable: the session may well be fine. */
  | { status: "unavailable" }

interface IEntry {
  result: Promise<TRenewal>
  /** Infinity while the gateway call is still running. */
  expiresAt: number
}

/* On globalThis because middleware and route handlers are bundled separately
   and would otherwise each get their own copy of this module's state. */
const store = globalThis as typeof globalThis & {
  __apsaraRenewals?: Map<string, IEntry>
}
const renewals = (store.__apsaraRenewals ??= new Map<string, IEntry>())

type TIncomingHeaders = { get(name: string): string | null }

export function renewSession(
  refreshToken: string,
  incoming: TIncomingHeaders
): Promise<TRenewal> {
  const now = Date.now()
  for (const [id, entry] of renewals) {
    if (entry.expiresAt <= now) renewals.delete(id)
  }

  const id = refreshTokenId(refreshToken)
  const existing = renewals.get(id)
  if (existing) return existing.result

  const entry: IEntry = {
    result: rotate(refreshToken, incoming),
    expiresAt: Infinity,
  }
  renewals.set(id, entry)
  void entry.result.then(({ status }) => {
    if (status !== "unavailable") {
      entry.expiresAt = Date.now() + KEEP_ANSWER_MS
    } else if (renewals.get(id) === entry) {
      /* Not an answer about the token, so the next request may ask again. */
      renewals.delete(id)
    }
  })
  return entry.result
}

/**
 * For sign-out: returns the token the gateway currently holds — a newer one
 * than the browser's if the renewal response never reached it — and makes sure
 * a late request can't be handed the signed-out session's tokens.
 */
export async function retireSession(refreshToken: string): Promise<string> {
  const id = refreshTokenId(refreshToken)
  const renewal = await renewals.get(id)?.result
  renewals.set(id, {
    result: Promise.resolve({ status: "ended" }),
    expiresAt: Date.now() + KEEP_ANSWER_MS,
  })
  return renewal?.status === "renewed"
    ? renewal.tokens.refreshToken
    : refreshToken
}

/** Never rejects: every failure is one of the outcomes above. */
async function rotate(
  refreshToken: string,
  incoming: TIncomingHeaders
): Promise<TRenewal> {
  if (!GATEWAY_URL) return { status: "unavailable" }
  try {
    const res = await fetch(`${GATEWAY_URL}/auth/refresh`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(await proxyIdentityHeaders(incoming)),
      },
      body: JSON.stringify({ refreshToken }),
      cache: "no-store",
      signal: AbortSignal.timeout(GATEWAY_TIMEOUT_MS),
    })
    /* 400 is a cookie too malformed to be a token at all. */
    if (res.status === 401 || res.status === 400) return { status: "ended" }
    if (!res.ok) return { status: "unavailable" }

    const data = (await res.json()) as Partial<IRenewedSession>
    return data.accessToken && data.refreshToken
      ? {
          status: "renewed",
          tokens: {
            accessToken: data.accessToken,
            refreshToken: data.refreshToken,
          },
        }
      : { status: "unavailable" }
  } catch {
    return { status: "unavailable" }
  }
}
