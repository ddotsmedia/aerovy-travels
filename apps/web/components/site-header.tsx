"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, MessageCircle } from "lucide-react";
import { regions, destinationsByRegion } from "@/lib/travel-data";
import { CurrencySelector } from "./currency-selector";
import { LangToggle } from "./lang-toggle";
import { L, useLang } from "@/lib/use-lang";
import { TrackedWhatsApp } from "./whatsapp-button";
import { MobileDrawer } from "./mobile/mobile-drawer";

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
      className={`hover:text-champagne inline-flex min-h-11 items-center gap-1 border-b-2 transition-colors ${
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
    setDrawer(false);
  }, [pathname]);

  // Transparent over the homepage hero, solid white elsewhere / after 80px.
  const overHero = pathname === "/" && !scrolled && !mega && !drawer;

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full pt-[env(safe-area-inset-top)] transition-colors duration-300 ${
          overHero
            ? "bg-gradient-to-b from-[rgba(74,20,32,0.92)] to-[rgba(74,20,32,0)] text-white"
            : "bg-burgundy text-white shadow-md"
        }`}
        onMouseLeave={() => setMega(false)}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:h-[76px] lg:px-8">
          <Link href="/" className="flex h-11 shrink-0 items-center" aria-label="Aerovy Travels">
            <Image
              src="/brand/aerovy-logo-white.svg"
              alt="Aerovy Travels"
              width={62}
              height={44}
              priority
              className="h-9 w-auto lg:h-11"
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
            <div className="hidden md:block">
              <LangToggle glass />
            </div>
            <TrackedWhatsApp
              message={HELP_MSG}
              aria-label="WhatsApp"
              className="hidden size-11 items-center justify-center rounded-full hover:bg-white/10 lg:flex"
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
              className="flex size-12 items-center justify-center rounded-full active:bg-white/10 lg:hidden"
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

      <MobileDrawer open={drawer} onClose={() => setDrawer(false)} />
    </>
  );
}
