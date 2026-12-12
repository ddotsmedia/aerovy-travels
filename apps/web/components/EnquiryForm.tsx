"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { waLink } from "@/lib/whatsapp";
import { trackLead } from "./whatsapp-button";
import { L } from "@/lib/use-lang";
import { hasWhatsapp, siteConfig } from "@/lib/site-config";

type Props = {
  source: string; // e.g. "package:georgia-holiday-package"
  destination?: string; // prefilled destination / package / deal name
  layout?: "card" | "bar";
  message?: boolean;
  email?: boolean;
  destinationEditable?: boolean;
  cta?: string;
  className?: string;
};

const labelBase = "text-ink/80 mb-1 block text-sm font-semibold";
const input =
  "border-[#e9dfcf] bg-white text-ink placeholder:text-ink/45 focus:border-burgundy focus:ring-burgundy-200 h-12 w-full rounded-xl border px-4 text-base outline-none focus:ring-2";

export function EnquiryForm({
  source,
  destination = "",
  layout = "card",
  message = false,
  email = true,
  destinationEditable = true,
  cta = "Send enquiry",
  className = "",
}: Props) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [summary, setSummary] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setState("sending");
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: fd.get("name"),
      phone: fd.get("phone"),
      email: fd.get("email") ?? "",
      destination: fd.get("destination") ?? destination,
      dates: fd.get("dates") ?? "",
      travellers: fd.get("travellers") ?? "",
      message: fd.get("message") ?? "",
      consent: fd.get("consent") === "on",
      website: fd.get("website") ?? "",
      source,
    };
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const j = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !j.ok) {
        setError(j.error ?? "Something went wrong. Please try again.");
        setState("idle");
        return;
      }
      setSummary(
        `Hi Aerovy, I'm ${payload.name}. I just sent an enquiry about ${payload.destination || "a holiday"}. Travel dates: ${payload.dates || "__"}, Travellers: ${payload.travellers || "__"}`,
      );
      setState("done");
    } catch {
      setError("Network error. Please try again or use WhatsApp.");
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div role="status" className={`text-ink rounded-2xl bg-white p-6 text-center ${className}`}>
        <CheckCircle2 className="mx-auto size-10 text-[#3f9b5d]" aria-hidden="true" />
        <h3 className="mt-3 text-xl font-semibold">
          <L en="Thank you! We have your request." ar="شكراً لك! استلمنا طلبك." />
        </h3>
        <p className="text-ink/70 mt-1 text-sm">
          <L
            en="A travel consultant will contact you shortly."
            ar="سيتواصل معك مستشار السفر قريباً."
          />
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          {hasWhatsapp && (
            <a
              href={waLink(summary)}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackLead("thankyou_whatsapp", source)}
              className="btn-lux inline-flex h-12 items-center gap-2 rounded-full bg-[#1a7a43] px-6 text-xs font-semibold text-white"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              <L en="Continue on WhatsApp" ar="تابع عبر واتساب" />
            </a>
          )}
          <a
            href={`tel:${siteConfig.phone}`}
            className="text-burgundy border-burgundy inline-flex h-12 items-center gap-2 rounded-full border px-6 text-xs font-semibold active:scale-95"
          >
            <Phone className="size-4" aria-hidden="true" />
            <L en="Call us" ar="اتصل بنا" />
          </a>
        </div>
      </div>
    );
  }

  const bar = layout === "bar";
  const lab = bar ? `${labelBase} md:sr-only` : labelBase;
  return (
    <form
      onSubmit={onSubmit}
      className={`${bar ? "grid gap-3 md:grid-cols-2 lg:grid-cols-6" : "grid gap-3"} ${className}`}
    >
      {/* Honeypot: hidden from people */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <label className={bar ? "lg:col-span-1" : ""}>
        <span className={lab}>Name</span>
        <input
          name="name"
          required
          minLength={2}
          placeholder="Full name"
          autoComplete="name"
          className={input}
        />
      </label>
      <label>
        <span className={lab}>Phone</span>
        <input
          name="phone"
          required
          type="tel"
          inputMode="tel"
          placeholder="Phone e.g. 05x xxx xxxx"
          autoComplete="tel"
          className={input}
        />
      </label>
      <label className={bar ? "lg:col-span-1" : ""}>
        <span className={lab}>Destination or package</span>
        <input
          name="destination"
          defaultValue={destination}
          readOnly={!destinationEditable}
          placeholder="Destination / package"
          className={input}
        />
      </label>
      <label>
        <span className={lab}>Travel dates</span>
        <input name="dates" type="date" aria-label="Travel date" className={input} />
      </label>
      <label>
        <span className={lab}>Travellers</span>
        <input
          name="travellers"
          type="number"
          min={1}
          max={50}
          placeholder="Travellers"
          className={input}
        />
      </label>
      {email && !bar && (
        <label>
          <span className={lab}>Email (optional)</span>
          <input
            name="email"
            type="email"
            inputMode="email"
            placeholder="Email (optional)"
            autoComplete="email"
            className={input}
          />
        </label>
      )}
      {message && (
        <label className={bar ? "md:col-span-2 lg:col-span-6" : ""}>
          <span className={lab}>Message</span>
          <textarea
            name="message"
            rows={3}
            maxLength={1000}
            placeholder="Tell us about your trip"
            className={`${input} h-auto py-3`}
          />
        </label>
      )}
      <label
        className={`text-ink/70 flex min-h-11 items-start gap-2 text-sm md:text-xs ${bar ? "md:col-span-2 lg:col-span-4" : ""}`}
      >
        <input
          type="checkbox"
          name="consent"
          className="mt-0.5 size-5 accent-[#6B1E2E] md:size-4"
        />
        <span>
          <L en="Send me travel offers (optional)" ar="أرسل لي عروض السفر (اختياري)" />
        </span>
      </label>
      <button
        type="submit"
        disabled={state === "sending"}
        className={`btn-lux bg-burgundy hover:bg-burgundy-dark shimmer-btn h-14 w-full rounded-full px-6 text-sm font-semibold text-white disabled:opacity-60 md:h-12 md:text-xs ${
          bar ? "md:col-span-2 lg:col-span-2" : ""
        }`}
      >
        {state === "sending" ? "Sending..." : cta}
      </button>
      {error && (
        <p
          role="alert"
          className={`text-danger text-sm ${bar ? "md:col-span-2 lg:col-span-6" : ""}`}
        >
          {error}
        </p>
      )}
    </form>
  );
}
