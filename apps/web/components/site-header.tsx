"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, MessageCircle, Settings2 } from "lucide-react";
import { regions, destinationsByRegion } from "@/lib/travel-data";
import { CurrencySelector } from "./currency-selector";
import { LangToggle } from "./lang-toggle";
import { L, useLang } from "@/lib/use-lang";
import { TrackedWhatsApp } from "./whatsapp-button";
import { MobileDrawer } from "./mobile/mobile-drawer";
import { usePages } from "./pages-context";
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
      className={`hover:text-burgundy inline-flex min-h-11 items-center gap-1 border-b-2 transition-colors ${
        active ? "border-gold-accent text-burgundy" : "text-ink border-transparent"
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
  const { hidden, menu } = usePages();
  const show = (href: string) => !isHidden(href, hidden);
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [more, setMore] = useState(false);
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 80);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    const open = () => setDrawer(true);
    window.addEventListener("aerovy:menu", open);
    return () => window.removeEventListener("aerovy:menu", open);
  }, []);
  useEffect(() => {
    setMega(false);
    setMore(false);
    setDrawer(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`border-champagne/50 sticky top-0 z-40 w-full border-b bg-white pt-[env(safe-area-inset-top)] transition-shadow duration-300 ${
          scrolled ? "shadow-[0_6px_20px_-12px_rgba(31,26,23,.25)]" : ""
        }`}
        onMouseLeave={() => setMega(false)}
      >
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:h-[88px] lg:px-8">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Aerovy Travels">
            <span className="logo-shine">
              <Image
                src="/brand/aerovy-logo.svg"
                alt="Aerovy Travels"
                width={90}
                height={64}
                priority
                className={`h-[62px] w-auto origin-left transition-transform duration-300 md:h-[77px] ${
                  scrolled ? "scale-[0.82]" : "scale-100"
                }`}
              />
            </span>
          </Link>

          <nav
            className="text-ink hidden items-center gap-5 text-sm font-medium lg:flex xl:gap-7"
            aria-label="Primary"
          >
            {before
              .filter((l) => show(l.href))
              .map((l) => (
                <NavLink
                  key={l.href}
                  href={l.href}
                  active={l.href === "/" ? pathname === "/" : pathname.startsWith(l.href)}
                >
                  {lang === "ar" ? l.ar : l.en}
                </NavLink>
              ))}
            {show("/holidays") && (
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
            )}
            {after
              .filter((l) => show(l.href))
              .map((l) => (
                <NavLink key={l.href} href={l.href} active={pathname.startsWith(l.href)}>
                  {lang === "ar" ? l.ar : l.en}
                </NavLink>
              ))}
            {menu.length > 0 && (
              <div
                className="relative"
                onMouseEnter={() => setMore(true)}
                onMouseLeave={() => setMore(false)}
              >
                <button
                  type="button"
                  aria-expanded={more}
                  aria-haspopup="true"
                  onFocus={() => setMore(true)}
                  className="text-ink hover:text-burgundy inline-flex min-h-11 items-center gap-1 border-b-2 border-transparent"
                >
                  <L en="More" ar="المزيد" />
                  <ChevronDown className="size-3.5" aria-hidden="true" />
                </button>
                {more && (
                  <div className="absolute end-0 top-full z-50 min-w-56 rounded-xl border border-neutral-200 bg-white p-2 shadow-xl">
                    {menu.map((m) => (
                      <Link
                        key={m.href}
                        href={m.href}
                        className="hover:bg-burgundy-100 text-ink block rounded-lg px-3 py-2 text-sm"
                      >
                        {lang === "ar" ? m.ar : m.en}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden xl:block">
              <CurrencySelector />
            </div>
            <div className="hidden xl:block">
              <LangToggle />
            </div>
            <details className="relative hidden md:block xl:hidden">
              <summary
                aria-label="Currency and language"
                className="text-ink hover:bg-burgundy-100 flex size-11 cursor-pointer list-none items-center justify-center rounded-full [&::-webkit-details-marker]:hidden"
              >
                <Settings2 className="size-5" aria-hidden="true" />
              </summary>
              <div className="absolute end-0 top-full z-50 mt-2 flex gap-2 rounded-xl border border-neutral-200 bg-white p-3 shadow-xl">
                <CurrencySelector />
                <LangToggle />
              </div>
            </details>
            <TrackedWhatsApp
              message={HELP_MSG}
              aria-label="WhatsApp"
              className="text-burgundy hover:bg-burgundy-100 hidden size-11 items-center justify-center rounded-full lg:flex"
              event="header_whatsapp"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
            </TrackedWhatsApp>
            <Link
              href="/contact?type=quote#enquiry"
              className="btn-lux btn-gold text-ink hidden h-11 items-center rounded-full px-6 text-xs font-semibold md:inline-flex"
            >
              <L en="Get a Quote" ar="احصل على عرض" />
            </Link>
            <button
              className="text-burgundy active:bg-burgundy-100 flex size-12 items-center justify-center rounded-full lg:hidden"
              aria-label="Open menu"
              aria-expanded={drawer}
              onClick={() => setDrawer(true)}
            >
              <Menu className="size-6" />
            </button>
          </div>
        </div>

        {mega && show("/holidays") && (
          <div className="text-ink absolute inset-x-0 top-full hidden border-t border-neutral-200 bg-white shadow-xl lg:block">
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
                          className="text-ink/80 hover:text-gold-deep"
                        >
                          {d.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="bg-neutral-50 py-3 text-center text-xs tracking-widest uppercase">
              <Link href="/holidays" className="text-burgundy font-semibold">
                <L en="View all holiday packages" ar="عرض جميع باقات العطلات" /> →
              </Link>
            </div>
          </div>
        )}
      </header>

      <MobileDrawer open={drawer} onClose={() => setDrawer(false)} />
    </>
  );
}
