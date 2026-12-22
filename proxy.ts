import { NextResponse, type NextRequest } from "next/server"

import {
  ACCESS_COOKIE,
  ENDED_COOKIE,
  REFRESH_COOKIE,
} from "@/lib/auth/cookie-names"
import {
  ACCESS_MAX_AGE,
  REFRESH_MAX_AGE,
  SESSION_COOKIE_BASE,
} from "@/lib/auth/cookie-options"
import { isEndedSession, refreshTokenId } from "@/lib/auth/ended-session"
import { NEXT_PARAM } from "@/lib/auth/next-param"
import { renewSession, type IRenewedSession } from "@/lib/auth/renew-session"
import { isAccessTokenLive } from "@/lib/auth/token-expiry"

/**
 * Routing-level session gating.
 *
 * The refresh cookie (7d) is the session signal rather than the access cookie
 * (1d), so a user with an expired access token still counts as signed in. That
 * token is renewed here before the page renders, which also tells us when the
 * session is really over — then the visitor is a guest, not a learner stuck
 * between a page that rejects them and a login form they can't open.
 *
 * No signature is verified. That is deliberate: the proxy decides *where to send
 * someone*, while real authorization is enforced by the gateway's JwtAuthGuard on
 * every request. Forging a cookie here buys you a redirect, not data.
 */

/**
 * Routes that require a session. Prefix-matched.
 *
 * `/tutor` belongs here because every endpoint behind it is guarded by the
 * gateway's JwtAuthGuard — without the redirect an anonymous visitor gets a
 * signed-in-looking page that 401s on every request instead of a login prompt.
 * Same for `/certificates`, which lists the learner's own.
 *
 * `/verify` is deliberately absent: verifying a certificate is public, because
 * the person checking one is usually not a learner at all.
 *
 * `/admin` only gets the session check here — being an admin is not knowable
 * from a cookie. `app/admin/layout.tsx` resolves the actual admin claim from
 * `/user/me` server-side, and the gateway's `AdminGuard` is what enforces it.
 */
const PROTECTED = [
  "/dashboard",
  "/learn",
  "/profile",
  "/tutor",
  "/certificates",
  "/leaderboard",
  "/activity",
  "/billing",
  "/admin",
]

/**
 * Routes a signed-in user has no reason to see. `/verify-email` is deliberately
 * absent: a signed-in-but-unverified user still needs to reach it.
 */
const AUTH_ROUTES = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
]

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  /* Cookie-authenticated mutations must originate from this exact origin.
     SameSite=Lax is a strong baseline, but sibling subdomains are still
     considered same-site by browsers and therefore need an origin check. */
  const isSessionMutation =
    request.method !== "GET" &&
    request.method !== "HEAD" &&
    (pathname.startsWith("/api/auth/") ||
      pathname.startsWith("/api/proxy/") ||
      pathname.startsWith("/api/admin/"))

  if (isSessionMutation) {
    const origin = request.headers.get("origin")
    const allowMissingOrigin = process.env.NODE_ENV !== "production" && !origin
    const configuredOrigin = process.env.APP_ORIGIN?.replace(/\/$/, "")
    const host =
      request.headers.get("x-forwarded-host") ?? request.headers.get("host")
    const protocol =
      request.headers.get("x-forwarded-proto") ??
      request.nextUrl.protocol.replace(":", "")
    const expectedOrigin =
      configuredOrigin ?? (host ? `${protocol}://${host}` : request.nextUrl.origin)

    if (!allowMissingOrigin && origin !== expectedOrigin) {
      return NextResponse.json(
        { message: "Invalid request origin" },
        { status: 403 }
      )
    }
  }

  /* API routes renew for themselves, once the gateway says they need to. */
  if (pathname.startsWith("/api/")) return NextResponse.next()

  const session = await resolveSession(request)

  if (PROTECTED.some((p) => pathname.startsWith(p)) && session.state === "guest") {
    const loginUrl = new URL("/login", request.url)
    /* Preserve the destination so login can return the user to it. */
    loginUrl.searchParams.set(NEXT_PARAM, pathname)
    return withSessionCookies(NextResponse.redirect(loginUrl), session)
  }

  /* Only a session known to work skips the login form. If it couldn't be
     confirmed, the form is the learner's way out. */
  if (
    AUTH_ROUTES.some((p) => pathname.startsWith(p)) &&
    session.state === "active"
  ) {
    return withSessionCookies(
      NextResponse.redirect(new URL("/dashboard", request.url)),
      session
    )
  }

  if (!session.renewed && !session.endedToken && !session.clear) {
    return NextResponse.next()
  }

  /* Rewriting the request's cookies makes this render's server components see
     the same session: the new access token, or none at all. */
  if (session.renewed) {
    request.cookies.set(ACCESS_COOKIE, session.renewed.accessToken)
    request.cookies.set(REFRESH_COOKIE, session.renewed.refreshToken)
  } else {
    request.cookies.delete([ACCESS_COOKIE, REFRESH_COOKIE])
  }
  return withSessionCookies(
    NextResponse.next({ request: { headers: request.headers } }),
    session
  )
}

interface ISession {
  /** "unconfirmed": has a refresh cookie, but renewal was skipped or failed. */
  state: "guest" | "active" | "unconfirmed"
  /** New tokens the browser must store. */
  renewed?: IRenewedSession
  /** A refresh token the gateway has just rejected. */
  endedToken?: string
  /** The browser still holds a session already marked as ended. */
  clear?: boolean
}

/**
 * Works out the visitor's session, renewing an expired access token on the way.
 *
 * This has to happen before the render: server components can't write cookies,
 * so a page checking the session server-side (the admin layout's `/user/me`)
 * would see an expired token as "not signed in". Doing it for public pages too
 * means the burst of API calls a page makes already carries the new token.
 *
 * Prefetches are left unconfirmed so that merely showing a link never rotates
 * the token; the real navigation does.
 */
async function resolveSession(request: NextRequest): Promise<ISession> {
  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value
  if (!refreshToken) return { state: "guest" }
  if (isAccessTokenLive(request.cookies.get(ACCESS_COOKIE)?.value)) {
    return { state: "active" }
  }

  const isPrefetch =
    request.headers.get("next-router-prefetch") === "1" ||
    request.headers.get("purpose") === "prefetch"

  if (isEndedSession(refreshToken, request.cookies.get(ENDED_COOKIE)?.value)) {
    /* A prefetch can overlap a login, so it must not delete cookies. */
    return isPrefetch ? { state: "guest" } : { state: "guest", clear: true }
  }

  if (isPrefetch || request.method !== "GET") return { state: "unconfirmed" }

  const renewal = await renewSession(refreshToken, request.headers)
  if (renewal.status === "renewed") {
    return { state: "active", renewed: renewal.tokens }
  }
  return renewal.status === "ended"
    ? { state: "guest", endedToken: refreshToken }
    : { state: "unconfirmed" }
}

function withSessionCookies(
  response: NextResponse,
  { renewed, endedToken, clear }: ISession
): NextResponse {
  if (renewed) {
    response.cookies.set(ACCESS_COOKIE, renewed.accessToken, {
      ...SESSION_COOKIE_BASE,
      maxAge: ACCESS_MAX_AGE,
    })
    response.cookies.set(REFRESH_COOKIE, renewed.refreshToken, {
      ...SESSION_COOKIE_BASE,
      maxAge: REFRESH_MAX_AGE,
    })
  }
  if (endedToken) {
    response.cookies.set(ENDED_COOKIE, refreshTokenId(endedToken), {
      ...SESSION_COOKIE_BASE,
      maxAge: REFRESH_MAX_AGE,
    })
  }
  if (clear) {
    for (const name of [ACCESS_COOKIE, REFRESH_COOKIE, ENDED_COOKIE]) {
      /* `__Host-` cookies are only deleted if Secure and Path match. */
      response.cookies.set(name, "", { ...SESSION_COOKIE_BASE, maxAge: 0 })
    }
  }
  return response
}

export const config = {
  /*
   * Include API routes for CSRF checks; page gating ignores routes not listed
   * above. Static assets remain excluded — but only by a real file extension
   * anchored to the end of the path.
   *
   * The previous pattern excluded any path containing a dot *anywhere*, which
   * quietly opted real routes out of the middleware: `/api/proxy/course/a.b`
   * skipped the origin check above, and a lesson slug with a dot
   * (`/learn/algebra-1.2`) skipped the session redirect.
   *
   * Must stay a literal — Next statically analyses this at build time and
   * silently ignores an interpolated value.
   */
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|css|js|mjs|map|txt|xml|json|woff2?|ttf|otf)$).*)",
  ],
}
