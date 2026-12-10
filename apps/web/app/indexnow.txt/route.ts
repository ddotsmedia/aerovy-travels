export const dynamic = "force-dynamic";

// IndexNow ownership key (value from env INDEXNOW_KEY; empty when unset).
export function GET() {
  const key = process.env.INDEXNOW_KEY;
  if (!key) return new Response("Not found", { status: 404 });
  return new Response(key, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
