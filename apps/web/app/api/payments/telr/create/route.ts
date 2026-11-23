import { NextResponse } from "next/server";
import { z } from "zod";
import { consumeRate, getClientIp } from "@/lib/admin/rate-limit";
import { getPackage, mutate, newId } from "@/lib/server/store";
import { createTelrOrder, telrEnabled } from "@/lib/server/telr";
import { normalizePhone } from "@/lib/server/inquiry";

const schema = z.object({
  slug: z.string().max(120),
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim(),
  email: z.string().trim().email(),
  travellers: z.number().int().min(1).max(20),
  payType: z.enum(["deposit", "full"]),
});

export async function POST(req: Request) {
  if (!telrEnabled()) {
    return NextResponse.json(
      { ok: false, error: "Online payment is not available." },
      { status: 503 },
    );
  }
  if (!consumeRate("pay", getClientIp(req), 5, 60_000)) {
    return NextResponse.json({ ok: false, error: "Too many requests." }, { status: 429 });
  }
  const parsed = schema.safeParse(await req.json().catch(() => null));
  const phone = parsed.success ? normalizePhone(parsed.data.phone) : null;
  if (!parsed.success || !phone) {
    return NextResponse.json({ ok: false, error: "Please check your details." }, { status: 400 });
  }
  const d = parsed.data;
  const pkg = await getPackage(d.slug);
  if (!pkg) return NextResponse.json({ ok: false, error: "Package not found." }, { status: 404 });

  // Amount is ALWAYS computed here from stored prices; the client never sends an amount.
  const total = pkg.priceFrom * d.travellers;
  const amount = d.payType === "deposit" ? Math.round(total * 0.3 * 100) / 100 : total;
  const id = `AER-${newId().toUpperCase()}`;
  await mutate("bookings", (rows) => {
    rows.unshift({
      id,
      createdAt: new Date().toISOString(),
      packageSlug: pkg.slug,
      name: d.name,
      phone,
      email: d.email,
      travellers: d.travellers,
      amount,
      payType: d.payType,
      status: "pending",
      webhookIds: [],
    });
  });
  try {
    const r = await createTelrOrder({
      id,
      amount,
      description: `${pkg.title} (${d.payType})`,
      name: d.name,
      email: d.email,
      phone,
    });
    if (!r.order?.url || !r.order.ref) {
      return NextResponse.json(
        { ok: false, error: r.error?.message ?? "Payment gateway error." },
        { status: 502 },
      );
    }
    await mutate("bookings", (rows) => {
      const b = rows.find((x) => x.id === id);
      if (b) b.telrRef = r.order!.ref;
    });
    return NextResponse.json({ ok: true, url: r.order.url });
  } catch {
    return NextResponse.json({ ok: false, error: "Payment gateway unreachable." }, { status: 502 });
  }
}
