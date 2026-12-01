"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Menu, MessageCircle, Phone, Plane } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { waLink, waContextMessage } from "@/lib/whatsapp";
import { L } from "@/lib/use-lang";
import { openMenu } from "@/lib/mobile-ui";
import { trackLead } from "@/components/whatsapp-button";

const item =
  "flex h-16 flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition active:scale-95 active:bg-white/10";

/** Fixed app-style bottom bar (< 768px). Hidden on /admin and while the keyboard is open. */
export function BottomBar() {
  const pathname = usePathname();
  const [kbd, setKbd] = useState(false);
  const [title, setTitle] = useState("");

  // Page title for the prefilled WhatsApp text (read after mount to keep SSR and client markup equal).
  useEffect(() => {
    const t = window.setTimeout(() => setTitle(document.title.split("|")[0]!.trim()), 300);
    return () => window.clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const on = () => setKbd(window.innerHeight - vv.height > 150);
    vv.addEventListener("resize", on);
    return () => vv.removeEventListener("resize", on);
  }, []);

  if (pathname.startsWith("/admin") || kbd) return null;
  const is = (p: string) => (p === "/" ? pathname === "/" : pathname.startsWith(p));
  const act = (p: string) => (is(p) ? "text-champagne" : "text-white/90");
  const msg =
    pathname === "/" || !title
      ? "Hi Aerovy, I'd like some help planning a trip."
      : waContextMessage(title, `${siteConfig.website}${pathname}`);

  return (
    <nav
      aria-label="App bar"
      className="bg-burgundy fixed inset-x-0 bottom-0 z-40 flex items-end border-t border-white/10 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(0,0,0,.18)] md:hidden"
    >
      <Link href="/" aria-current={is("/") ? "page" : undefined} className={`${item} ${act("/")}`}>
        <Home className="size-5" aria-hidden="true" />
        <L en="Home" ar="الرئيسية" />
      </Link>
      <Link
        href="/flights"
        aria-current={is("/flights") ? "page" : undefined}
        className={`${item} ${act("/flights")}`}
      >
        <Plane className="size-5" aria-hidden="true" />
        <L en="Flights" ar="الطيران" />
      </Link>
      <a
        href={waLink(msg)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        onClick={() => trackLead("app_bar_whatsapp", pathname)}
        className="flex h-16 flex-1 flex-col items-center justify-center text-[11px] font-semibold text-white"
      >
        <span className="bg-champagne text-burgundy-dark -mt-6 flex size-14 items-center justify-center rounded-full shadow-lg ring-4 ring-[#6B1E2E] transition active:scale-95">
          <MessageCircle className="size-6" aria-hidden="true" />
        </span>
        <span className="mt-0.5">WhatsApp</span>
      </a>
      <a href={`tel:${siteConfig.phone}`} className={`${item} text-white/90`}>
        <Phone className="size-5" aria-hidden="true" />
        <L en="Call" ar="اتصل" />
      </a>
      <button type="button" onClick={openMenu} className={`${item} text-white/90`}>
        <Menu className="size-5" aria-hidden="true" />
        <L en="Menu" ar="القائمة" />
      </button>
    </nav>
  );
}
