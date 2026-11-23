import { NextResponse } from "next/server";
import { settleBooking } from "@/lib/server/telr";

// Telr "transaction advice" callback (configure this URL in the Telr dashboard).
// The payload is NOT trusted: we only read the cart id and re-verify status, amount and
// cart id with Telr server-to-server. Repeated callbacks are idempotent.
export async function POST(req: Request) {
  let cartId = new URL(req.url).searchParams.get("bid") ?? "";
  if (!cartId) {
    try {
      cartId = String((await req.formData()).get("tran_cartid") ?? "");
    } catch {
      /* not form encoded */
    }
  }
  if (!/^AER-[A-Z0-9]+$/.test(cartId)) return NextResponse.json({ ok: false }, { status: 400 });
  const status = await settleBooking(cartId);
  return NextResponse.json({ ok: status !== "unknown", status });
}
