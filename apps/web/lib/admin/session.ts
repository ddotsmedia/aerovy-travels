// Signed admin session tokens.
//
// Token format: base64url(JSON payload) + "." + base64url(HMAC-SHA256(payload)).
// Uses only Web Crypto so the same code runs in the Edge middleware and in
// Node route handlers. Fails closed: a missing or short SESSION_SECRET means
// no token can be created or verified.

export const ADMIN_SESSION_COOKIE = "aerovy_admin_session";
export const ADMIN_SESSION_TTL_SECONDS = 8 * 60 * 60;

const MIN_SECRET_LENGTH = 32;
const encoder = new TextEncoder();
const decoder = new TextDecoder();

export function getSessionSecret(): string | null {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < MIN_SECRET_LENGTH) return null;
  return secret;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(input: string): Uint8Array<ArrayBuffer> | null {
  try {
    const padded = input
      .replace(/-/g, "+")
      .replace(/_/g, "/")
      .padEnd(Math.ceil(input.length / 4) * 4, "=");
    const binary = atob(padded);
    const bytes = new Uint8Array(new ArrayBuffer(binary.length));
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  } catch {
    return null;
  }
}

function importKey(secret: string, usage: "sign" | "verify"): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    [usage],
  );
}

export async function createSessionToken(
  email: string,
  secret: string,
  nowMs: number = Date.now(),
): Promise<string> {
  const payload = toBase64Url(
    encoder.encode(
      JSON.stringify({
        sub: email,
        exp: Math.floor(nowMs / 1000) + ADMIN_SESSION_TTL_SECONDS,
      }),
    ),
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    await importKey(secret, "sign"),
    encoder.encode(payload),
  );
  return `${payload}.${toBase64Url(new Uint8Array(signature))}`;
}

export async function verifySessionToken(
  token: string | undefined,
  secret: string | null,
  nowMs: number = Date.now(),
): Promise<{ email: string; expiresAt: number } | null> {
  if (!token || !secret) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, signaturePart] = parts as [string, string];
  if (!payload || !signaturePart) return null;

  const signature = fromBase64Url(signaturePart);
  if (!signature) return null;

  const valid = await crypto.subtle.verify(
    "HMAC",
    await importKey(secret, "verify"),
    signature,
    encoder.encode(payload),
  );
  if (!valid) return null;

  const bytes = fromBase64Url(payload);
  if (!bytes) return null;

  try {
    const data = JSON.parse(decoder.decode(bytes)) as { sub?: unknown; exp?: unknown };
    if (typeof data.sub !== "string" || typeof data.exp !== "number") return null;
    if (data.exp * 1000 <= nowMs) return null;
    return { email: data.sub, expiresAt: data.exp * 1000 };
  } catch {
    return null;
  }
}
