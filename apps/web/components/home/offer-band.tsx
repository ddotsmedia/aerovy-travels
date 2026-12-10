"use client";

import Link from "next/link";
import { CountdownTimer } from "@/components/ui/countdown-timer";
import { useLang } from "@/lib/use-lang";

export type Banner = { id: string; text_en: string; text_ar: string; link: string; endsAt: string };

// Gold-tint band with a countdown to the offer expiry.
export function OfferBand({ banner }: { banner: Banner }) {
  const lang = useLang();
  return (
    <section className="bg-gold-soft text-burgundy relative overflow-hidden border-y border-neutral-200 py-6 text-center">
      <div className="particles" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="relative mx-auto flex max-w-5xl flex-col items-center justify-center gap-3 px-4 md:flex-row md:gap-8">
        <p className="font-display text-xl font-semibold sm:text-2xl">
          {lang === "ar" ? banner.text_ar || banner.text_en : banner.text_en}
        </p>
        <CountdownTimer
          endDate={banner.endsAt}
          label={lang === "ar" ? "ينتهي خلال" : "Ends in"}
          className="text-burgundy text-sm"
        />
        <Link
          href={banner.link || "/deals"}
          className="btn-lux border-burgundy hover:bg-burgundy inline-flex h-11 items-center rounded-full border px-6 text-xs font-semibold hover:text-white"
        >
          {lang === "ar" ? "اكتشف العروض" : "View offers"}
        </Link>
      </div>
    </section>
  );
}
