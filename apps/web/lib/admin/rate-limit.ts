// In-memory login rate limit: 5 attempts per IP per 15 minutes.
// State lives in the process, which is fine for the single-container deploy.
// If the app ever runs as multiple replicas, move this to a shared store.

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;
const MAX_TRACKED_IPS = 10_000;

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

// Prefer X-Real-IP, which nginx sets from $remote_addr and overwrites, so the
// client cannot forge it. Fall back to the rightmost X-Forwarded-For entry,
// the one the proxy appended itself.
export function getClientIp(req: Request): string {
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded.split(",");
    const last = parts[parts.length - 1]?.trim();
    if (last) return last;
  }
  return "unknown";
}

export function consumeLoginAttempt(
  ip: string,
  nowMs: number = Date.now(),
): { allowed: boolean; retryAfterSeconds: number } {
  if (buckets.size > MAX_TRACKED_IPS) {
    for (const [key, bucket] of buckets) {
      if (bucket.resetAt <= nowMs) buckets.delete(key);
    }
  }

  const bucket = buckets.get(ip);
  if (!bucket || bucket.resetAt <= nowMs) {
    buckets.set(ip, { count: 1, resetAt: nowMs + WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (bucket.count >= MAX_ATTEMPTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((bucket.resetAt - nowMs) / 1000)),
    };
  }

  bucket.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

// Generic fixed-window limiter for public forms (e.g. 5 requests / minute / IP).
const generic = new Map<string, Bucket>();
export function consumeRate(
  scope: string,
  ip: string,
  max = 5,
  windowMs = 60_000,
  nowMs: number = Date.now(),
): boolean {
  if (generic.size > MAX_TRACKED_IPS) {
    for (const [k, b] of generic) if (b.resetAt <= nowMs) generic.delete(k);
  }
  const key = `${scope}:${ip}`;
  const b = generic.get(key);
  if (!b || b.resetAt <= nowMs) {
    generic.set(key, { count: 1, resetAt: nowMs + windowMs });
    return true;
  }
  if (b.count >= max) return false;
  b.count += 1;
  return true;
}
