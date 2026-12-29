"use client";

import { useRef, useState } from "react";
import { Portal } from "./portal";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Mail, Phone, X } from "lucide-react";
import { regions, destinationsByRegion } from "@/lib/travel-data";
import { siteConfig, formatPhone } from "@/lib/site-config";
import { L, useLang } from "@/lib/use-lang";
import { useModal } from "@/lib/use-modal";
import { CurrencySelector } from "@/components/currency-selector";
import { LangToggle } from "@/components/lang-toggle";
import { SocialIcons } from "@/components/social-icons";
import { usePages } from "@/components/pages-context";
import { isHidden } from "@/lib/pages";

const before = [
  { href: "/", en: "Home", ar: "الرئيسية" },
  { href: "/flights", en: "Flights", ar: "الطيران" },
  { href: "/hotels", en: "Hotels", ar: "الفنادق" },
  { href: "/visa", en: "Visa", ar: "التأشيرات" },
];
const after = [
  { href: "/deals", en: "Deals", ar: "العروض" },
  { href: "/about", en: "About", ar: "من نحن" },
  { href: "/contact", en: "Contact", ar: "اتصل بنا" },
];
const row =
  "flex min-h-12 items-center border-b border-neutral-200 py-3 text-lg active:bg-neutral-100";

/** Slide-in menu (from the end edge: right in LTR, left in RTL): swipe to close, focus trap, Esc, scroll lock. */
export function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const lang = useLang();
  const { hidden, menu } = usePages();
  const show = (href: string) => !isHidden(href, hidden);
  const ref = useRef<HTMLDivElement>(null);
  const [acc, setAcc] = useState(false);
  const [region, setRegion] = useState<string | null>(null);
  const [dx, setDx] = useState(0);
  const start = useRef<number | null>(null);
  useModal(open, onClose, ref);

  if (!open) return null;
  const rtl = lang === "ar";
  const sign = rtl ? -1 : 1; // the closing swipe goes toward the edge the drawer sits on

  return (
    <Portal>
      <div
        className="fixed inset-0 z-[60] lg:hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <button
          className="absolute inset-0 bg-black/50"
          aria-label="Close menu"
          tabIndex={-1}
          onClick={onClose}
        />
        <div
          ref={ref}
          tabIndex={-1}
          style={{ transform: dx ? `translateX(${dx}px)` : undefined }}
          onTouchStart={(e) => {
            start.current = e.touches[0]!.clientX;
          }}
          onTouchMove={(e) => {
            if (start.current === null) return;
            const d = (e.touches[0]!.clientX - start.current) * sign;
            setDx(Math.max(0, d) * sign);
          }}
          onTouchEnd={() => {
            if (Math.abs(dx) > 80) onClose();
            setDx(0);
            start.current = null;
          }}
          className="drawer-in text-ink absolute inset-y-0 end-0 flex w-[88%] max-w-sm flex-col overflow-y-auto overscroll-contain bg-white px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl outline-none"
        >
          <div className="flex items-center justify-between">
            <Image
              src="/brand/aerovy-logo.svg"
              alt="Aerovy Travels"
              width={73}
              height={52}
              className="h-[52px] w-auto"
            />
            <button
              className="flex size-12 items-center justify-center rounded-full active:bg-black/5"
              aria-label="Close"
              onClick={onClose}
            >
              <X className="size-6" />
            </button>
          </div>

          <nav className="mt-2 flex flex-col" aria-label="Mobile">
            {before
              .filter((l) => show(l.href))
              .map((l) => (
                <Link key={l.href} href={l.href} className={row}>
                  {rtl ? l.ar : l.en}
                </Link>
              ))}
            {show("/holidays") && (
              <button
                className={`${row} justify-between text-start`}
                aria-expanded={acc}
                onClick={() => setAcc((a) => !a)}
              >
                <L en="Holidays" ar="العطلات" />
                <ChevronDown className={`size-5 transition-transform ${acc ? "rotate-180" : ""}`} />
              </button>
            )}
            {acc && show("/holidays") && (
              <div className="bg-neutral-50 px-3 py-2 text-base">
                <Link
                  href="/holidays"
                  className="text-burgundy flex min-h-11 items-center font-semibold"
                >
                  <L en="All holidays" ar="كل العطلات" />
                </Link>
                {regions.map((r) => (
                  <div key={r.slug}>
                    <button
                      className="text-burgundy flex min-h-11 w-full items-center justify-between text-start font-semibold"
                      aria-expanded={region === r.slug}
                      onClick={() => setRegion(region === r.slug ? null : r.slug)}
                    >
                      {r.name}
                      <ChevronDown
                        className={`size-4 transition-transform ${region === r.slug ? "rotate-180" : ""}`}
                      />
                    </button>
                    {region === r.slug && (
                      <ul className="ps-3 pb-2">
                        {destinationsByRegion(r.slug).map((d) => (
                          <li key={d.slug}>
                            <Link
                              href={`/holidays/${r.slug}/${d.slug}`}
                              className="flex min-h-11 items-center text-[15px]"
                            >
                              {d.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}
            {after
              .filter((l) => show(l.href))
              .map((l) => (
                <Link key={l.href} href={l.href} className={row}>
                  {rtl ? l.ar : l.en}
                </Link>
              ))}
            {menu.map((m) => (
              <Link key={m.href} href={m.href} className={row}>
                {rtl ? m.ar : m.en}
              </Link>
            ))}
          </nav>

          <div className="mt-5 flex items-center gap-3">
            <CurrencySelector />
            <LangToggle />
          </div>

          <ul className="mt-6 space-y-1">
            {siteConfig.phones.map((p) => (
              <li key={p}>
                <a
                  href={`tel:${p}`}
                  className="flex min-h-11 items-center gap-3 text-base"
                  dir="ltr"
                >
                  <Phone className="text-burgundy size-4" aria-hidden="true" />
                  {formatPhone(p)}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex min-h-11 items-center gap-3 text-base"
              >
                <Mail className="text-burgundy size-4" aria-hidden="true" />
                {siteConfig.email}
              </a>
            </li>
          </ul>
          <SocialIcons className="text-burgundy mt-3" />

          <Link
            href="/contact?type=quote#enquiry"
            className="btn-lux btn-gold text-ink mt-6 inline-flex h-12 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
          >
            <L en="Get a Quote" ar="احصل على عرض" />
          </Link>
        </div>
      </div>
    </Portal>
  );
}
