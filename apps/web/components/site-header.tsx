"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, MessageCircle, Phone, X, FileText } from "lucide-react";
import { regions, destinationsByRegion } from "@/lib/travel-data";
import { siteConfig, hasPhone, hasWhatsapp } from "@/lib/site-config";
import { waLink } from "@/lib/whatsapp";
import { CurrencySelector } from "./currency-selector";
import { LangToggle } from "./lang-toggle";
import { L, useLang } from "@/lib/use-lang";
import { TrackedWhatsApp, trackLead } from "./whatsapp-button";

const before = [
  { href: "/flights", en: "Flights", ar: "الطيران" },
  { href: "/hotels", en: "Hotels", ar: "الفنادق" },
  { href: "/visa", en: "Visa", ar: "التأشيرات" },
];
const after = [
  { href: "/deals", en: "Deals", ar: "العروض" },
  { href: "/about", en: "About", ar: "من نحن" },
  { href: "/contact", en: "Contact", ar: "اتصل بنا" },
];
const HELP_MSG = "Hi Aerovy, I'd like some help planning a holiday.";

function NavLink({
  href,
  active,
  children,
  ...rest
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
  "aria-expanded"?: boolean;
  "aria-haspopup"?: "true";
  onFocus?: () => void;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`hover:text-champagne inline-flex items-center gap-1 border-b-2 py-1 transition-colors ${
        active ? "border-champagne" : "border-transparent"
      }`}
      {...rest}
    >
      {children}
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const lang = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [acc, setAcc] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 80);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    setMega(false);
    setDrawer(false);
  }, [pathname]);

  // Transparent over the homepage hero, solid white elsewhere / after 80px.
  const overHero = pathname === "/" && !scrolled && !mega && !drawer;

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
          overHero
            ? "bg-gradient-to-b from-[rgba(74,20,32,0.92)] to-[rgba(74,20,32,0)] text-white"
            : "bg-burgundy text-white shadow-md"
        }`}
        onMouseLeave={() => setMega(false)}
      >
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0" aria-label={siteConfig.name}>
            <Image
              src="/brand/logo.png"
              alt={siteConfig.name}
              width={160}
              height={128}
              priority
              className="h-10 w-auto brightness-0 invert"
            />
          </Link>

          <nav
            className="hidden items-center gap-7 text-sm font-medium lg:flex"
            aria-label="Primary"
          >
            {before.map((l) => (
              <NavLink key={l.href} href={l.href} active={pathname.startsWith(l.href)}>
                {lang === "ar" ? l.ar : l.en}
              </NavLink>
            ))}
            <div onMouseEnter={() => setMega(true)}>
              <NavLink
                href="/holidays"
                active={pathname.startsWith("/holidays")}
                aria-expanded={mega}
                aria-haspopup="true"
                onFocus={() => setMega(true)}
              >
                <L en="Holidays" ar="العطلات" />
                <ChevronDown className="size-3.5" aria-hidden="true" />
              </NavLink>
            </div>
            {after.map((l) => (
              <NavLink key={l.href} href={l.href} active={pathname.startsWith(l.href)}>
                {lang === "ar" ? l.ar : l.en}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <CurrencySelector glass />
            </div>
            <LangToggle glass />
            <TrackedWhatsApp
              message={HELP_MSG}
              aria-label="WhatsApp"
              className="hidden size-11 items-center justify-center rounded-full hover:bg-white/10 md:flex"
              event="header_whatsapp"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
            </TrackedWhatsApp>
            <Link
              href="/contact?type=quote#enquiry"
              className="btn-lux border-champagne hover:bg-champagne hover:text-burgundy-dark hidden h-11 items-center rounded-full border-2 px-6 text-xs font-semibold text-white md:inline-flex"
            >
              <L en="Get a Quote" ar="احصل على عرض" />
            </Link>
            <button
              className="flex size-11 items-center justify-center rounded-full lg:hidden"
              aria-label="Open menu"
              aria-expanded={drawer}
              onClick={() => setDrawer(true)}
            >
              <Menu className="size-6" />
            </button>
          </div>
        </div>

        {mega && (
          <div className="text-ink absolute inset-x-0 top-full hidden border-t border-[#e9dfcf] bg-white shadow-xl lg:block">
            <div className="mx-auto grid max-w-7xl grid-cols-5 gap-6 px-8 py-8">
              {regions.map((r) => (
                <div key={r.slug}>
                  <Link
                    href={`/holidays/${r.slug}`}
                    className="font-display text-burgundy text-base font-semibold hover:underline"
                  >
                    {r.name}
                  </Link>
                  <hr className="divider-champagne my-2" />
                  <ul className="space-y-1.5 text-sm">
                    {destinationsByRegion(r.slug).map((d) => (
                      <li key={d.slug}>
                        <Link
                          href={`/holidays/${r.slug}/${d.slug}`}
                          className="text-ink/80 hover:text-gold"
                        >
                          {d.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="bg-ivory py-3 text-center text-xs tracking-widest uppercase">
              <Link href="/holidays" className="text-burgundy font-semibold">
                <L en="View all holiday packages" ar="عرض جميع باقات العطلات" /> →
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Mobile drawer */}
      {drawer && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <button
            className="absolute inset-0 bg-black/50"
            aria-label="Close menu"
            onClick={() => setDrawer(false)}
          />
          <div className="text-ink absolute inset-y-0 end-0 flex w-[84%] max-w-sm flex-col overflow-y-auto bg-white p-6 shadow-2xl">
            <button
              className="mb-4 flex size-11 items-center justify-center self-end"
              aria-label="Close"
              onClick={() => setDrawer(false)}
            >
              <X className="size-6" />
            </button>
            <nav className="flex flex-col text-lg" aria-label="Mobile">
              {before.map((l) => (
                <Link key={l.href} href={l.href} className="border-b border-[#e9dfcf] py-3.5">
                  {lang === "ar" ? l.ar : l.en}
                </Link>
              ))}
              <button
                className="flex items-center justify-between border-b border-[#e9dfcf] py-3.5 text-start"
                aria-expanded={acc}
                onClick={() => setAcc((a) => !a)}
              >
                <L en="Holidays" ar="العطلات" />
                <ChevronDown className={`size-5 transition-transform ${acc ? "rotate-180" : ""}`} />
              </button>
              {acc && (
                <div className="bg-ivory space-y-4 px-4 py-4 text-base">
                  <Link href="/holidays" className="text-burgundy block font-semibold">
                    <L en="All holidays" ar="كل العطلات" />
                  </Link>
                  {regions.map((r) => (
                    <div key={r.slug}>
                      <Link href={`/holidays/${r.slug}`} className="text-gold font-semibold">
                        {r.name}
                      </Link>
                      <ul className="mt-1 ps-3 text-sm">
                        {destinationsByRegion(r.slug).map((d) => (
                          <li key={d.slug}>
                            <Link href={`/holidays/${r.slug}/${d.slug}`} className="block py-2">
                              {d.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
              {after.map((l) => (
                <Link key={l.href} href={l.href} className="border-b border-[#e9dfcf] py-3.5">
                  {lang === "ar" ? l.ar : l.en}
                </Link>
              ))}
            </nav>
            <div className="mt-6 md:hidden">
              <CurrencySelector />
            </div>
            <Link
              href="/contact?type=quote#enquiry"
              className="btn-lux bg-burgundy mt-6 inline-flex h-12 items-center justify-center rounded-full text-xs font-semibold text-white"
            >
              <L en="Get a Quote" ar="احصل على عرض" />
            </Link>
          </div>
        </div>
      )}

      {/* Sticky mobile action bar */}
      <div className="text-ink fixed inset-x-0 bottom-0 z-40 flex border-t border-[#e9dfcf] bg-white shadow-[0_-4px_16px_rgba(0,0,0,.08)] lg:hidden">
        {hasPhone && (
          <a
            href={`tel:${siteConfig.phone}`}
            className="flex h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-medium"
          >
            <Phone className="size-5" aria-hidden="true" />
            <L en="Call" ar="اتصل" />
          </a>
        )}
        {hasWhatsapp && (
          <a
            href={waLink(HELP_MSG)}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackLead("mobile_bar_whatsapp", pathname)}
            className="flex h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-medium"
          >
            <MessageCircle className="size-5 text-[#128C7E]" aria-hidden="true" />
            WhatsApp
          </a>
        )}
        <Link
          href="/contact?type=quote#enquiry"
          className="bg-burgundy flex h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-white"
        >
          <FileText className="size-5" aria-hidden="true" />
          <L en="Quote" ar="عرض سعر" />
        </Link>
      </div>
    </>
  );
}
