import { NextResponse } from "next/server"
import { refreshSession } from "@/lib/auth/refresh"

/** Rotates the token pair; see `renew-session.ts` for how races are handled. */
export async function POST() {
  const { status } = await refreshSession()

  if (status === "renewed") return NextResponse.json({ ok: true })
  return status === "ended"
    ? NextResponse.json({ message: "Session expired" }, { status: 401 })
    : NextResponse.json(
        { message: "Cannot reach the server. Please try again." },
        { status: 503 }
      )
}
