import { NextResponse } from "next/server";
import { consumeRate, getClientIp } from "@/lib/admin/rate-limit";
import { mutate, newId } from "@/lib/server/store";

// Lead events (e.g. WhatsApp clicks). Best effort, rate limited, capped length.
export async function POST(req: Request) {
  if (!consumeRate("lead", getClientIp(req), 30, 60_000)) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }
  try {
    const b = (await req.json()) as { event?: string; page?: string };
    const event = String(b.event ?? "").slice(0, 80);
    const page = String(b.page ?? "").slice(0, 200);
    if (!event) return NextResponse.json({ ok: false }, { status: 400 });
    await mutate("leads", (rows) => {
      rows.unshift({ id: newId(), createdAt: new Date().toISOString(), event, page });
      if (rows.length > 2000) rows.length = 2000;
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
