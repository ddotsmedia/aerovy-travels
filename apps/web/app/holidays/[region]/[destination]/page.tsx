import { notFound } from "next/navigation";
import Link from "next/link";
import { PackageCard } from "@/components/package-card";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { WhatsAppCta } from "@/components/whatsapp-button";
import { JsonLd } from "@/components/JsonLd";
import { getDestination, getRegion } from "@/lib/travel-data";
import { publishedPackages } from "@/lib/server/store";
import { pageMeta } from "@/lib/seo";

type P = { params: Promise<{ region: string; destination: string }> };

export async function generateMetadata({ params }: P) {
  const { region, destination } = await params;
  const d = getDestination(destination);
  if (!d || d.region !== region) return {};
  return pageMeta({
    title: `${d.name} Tour Package from UAE | Aerovy Travels`,
    description: `${d.name} holiday packages from Abu Dhabi and Dubai. Send your travel dates and Aerovy Travels will suggest options.`,
    path: `/holidays/${region}/${d.slug}`,
    image: d.image,
  });
}

export default async function DestinationPage({ params }: P) {
  const { region, destination } = await params;
  const d = getDestination(destination);
  const r = getRegion(region);
  if (!d || !r || d.region !== region) notFound();
  const pkgs = (await publishedPackages()).filter((p) => p.destination === d.slug);
  const path = `/holidays/${r.slug}/${d.slug}`;
  return (
    <>
      <PageHero
        title={`${d.name} Holiday Packages from Abu Dhabi & Dubai`}
        sub={d.intro}
        image={d.image}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Holidays", path: "/holidays" },
          { name: r.name, path: `/holidays/${r.slug}` },
          { name: d.name, path },
        ]}
      />
      <section className="mx-auto max-w-7xl space-y-12 px-4 pb-16 sm:px-6 lg:px-8">
        {pkgs.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pkgs.map((p) => (
              <PackageCard key={p.id} p={p} priority />
            ))}
          </div>
        ) : (
          <p className="text-ink/70">
            We are preparing {d.name} packages. Ask us for a custom itinerary below.
          </p>
        )}
        <div className="card-lux bg-ivory p-6">
          <h2 className="text-burgundy text-2xl font-semibold">{d.name} visa for UAE residents</h2>
          <p className="text-ink/80 mt-2">{d.visa}</p>
          <Link
            href="/visa"
            className="text-burgundy mt-3 inline-block text-sm font-semibold underline"
          >
            Visa services
          </Link>
        </div>
        <p className="text-ink/80">
          Looking for a {d.name} tour package from UAE? Aerovy Travels arranges {d.name} holiday
          packages from Dubai and Abu Dhabi. Check the{" "}
          <Link href="/visa" className="text-burgundy underline">
            visa
          </Link>{" "}
          requirements and{" "}
          <Link href="/contact" className="text-burgundy underline">
            contact us
          </Link>{" "}
          with your dates.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/contact?type=quote&dest=${d.slug}#enquiry`}
            className="btn-lux btn-gold text-ink inline-flex h-12 items-center rounded-full px-8 text-xs font-semibold"
          >
            Get a free quote
          </Link>
          <WhatsAppCta name={`${d.name} holiday`} path={path} />
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristDestination",
          name: d.name,
          description: d.intro,
          image: d.image,
        }}
      />
    </>
  );
}
