"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { useLang } from "@/lib/use-lang";

export type TickerItem = { id: string; text_en: string; text_ar: string; link: string };
const KEY = "aerovy:ticker-closed";

export function AnnouncementTicker({ items }: { items: TickerItem[] }) {
  const lang = useLang();
  const [closed, setClosed] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    try {
      setClosed(sessionStorage.getItem(KEY) === "1");
    } catch {
      /* storage unavailable */
    }
  }, []);

  if (closed || items.length === 0) return null;

  const row = items.map((i) => (
    <Link
      key={i.id}
      href={i.link || "/deals"}
      className="hover:text-gold-deep inline-flex min-h-8 items-center px-8 text-xs tracking-wide whitespace-nowrap"
    >
      <span className="bg-gold-accent mr-3 inline-block size-1.5 rounded-full" aria-hidden="true" />
      {lang === "ar" ? i.text_ar || i.text_en : i.text_en}
    </Link>
  ));

  return (
    <div
      className={`marquee bg-gold-soft text-burgundy relative overflow-hidden border-b border-neutral-200 ${paused ? "paused" : ""}`}
      role="region"
      aria-label="Offers"
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setTimeout(() => setPaused(false), 2500)}
    >
      <div className="marquee-track py-1 pe-10">
        <div className="flex">{row}</div>
        <div className="flex" aria-hidden="true">
          {row}
        </div>
        <div className="flex" aria-hidden="true">
          {row}
        </div>
        <div className="flex" aria-hidden="true">
          {row}
        </div>
      </div>
      <button
        aria-label="Close announcements"
        onClick={() => {
          setClosed(true);
          try {
            sessionStorage.setItem(KEY, "1");
          } catch {
            /* ignore */
          }
        }}
        className="bg-gold-soft text-burgundy/80 hover:text-burgundy absolute inset-y-0 end-0 z-10 flex w-10 items-center justify-center"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}
