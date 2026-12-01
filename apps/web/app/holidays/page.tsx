import { PackageCard } from "@/components/package-card";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { TrustStrip } from "@/components/trust-strip";
import { regions } from "@/lib/travel-data";
import { publishedPackages } from "@/lib/server/store";
import { pageMeta } from "@/lib/seo";
import { L } from "@/lib/use-lang";

export const metadata = pageMeta({
  title: "Holiday Packages from Abu Dhabi & Dubai | Aerovy Travels",
  description:
    "Browse holiday packages from the UAE: Georgia, Turkey, Maldives, Thailand, Bali, Kenya and more. Filter by region, budget and nights.",
  path: "/holidays",
});

const budgets = [
  { v: "", l: "Any budget" },
  { v: "0-3000", l: "Under AED 3,000" },
  { v: "3000-5000", l: "AED 3,000 - 5,000" },
  { v: "5000-99999", l: "AED 5,000+" },
];
const nightOpts = [
  { v: "", l: "Any length" },
  { v: "0-5", l: "Up to 5 nights" },
  { v: "6-7", l: "6-7 nights" },
  { v: "8-99", l: "8+ nights" },
];
const sel =
  "border-[#e9dfcf] text-ink h-12 w-full rounded-xl border bg-white px-4 text-base focus:border-burgundy outline-none";

export default async function HolidaysPage({
  searchParams,
}: {
  searchParams: Promise<{ region?: string; budget?: string; nights?: string }>;
}) {
  const q = await searchParams;
  const range = (v?: string) => (v?.match(/^(\d+)-(\d+)$/) ? v.split("-").map(Number) : null);
  const b = range(q.budget);
  const n = range(q.nights);
  const all = await publishedPackages();
  const list = all.filter(
    (p) =>
      (!q.region || p.region === q.region) &&
      (!b || (p.priceFrom >= b[0]! && p.priceFrom <= b[1]!)) &&
      (!n || (p.nights >= n[0]! && p.nights <= n[1]!)),
  );

  return (
    <>
      <PageHero
        title="Holiday Packages from Abu Dhabi & Dubai"
        sub="Handcrafted trips with hotels, transfers and experiences. Prices are per person; flights can be added on request."
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Holidays", path: "/holidays" },
        ]}
      />
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <form method="get" className="mb-8 grid gap-3 sm:grid-cols-4" aria-label="Filter packages">
          <select name="region" defaultValue={q.region ?? ""} className={sel} aria-label="Region">
            <option value="">All regions</option>
            {regions.map((r) => (
              <option key={r.slug} value={r.slug}>
                {r.name}
              </option>
            ))}
          </select>
          <select name="budget" defaultValue={q.budget ?? ""} className={sel} aria-label="Budget">
            {budgets.map((o) => (
              <option key={o.v} value={o.v}>
                {o.l}
              </option>
            ))}
          </select>
          <select name="nights" defaultValue={q.nights ?? ""} className={sel} aria-label="Nights">
            {nightOpts.map((o) => (
              <option key={o.v} value={o.v}>
                {o.l}
              </option>
            ))}
          </select>
          <button className="btn-lux bg-burgundy hover:bg-burgundy-dark h-12 rounded-full text-xs font-semibold text-white">
            <L en="Filter" ar="تصفية" />
          </button>
        </form>
        {list.length === 0 ? (
          <p className="text-ink/70 py-16 text-center">
            No packages match those filters. Try widening your search or{" "}
            <a href="/contact?type=quote#enquiry" className="text-burgundy underline">
              ask us for a custom quote
            </a>
            .
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p, i) => (
              <PackageCard key={p.id} p={p} priority={i < 3} />
            ))}
          </div>
        )}
      </section>
      <TrustStrip />
    </>
  );
}
