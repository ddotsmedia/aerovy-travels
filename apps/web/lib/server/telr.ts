import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { getAll, mutate } from "./store";
import { notifyList, sendMail } from "./mail";
import { SITE_URL } from "../seo";
import { siteConfig } from "../site-config";

const ENDPOINT = "https://secure.telr.com/gateway/order.json";

export const telrEnabled = () => Boolean(process.env.TELR_STORE_ID && process.env.TELR_AUTH_KEY);
// Test mode unless TELR_LIVE=1.
export const telrTest = () => (process.env.TELR_LIVE === "1" ? "0" : "1");

// Signs the callback URLs we hand to Telr so only our own callbacks are accepted.
// No default: signing with a public fallback would let anyone forge callback signatures.
const secret = () => {
  const value = process.env.SESSION_SECRET;
  if (!value) throw new Error("SESSION_SECRET is not set");
  return value;
};
export const signBooking = (id: string) =>
  createHmac("sha256", secret()).update(`telr:${id}`).digest("hex").slice(0, 32);
export function verifySig(id: string, sig: string | null) {
  if (!sig) return false;
  const a = Buffer.from(signBooking(id));
  const b = Buffer.from(sig);
  return a.length === b.length && timingSafeEqual(a, b);
}

async function telr(body: Record<string, unknown>) {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      store: process.env.TELR_STORE_ID,
      authkey: process.env.TELR_AUTH_KEY,
      ...body,
    }),
  });
  return (await res.json()) as {
    order?: {
      ref?: string;
      url?: string;
      cartid?: string;
      amount?: string;
      status?: { code?: number };
    };
    error?: { message?: string; note?: string };
  };
}

export async function createTelrOrder(b: {
  id: string;
  amount: number;
  description: string;
  name: string;
  email: string;
  phone: string;
}) {
  const sig = signBooking(b.id);
  const cb = (r: string) =>
    `${SITE_URL}/api/payments/telr/return?bid=${b.id}&sig=${sig}&result=${r}`;
  const [first, ...rest] = b.name.split(" ");
  return telr({
    method: "create",
    framed: 0,
    order: {
      cartid: b.id,
      test: telrTest(),
      amount: b.amount.toFixed(2),
      currency: "AED",
      description: b.description,
    },
    return: { authorised: cb("ok"), declined: cb("declined"), cancelled: cb("cancelled") },
    customer: {
      ref: b.id,
      email: b.email,
      name: { forenames: first, surname: rest.join(" ") || first },
      phone: b.phone,
    },
  });
}

// Authoritative check straight from Telr (never trust browser or webhook payloads).
// Idempotent: a booking already marked paid is returned unchanged and no email is re-sent.
export async function settleBooking(
  id: string,
): Promise<"paid" | "failed" | "pending" | "unknown"> {
  const booking = (await getAll("bookings")).find((x) => x.id === id);
  if (!booking) return "unknown";
  if (booking.status === "paid") return "paid";
  if (!booking.telrRef) return "pending";
  const r = await telr({ method: "check", order: { ref: booking.telrRef } });
  const o = r.order;
  const code = o?.status?.code;
  const amountOk = o?.amount !== undefined && Math.abs(Number(o.amount) - booking.amount) < 0.01;
  const paid = (code === 3 || code === 2) && o?.cartid === booking.id && amountOk;
  const failed = code === -1 || code === -2 || code === -3;
  if (!paid && !failed) return "pending";

  const flipped = await mutate("bookings", (rows) => {
    const row = rows.find((x) => x.id === id);
    if (!row || row.status !== "pending") return false; // another callback won the race
    row.status = paid ? "paid" : "failed";
    return true;
  });
  if (flipped && paid) {
    const text = `Payment received (${booking.payType}) AED ${booking.amount.toFixed(2)} for ${booking.packageSlug}. Booking ref ${booking.id}.`;
    void sendMail({
      to: booking.email,
      subject: `Booking confirmation ${booking.id} - ${siteConfig.name}`,
      text: `Hi ${booking.name},\n\n${text}\n\nWe will contact you shortly with your confirmed details.`,
    });
    void sendMail({
      to: notifyList().length ? notifyList() : siteConfig.email,
      subject: `Paid booking ${booking.id}`,
      text: `${booking.name} ${booking.phone}\n${text}`,
    });
  }
  return paid ? "paid" : "failed";
}
