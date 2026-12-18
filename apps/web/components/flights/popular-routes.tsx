"use client";

import Image from "next/image";
import { ArrowRight, Plane } from "lucide-react";
import { L } from "@/lib/use-lang";
import { SnapCarousel } from "./../snap-carousel";

export type RouteCard = {
  code: string;
  city: string;
  country: string;
  image: string;
  fareFrom?: number;
};

// "Get best fare" prefills the search on this page, or opens /flights with the route prefilled.
function prefill(code: string) {
  const box = document.getElementById("search");
  if (!box) {
    window.location.assign("/flights?to=" + encodeURIComponent(code));
    return;
  }
  window.dispatchEvent(new CustomEvent("aerovy:prefill", { detail: { to: code } }));
  box.scrollIntoView({ behavior: "smooth", block: "center" });
}

export function PopularRoutes({ routes }: { routes: RouteCard[] }) {
  return (
    <SnapCarousel
      label="Popular routes"
      grid="md:grid-cols-3 lg:grid-cols-4"
      itemClass="w-[72%] max-w-[16rem]"
    >
      {routes.map((r, i) => (
        <div
          key={r.code}
          className="text-ink hover:border-gold-accent h-full overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="relative aspect-[4/3]">
            <Image
              src={r.image}
              alt={`${r.city}, ${r.country}`}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 72vw"
              loading={i < 2 ? "eager" : "lazy"}
              className="object-cover"
            />
            <span className="text-burgundy-light ring-burgundy-200 absolute start-2 top-2 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold ring-1">
              <Plane className="size-3" aria-hidden="true" /> AUH/DXB → {r.code}
            </span>
          </div>
          <div className="p-3 sm:p-4">
            <h3 className="font-display text-burgundy text-base font-semibold sm:text-lg">
              {r.city}
            </h3>
            {r.fareFrom ? (
              <p className="text-ink/80 text-xs">
                <L en="From" ar="من" /> AED {r.fareFrom.toLocaleString("en")}
              </p>
            ) : (
              <p className="text-ink/70 text-xs">{r.country}</p>
            )}
            <button
              type="button"
              onClick={() => prefill(r.code)}
              className="text-gold-deep mt-2 inline-flex min-h-11 items-center gap-1 text-xs font-semibold hover:underline"
              aria-label={`Get best fare to ${r.city}`}
            >
              <L en="Get best fare" ar="احصل على أفضل سعر" />
              <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>
        </div>
      ))}
    </SnapCarousel>
  );
}
