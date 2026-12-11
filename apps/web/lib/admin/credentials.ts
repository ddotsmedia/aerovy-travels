// Admin credential resolution. The bcrypt hash contains "$", which shell-expands when passed
// through ssh-action envs, so the preferred form is base64 (ADMIN_PASSWORD_HASH_B64).
export function resolveAdminHash(env: Record<string, string | undefined> = process.env): string {
  const b64 = env.ADMIN_PASSWORD_HASH_B64?.trim();
  if (b64) return Buffer.from(b64, "base64").toString("utf8").trim();
  return (env.ADMIN_PASSWORD_HASH ?? "").trim();
}

export function resolveAdminEmail(env: Record<string, string | undefined> = process.env): string {
  return (env.ADMIN_EMAIL ?? "").trim().toLowerCase();
}

let logged = false;
// One-time startup sanity log: no secrets, only shape (a valid bcrypt hash is 60 chars, "$2a$12$").
export function logAdminAuthStatus(): void {
  if (logged) return;
  logged = true;
  const hash = resolveAdminHash();
  // eslint-disable-next-line no-console
  console.log(
    `admin auth: configured=${Boolean(resolveAdminEmail() && hash)} hashPrefix=${hash.slice(0, 7)} hashLength=${hash.length}`,
  );
}
