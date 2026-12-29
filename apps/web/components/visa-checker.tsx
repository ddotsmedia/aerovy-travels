"use client";

import { useState } from "react";
import Link from "next/link";
import { visaList } from "@/content/visa";
import { isVerified, TYPE_LABEL, visaPath } from "@/lib/visa-content";
import { waLink } from "@/lib/whatsapp";
import { L } from "@/lib/use-lang";

const input =
  "border-champagne/50 bg-white text-ink focus:border-burgundy focus:ring-burgundy-200 h-12 w-full rounded-xl border px-4 text-base outline-none focus:ring-2";

// Shows only verified rules. Nationality is never used to decide the answer; it goes into the WhatsApp text.
export function VisaChecker() {
  const [nat, setNat] = useState("");
  const [slug, setSlug] = useState("");
  const v = visaList.find((x) => x.slug === slug);
  const msg = v
    ? `Hi Aerovy, I'd like to travel to ${v.country}. My nationality: ${nat.trim() || "not given"}. Please confirm the visa requirement for my passport.`
    : "Hi Aerovy, please help me check a visa requirement.";

  return (
    <div className="mx-auto max-w-2xl px-4 pb-16 sm:px-6 lg:px-8">
      <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
        <label className="block">
          <span className="text-ink/80 mb-1 block text-sm font-semibold">
            <L en="Your nationality" ar="جنسيتك" />
          </span>
          <input
            value={nat}
            onChange={(e) => setNat(e.target.value)}
            maxLength={60}
            autoComplete="off"
            placeholder="e.g. Indian, Pakistani, British"
            className={input}
          />
        </label>
        <label className="block">
          <span className="text-ink/80 mb-1 block text-sm font-semibold">
            <L en="Destination" ar="الوجهة" />
          </span>
          <select value={slug} onChange={(e) => setSlug(e.target.value)} className={input}>
            <option value="">{"Choose a destination"}</option>
            {visaList.map((x) => (
              <option key={x.slug} value={x.slug}>
                {x.country}
              </option>
            ))}
          </select>
        </label>
      </form>

      {v && (
        <div role="status" className="card-lux text-ink mt-8 bg-white p-6">
          <h2 className="text-burgundy text-xl font-semibold">{v.country}</h2>
          {isVerified(v) ? (
            <div className="mt-3 space-y-2 text-sm">
              <p className="font-semibold">{TYPE_LABEL[v.visaType]}</p>
              {v.rule && <p className="text-ink/80">{v.rule}</p>}
              {v.stayDays && (
                <p className="text-ink/80">
                  <L en="Stay" ar="مدة الإقامة" />: {v.stayDays}
                </p>
              )}
              {v.conditions && (
                <p className="text-ink/80">
                  <L en="Who it applies to" ar="لمن ينطبق" />: {v.conditions}
                </p>
              )}
              <p className="text-ink/60 text-xs">
                <L en="Last checked" ar="آخر تحقق" />: {v.lastChecked}
              </p>
              <Link href={visaPath(v)} className="text-burgundy font-semibold underline">
                <L en="Full visa guide" ar="دليل التأشيرة الكامل" />
              </Link>
            </div>
          ) : (
            <p className="text-ink/80 mt-3 text-sm">
              <L
                en="Our team will confirm requirements for your passport."
                ar="فريقنا سيؤكد الشروط لجواز سفرك."
              />
            </p>
          )}
          <a
            href={waLink(msg)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-lux btn-gold text-ink mt-5 inline-flex h-12 items-center rounded-full px-6 text-xs font-semibold"
          >
            <L en="Confirm on WhatsApp" ar="أكّد عبر واتساب" />
          </a>
        </div>
      )}
    </div>
  );
}
