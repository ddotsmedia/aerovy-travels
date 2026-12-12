import Link from "next/link";
import { DealCard } from "@/components/deals/deal-card";
import { DealsCarousel } from "@/components/deals/deals-carousel";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { activeDeals } from "@/lib/server/store";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Holiday, Flight & Visa Deals from the UAE | Aerovy Travels",
  description:
    "Limited-time travel deals from Abu Dhabi and Dubai: holiday packages, flight offers and visa services. Book online or on WhatsApp.",
  path: "/deals",
});

const tabs = [
  { key: "package", label: "Holiday Packages" },
  { key: "flight", label: "Flight Deals" },
  { key: "visa", label: "Visa Offers" },
] as const;

export default async function DealsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const current = tabs.find((t) => t.key === tab)?.key ?? "package";
  const deals = await activeDeals(current);
  const featured = (await activeDeals("package")).slice(0, 6);

  return (
    <>
      <PageHero
        title="Travel Deals from Abu Dhabi & Dubai"
        sub="Limited-time offers on holidays, flights and visas. Expired deals disappear automatically."
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Deals", path: "/deals" },
        ]}
      />
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div role="tablist" aria-label="Deal types" className="mb-8 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <Link
              key={t.key}
              role="tab"
              aria-selected={current === t.key}
              href={`/deals?tab=${t.key}`}
              className={`btn-lux inline-flex min-h-11 items-center rounded-full border px-5 text-xs font-semibold ${
                current === t.key
                  ? "bg-burgundy border-burgundy text-white"
                  : "border-burgundy text-burgundy hover:bg-burgundy-100"
              }`}
            >
              {t.label}
            </Link>
          ))}
        </div>
        {deals.length === 0 ? (
          <p className="text-ink/70 py-12 text-center">
            No active offers here right now. Message us on WhatsApp for the latest prices.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {deals.map((d, i) => (
              <DealCard key={d.id} deal={{ ...d }} priority={i < 3} />
            ))}
          </div>
        )}
        {current !== "package" && featured.length > 0 && (
          <div className="mt-16">
            <h2 className="text-burgundy mb-4 text-2xl font-semibold">Holiday package deals</h2>
            <DealsCarousel deals={featured.map((d) => ({ ...d }))} />
          </div>
        )}
      </section>
    </>
  );
}
