import { createHash } from "node:crypto"

/**
 * How a dead session is retired without signing out a live one.
 *
 * When the gateway rejects a refresh token, deleting the cookies on the spot is
 * unsafe: another request may have just renewed the session, and a deletion
 * arriving after its response would wipe the new tokens. Instead the response
 * sets ENDED_COOKIE to an id of the one token that was rejected. A browser
 * still holding that token is a guest from then on; a browser that has since
 * received a newer token no longer matches, so the marker has no effect.
 * `proxy.ts` deletes the leftovers on the next page load.
 */
export function refreshTokenId(refreshToken: string): string {
  return createHash("sha256").update(refreshToken).digest("base64url")
}

export function isEndedSession(
  refreshToken: string,
  endedCookie: string | null | undefined
): boolean {
  return Boolean(endedCookie) && endedCookie === refreshTokenId(refreshToken)
}
