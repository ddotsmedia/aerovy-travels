import { NextResponse } from "next/server";
import { consumeRate, getClientIp } from "@/lib/admin/rate-limit";
import { inquirySchema } from "@/lib/server/inquiry";
import { mutate, newId, type Inquiry } from "@/lib/server/store";
import { notifyList, sendMail } from "@/lib/server/mail";
import { siteConfig, waDigits } from "@/lib/site-config";

// ONE endpoint for every enquiry form (quick bar, package, deal, visa, contact).
export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (!consumeRate("inquiry", ip, 5, 60_000) || !consumeRate("inquiry-hour", ip, 20, 3_600_000)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please wait a minute." },
      { status: 429 },
    );
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
  // Honeypot filled: pretend success, store nothing.
  if (
    typeof (body as { website?: unknown })?.website === "string" &&
    (body as { website: string }).website
  ) {
    return NextResponse.json({ ok: true });
  }
  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid details" },
      { status: 400 },
    );
  }
  const { website: _hp, ...data } = parsed.data;
  void _hp;
  const inquiry: Inquiry = {
    id: newId(),
    createdAt: new Date().toISOString(),
    status: "New",
    ...data,
  };
  await mutate("inquiries", (rows) => {
    rows.unshift(inquiry);
  });

  const customerWa = `https://wa.me/${waDigits(inquiry.phone)}`;
  const text = [
    `New enquiry (${inquiry.source})`,
    `Name: ${inquiry.name}`,
    `Phone: ${inquiry.phone}  (WhatsApp: ${customerWa})`,
    `Email: ${inquiry.email || "-"}`,
    `Destination/package: ${inquiry.destination || "-"}`,
    `Dates: ${inquiry.dates || "-"}  Travellers: ${inquiry.travellers || "-"}`,
    `Message: ${inquiry.message || "-"}`,
  ].join("\n");
  // Fire-and-forget: a mail failure must not fail the enquiry.
  void sendMail({
    to: notifyList().length ? notifyList() : siteConfig.email,
    subject: `New enquiry: ${inquiry.destination || inquiry.source} - ${inquiry.name}`,
    text,
    replyTo: inquiry.email || undefined,
  });
  // Confirmation carries no user-typed text, and at most one goes to each address per hour.
  if (inquiry.email && consumeRate("confirm", inquiry.email.toLowerCase(), 1, 3_600_000)) {
    void sendMail({
      to: inquiry.email,
      subject: `We received your enquiry - ${siteConfig.name}`,
      text: `Thank you for contacting ${siteConfig.name}. A travel consultant will reply shortly.\n\nNeed a faster answer? WhatsApp us: https://wa.me/${waDigits(siteConfig.whatsapp)}\n\n${siteConfig.name}`,
    });
  }
  return NextResponse.json({ ok: true, id: inquiry.id });
}
