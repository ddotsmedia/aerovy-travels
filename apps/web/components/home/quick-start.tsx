import Link from "next/link";
import { ArrowRight, FileCheck2, Hotel, Palmtree, Plane } from "lucide-react";
import { L } from "@/lib/use-lang";
import { isHidden } from "@/lib/pages";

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
export function QuickStart({ hidden = [] }: { hidden?: string[] }) {
  return (
    <section className="bg-ivory px-4 py-10 sm:px-6 lg:px-8" aria-label="Quick start">
      <ul className="relative mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {tiles
          .filter((t) => !isHidden(t.href, hidden))
          .map(({ Icon, href, en, ar, d, da }) => (
            <li key={href}>
              <Link
                href={href}
                className="group text-ink hover:border-gold-accent flex h-full min-h-40 flex-col rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6"
              >
                <span className="bg-burgundy text-champagne flex size-12 items-center justify-center rounded-full">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-display text-burgundy mt-3 text-lg font-semibold sm:text-xl">
                  <L en={en} ar={ar} />
                </span>
                <span className="text-ink/75 mt-1 mb-3 text-xs sm:text-sm">
                  <L en={d} ar={da} />
                </span>
                <ArrowRight
                  className="text-gold-deep mt-auto size-5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
      </ul>
    </section>
  );
}
