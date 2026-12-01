"use client";

import { useState } from "react";
import { CreditCard } from "lucide-react";
import { EnquiryForm } from "./EnquiryForm";
import { WhatsAppCta } from "./whatsapp-button";
import { Price } from "./price";
import { L } from "@/lib/use-lang";

// Sticky booking card: enquiry/quote form + WhatsApp + optional online payment.
export function PackageBooking({
  slug,
  title,
  priceFrom,
  path,
  payEnabled,
}: {
  slug: string;
  title: string;
  priceFrom: number;
  path: string;
  payEnabled: boolean;
}) {
  const [pay, setPay] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function payNow(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    const fd = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/payments/telr/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          name: fd.get("name"),
          phone: fd.get("phone"),
          email: fd.get("email"),
          travellers: Number(fd.get("travellers") || 1),
          payType: fd.get("payType"),
        }),
      });
      const j = (await res.json()) as { ok: boolean; url?: string; error?: string };
      if (j.ok && j.url) window.location.href = j.url;
      else setErr(j.error ?? "Payment could not be started.");
    } catch {
      setErr("Network error. Please try again.");
    }
    setBusy(false);
  }

  const field =
    "border-[#e9dfcf] text-ink h-12 w-full rounded-xl border bg-white px-4 text-sm outline-none focus:border-burgundy";
  return (
    <div className="card-lux text-ink bg-white p-5 shadow-xl">
      <p className="text-ink/60 text-xs">
        <L en="From" ar="ابتداءً من" />
      </p>
      <p className="text-burgundy text-3xl font-bold">
        <Price aed={priceFrom} />{" "}
        <span className="text-ink/60 text-sm font-normal">
          <L en="per person" ar="للشخص" />
        </span>
      </p>
      <hr className="divider-champagne my-4" />
      {!pay ? (
        <>
          <EnquiryForm
            source={`package:${slug}`}
            destination={title}
            destinationEditable={false}
            cta="Book / Get quote"
          />
          <div className="mt-3 grid gap-2">
            <WhatsAppCta name={title} path={path} label="WhatsApp" />
            {payEnabled && (
              <button
                onClick={() => setPay(true)}
                className="btn-lux border-ink/20 text-ink hover:bg-ivory inline-flex h-12 items-center justify-center gap-2 rounded-full border text-xs font-semibold"
              >
                <CreditCard className="size-4" aria-hidden="true" /> Pay online
              </button>
            )}
          </div>
        </>
      ) : (
        <form onSubmit={payNow} className="grid gap-3">
          <input name="name" required minLength={2} placeholder="Full name" className={field} />
          <input name="phone" required type="tel" placeholder="Phone" className={field} />
          <input
            name="email"
            required
            type="email"
            placeholder="Email (for receipt)"
            className={field}
          />
          <input
            name="travellers"
            type="number"
            min={1}
            max={20}
            defaultValue={2}
            className={field}
            aria-label="Travellers"
          />
          <select name="payType" className={field} aria-label="Payment type">
            <option value="deposit">Pay 30% deposit</option>
            <option value="full">Pay in full</option>
          </select>
          <p className="text-ink/60 text-xs">
            The amount is calculated securely on our server. Starting price shown is per person;
            final amount is confirmed on the Telr payment page.
          </p>
          <button
            disabled={busy}
            className="btn-lux bg-burgundy hover:bg-burgundy-dark h-12 rounded-full text-xs font-semibold text-white disabled:opacity-60"
          >
            {busy ? "Redirecting..." : "Continue to secure payment"}
          </button>
          <button
            type="button"
            onClick={() => setPay(false)}
            className="text-ink/60 text-xs underline"
          >
            Back
          </button>
          {err && (
            <p role="alert" className="text-danger text-sm">
              {err}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
