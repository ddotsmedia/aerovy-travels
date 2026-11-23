"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/lib/use-lang";
import { WhatsAppCta } from "@/components/whatsapp-button";

export type Slide = {
  image: string;
  title: string;
  titleAr: string;
  offer: string;
  offerAr: string;
  href: string;
  slug: string;
};

export function HeroSlider({ slides }: { slides: Slide[] }) {
  const lang = useLang();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [anim, setAnim] = useState(false); // start Ken Burns after first paint so LCP is not animated
  useEffect(() => {
    const t = setTimeout(() => setAnim(true), 1500);
    return () => clearTimeout(t);
  }, []);
  const startX = useRef<number | null>(null);
  const go = useCallback((n: number) => setI((n + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((x) => (x + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, [paused, slides.length]);

  return (
    <section
      className="bg-burgundy-dark relative -mt-[76px] h-[640px] overflow-hidden text-white md:h-[720px]"
      aria-roledescription="carousel"
      aria-label="Featured destinations"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        setPaused(true);
        startX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const x0 = startX.current;
        const x1 = e.changedTouches[0]?.clientX;
        if (x0 !== null && x1 !== undefined && Math.abs(x1 - x0) > 40) go(i + (x1 < x0 ? 1 : -1));
        startX.current = null;
        setPaused(false);
      }}
    >
      {slides.map((s, idx) => (
        <div
          key={s.slug}
          className={`absolute inset-0 transition-opacity duration-1000 ${idx === i ? "opacity-100" : "pointer-events-none opacity-0"}`}
          aria-hidden={idx !== i}
        >
          <Image
            src={s.image}
            alt={s.title}
            fill
            sizes="100vw"
            priority={idx === 0}
            loading={idx === 0 ? "eager" : "lazy"}
            className={`object-cover ${idx === i && anim ? "kenburns" : ""}`}
          />
          <div className="to-burgundy-dark/80 absolute inset-0 bg-gradient-to-b from-black/55 via-black/25" />
        </div>
      ))}

      <div className="particles" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>

      <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-4 pt-[76px] pb-24 sm:px-6 lg:px-8">
        {/* All slide texts stay mounted (crossfade) so the LCP element is never removed. */}
        <div className="grid max-w-2xl">
          {slides.map((sl, idx) => {
            const H = idx === 0 ? "h1" : "h2";
            const active = idx === i;
            return (
              <div
                key={sl.slug}
                inert={!active}
                aria-hidden={!active}
                className={`col-start-1 row-start-1 transition-opacity duration-700 ${active ? "opacity-100" : "pointer-events-none opacity-0"}`}
              >
                <p className="text-champagne text-xs font-semibold tracking-[0.3em] uppercase">
                  {lang === "ar" ? "عطلات فاخرة من الإمارات" : "Luxury holidays from the UAE"}
                </p>
                <H className="shimmer-text mt-4 text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
                  {lang === "ar" ? sl.titleAr : sl.title}
                </H>
                <p className="mt-4 text-lg text-white/90">
                  {lang === "ar" ? sl.offerAr : sl.offer}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href={sl.href}
                    className="btn-lux bg-champagne text-ink hover:bg-brand-accent shimmer-btn inline-flex h-12 items-center rounded-full px-8 text-xs font-semibold"
                  >
                    {lang === "ar" ? "عرض الباقات" : "View Packages"}
                  </Link>
                  <WhatsAppCta
                    light
                    name={sl.title}
                    path={sl.href}
                    label={lang === "ar" ? "استفسر عبر واتساب" : "Enquire on WhatsApp"}
                  />
                </div>
              </div>
            );
          })}
        </div>
        <div
          className="absolute start-4 bottom-28 flex gap-1 sm:start-6 lg:start-8"
          role="tablist"
          aria-label="Slides"
        >
          {slides.map((s, idx) => (
            <button
              key={s.slug}
              role="tab"
              aria-selected={idx === i}
              aria-label={`Slide ${idx + 1}`}
              onClick={() => go(idx)}
              className="flex size-11 items-center justify-center"
            >
              <span
                className={`h-2 rounded-full transition-all ${idx === i ? "bg-champagne w-8" : "w-2 bg-white/60"}`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
