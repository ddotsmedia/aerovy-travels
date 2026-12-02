import Link from "next/link";
import { ArrowRight, FileCheck2, Hotel, Palmtree, Plane } from "lucide-react";
import { L } from "@/lib/use-lang";

const tiles = [
  {
    Icon: Plane,
    href: "/flights",
    en: "Flights",
    ar: "الطيران",
    d: "Best fares, quoted in 30 minutes.",
    da: "أفضل الأسعار خلال 30 دقيقة.",
  },
  {
    Icon: Hotel,
    href: "/hotels",
    en: "Hotels",
    ar: "الفنادق",
    d: "Hand-picked stays worldwide.",
    da: "إقامات مختارة حول العالم.",
  },
  {
    Icon: FileCheck2,
    href: "/visa",
    en: "Visa",
    ar: "التأشيرة",
    d: "Guided visas for UAE residents.",
    da: "تأشيرات لمقيمي الإمارات.",
  },
  {
    Icon: Palmtree,
    href: "/holidays",
    en: "Holidays",
    ar: "العطلات",
    d: "Handcrafted holiday packages.",
    da: "باقات عطلات مصممة لك.",
  },
];

/** "Quick start" strip that overlaps the bottom of the hero. */
export function QuickStart() {
  return (
    <section className="bg-burgundy px-4 pb-14 sm:px-6 lg:px-8" aria-label="Quick start">
      <ul className="relative mx-auto -mt-16 grid max-w-6xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {tiles.map(({ Icon, href, en, ar, d, da }) => (
          <li key={href}>
            <Link
              href={href}
              className="group text-ink flex h-full min-h-44 flex-col rounded-2xl border border-white/60 bg-white p-4 shadow-[0_18px_40px_-18px_rgba(42,10,20,.55)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_50px_-18px_rgba(42,10,20,.65)] sm:p-6"
            >
              <span className="border-champagne text-burgundy flex size-12 items-center justify-center rounded-full border-2 bg-white">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="font-display text-burgundy mt-3 text-lg font-semibold sm:text-xl">
                <L en={en} ar={ar} />
              </span>
              <span className="text-ink/75 mt-1 mb-3 text-xs sm:text-sm">
                <L en={d} ar={da} />
              </span>
              <ArrowRight
                className="text-burgundy mt-auto size-5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
