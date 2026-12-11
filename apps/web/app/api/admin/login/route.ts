import { NextResponse, type NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_TTL_SECONDS,
  createSessionToken,
  getSessionSecret,
} from "@/lib/admin/session";
import { resolveAdminEmail, resolveAdminHash } from "@/lib/admin/credentials";
import { consumeLoginAttempt, getClientIp } from "@/lib/admin/rate-limit";

export const runtime = "nodejs";

const INVALID = { error: "Invalid email or password" };
const MAX_FIELD_LENGTH = 200;

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const limit = consumeLoginAttempt(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many sign-in attempts. Try again later." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  const adminEmail = resolveAdminEmail();
  const passwordHash = resolveAdminHash();
  const secret = getSessionSecret();
  if (!adminEmail || !passwordHash || !secret) {
    // Logged server-side only; the client sees a generic message.
    console.error(
      "[admin-login] ADMIN_EMAIL, ADMIN_PASSWORD_HASH or SESSION_SECRET is missing or invalid",
    );
    return NextResponse.json({ error: "Admin sign-in is not configured" }, { status: 500 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { email, password } = (body ?? {}) as { email?: unknown; password?: unknown };
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    email.length === 0 ||
    password.length === 0 ||
    email.length > MAX_FIELD_LENGTH ||
    password.length > MAX_FIELD_LENGTH
  ) {
    return NextResponse.json(INVALID, { status: 401 });
  }

  // Run bcrypt before checking the email so timing does not reveal which half failed.
  const passwordOk = await bcrypt.compare(password, passwordHash);
  const emailOk = email.trim().toLowerCase() === adminEmail;
  if (!passwordOk || !emailOk) {
    return NextResponse.json(INVALID, { status: 401 });
  }

  const token = await createSessionToken(adminEmail, secret);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: ADMIN_SESSION_TTL_SECONDS,
  });
  return response;
}
