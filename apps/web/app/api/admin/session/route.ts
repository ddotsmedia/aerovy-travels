import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_SESSION_COOKIE, getSessionSecret, verifySessionToken } from "@/lib/admin/session";

export const runtime = "nodejs";

// Returns the signed-in admin's identity. Middleware already gates /api/admin/**;
// this re-verifies the session in the handler as a second check.
export async function GET(req: NextRequest) {
  const session = await verifySessionToken(
    req.cookies.get(ADMIN_SESSION_COOKIE)?.value,
    getSessionSecret(),
  );
  const headers = { "Cache-Control": "no-store" };
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers });
  }
  return NextResponse.json({ email: session.email, expiresAt: session.expiresAt }, { headers });
}
