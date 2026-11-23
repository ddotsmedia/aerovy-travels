import { NextResponse } from "next/server";
import { settleBooking, verifySig } from "@/lib/server/telr";

// The customer browser returns here after Telr; status is re-checked server-side.
export async function GET(req: Request) {
  const u = new URL(req.url);
  const bid = u.searchParams.get("bid") ?? "";
  const dest = new URL("/payment/result", u.origin);
  if (!bid || !verifySig(bid, u.searchParams.get("sig"))) {
    dest.searchParams.set("status", "error");
    return NextResponse.redirect(dest, 303);
  }
  const status = await settleBooking(bid);
  dest.searchParams.set("status", status);
  dest.searchParams.set("ref", bid);
  return NextResponse.redirect(dest, 303);
}
