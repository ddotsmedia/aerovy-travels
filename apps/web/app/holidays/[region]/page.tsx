import { notFound } from "next/navigation";
import Link from "next/link";
import { PackageCard } from "@/components/package-card";
import { DestinationCard } from "@/components/destination-card";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { WhatsAppCta } from "@/components/whatsapp-button";
import { destinationsByRegion, getRegion, regions } from "@/lib/travel-data";
import { publishedPackages } from "@/lib/server/store";
import { pageMeta } from "@/lib/seo";
import { SnapCarousel } from "@/components/snap-carousel";

type P = { params: Promise<{ region: string }> };

export function generateStaticParams() {
  return regions.map((r) => ({ region: r.slug }));
}

export async function generateMetadata({ params }: P) {
  const r = getRegion((await params).region);
  if (!r) return {};
  return pageMeta({
    title: `${r.name} Holiday Packages from the UAE | Aerovy Travels`,
    description: `${r.name} holiday packages from Abu Dhabi and Dubai. ${r.blurb} Get a free quote.`,
    path: `/holidays/${r.slug}`,
  });
}

export default async function RegionPage({ params }: P) {
  const r = getRegion((await params).region);
  if (!r) notFound();
  const dests = destinationsByRegion(r.slug);
  const pkgs = (await publishedPackages()).filter((p) => p.region === r.slug);
  return (
    <>
      <PageHero
        title={`${r.name} Holiday Packages from Abu Dhabi & Dubai`}
        sub={`${r.blurb} Our UAE-based team books your hotels, transfers and tours, and helps with visas.`}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Holidays", path: "/holidays" },
          { name: r.name, path: `/holidays/${r.slug}` },
        ]}
      />
      <section className="mx-auto max-w-7xl space-y-14 px-4 pb-16 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-burgundy mb-6 text-2xl font-semibold">Destinations in {r.name}</h2>
          <SnapCarousel
            label="Destinations"
            grid="md:grid-cols-3 lg:grid-cols-4"
            itemClass="w-[62%] max-w-[14rem]"
          >
            {dests.map((d) => (
              <DestinationCard
                key={d.slug}
                d={d}
                from={pkgs.find((p) => p.destination === d.slug)?.priceFrom}
              />
            ))}
          </SnapCarousel>
        </div>
        {pkgs.length > 0 && (
          <div>
            <h2 className="text-burgundy mb-6 text-2xl font-semibold">Packages</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pkgs.map((p) => (
                <PackageCard key={p.id} p={p} />
              ))}
            </div>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/contact?type=quote#enquiry"
            className="btn-lux bg-burgundy hover:bg-burgundy-dark inline-flex h-12 items-center rounded-full px-8 text-xs font-semibold text-white"
          >
            Get a free quote
          </Link>
          <WhatsAppCta name={`${r.name} holidays`} path={`/holidays/${r.slug}`} />
        </div>
      </section>
    </>
  );
}
