"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Clock, Search, X } from "lucide-react";
import { FlightSearch } from "./flight-search";
import { L } from "@/lib/use-lang";
import { readRecent, type RecentSearch } from "@/lib/mobile-ui";
import { useIsMobile, useModal } from "@/lib/use-modal";
import { airportByCode } from "@/lib/airports";

type Summary = { from: string; to: string; date: string; pax: number };

/**
 * Desktop: the flight search card inline. Mobile: a compact "Where to?" pill (plus recent-search chips)
 * that opens the same form as a full-screen sheet. One FlightSearch instance, so state is shared.
 */
export function FlightSearchBox({ defaultTo = "" }: { defaultTo?: string }) {
  const mobile = useIsMobile();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [recent, setRecent] = useState<RecentSearch[]>([]);
  const [sum, setSum] = useState<Summary>({ from: "AUH", to: defaultTo, date: "", pax: 1 });
  const sheet = useRef<HTMLDivElement>(null);
  const close = () => setOpen(false);
  useModal(open && mobile, close, sheet);

  useEffect(() => close(), [pathname]);
  useEffect(() => {
    const load = () => setRecent(readRecent());
    load();
    const openSheet = () => setOpen(true);
    const onSum = (e: Event) => setSum((e as CustomEvent<Summary>).detail);
    window.addEventListener("aerovy:recent", load);
    window.addEventListener("aerovy:open-search", openSheet);
    window.addEventListener("aerovy:prefill", openSheet);
    window.addEventListener("aerovy:search-summary", onSum);
    return () => {
      window.removeEventListener("aerovy:recent", load);
      window.removeEventListener("aerovy:open-search", openSheet);
      window.removeEventListener("aerovy:prefill", openSheet);
      window.removeEventListener("aerovy:search-summary", onSum);
    };
  }, []);

  const city = (c: string) => (c ? (airportByCode(c)?.city ?? c) : "");
  const fmt = (iso: string) =>
    iso
      ? new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" })
      : "";

  return (
    <div id="search" className="scroll-mt-24">
      {/* Mobile pill */}
      <div className="md:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          className="text-ink flex w-full items-center gap-3 rounded-2xl bg-white p-4 text-start shadow-2xl transition active:scale-[.98]"
        >
          <span className="bg-burgundy-tint text-burgundy-light ring-burgundy-200 flex size-11 shrink-0 items-center justify-center rounded-full ring-1">
            <Search className="size-5" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="text-burgundy block text-lg leading-tight font-semibold">
              {sum.to ? (
                <>
                  {sum.from} → {sum.to}
                </>
              ) : (
                <L en="Where to?" ar="إلى أين؟" />
              )}
            </span>
            <span className="text-ink/75 block truncate text-sm">
              {city(sum.from) || "Abu Dhabi"}
              {sum.to ? ` → ${city(sum.to)}` : ""} · {sum.date ? fmt(sum.date) : "Any dates"} ·{" "}
              {sum.pax} {sum.pax > 1 ? "travellers" : "traveller"}
            </span>
          </span>
        </button>
        {recent.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Recent searches">
            {recent.map((r) => (
              <li key={r.label}>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(true);
                    window.dispatchEvent(new CustomEvent("aerovy:refill", { detail: r }));
                  }}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/40 bg-white/10 px-4 text-sm text-white transition active:scale-95 active:bg-white/20"
                >
                  <Clock className="size-3.5" aria-hidden="true" />
                  {r.label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* The form: inline from md, full-screen sheet on mobile when open */}
      <div
        ref={sheet}
        tabIndex={-1}
        role={open ? "dialog" : undefined}
        aria-modal={open ? true : undefined}
        aria-label={open ? "Search flights" : undefined}
        className={
          open
            ? "sheet-in fixed inset-0 z-[70] overflow-y-auto overscroll-contain bg-white outline-none md:static md:z-auto md:animate-none md:overflow-visible md:bg-transparent [&_.fs-card]:rounded-none [&_.fs-card]:shadow-none md:[&_.fs-card]:rounded-2xl md:[&_.fs-card]:shadow-2xl"
            : "hidden md:block"
        }
      >
        {open && (
          <div className="border-champagne/50 sticky top-0 z-20 flex items-center justify-between border-b bg-white px-4 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2 md:hidden">
            <h2 className="text-burgundy text-lg font-semibold">
              <L en="Search" ar="بحث" />
            </h2>
            <button
              type="button"
              onClick={close}
              aria-label="Close search"
              className="text-ink flex size-12 items-center justify-center rounded-full active:bg-black/5"
            >
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>
        )}
        <FlightSearch defaultTo={defaultTo} />
      </div>
    </div>
  );
}
