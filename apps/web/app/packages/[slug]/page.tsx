import Image from "next/image";
import { notFound } from "next/navigation";
import { Check, X, Moon } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PackageCard } from "@/components/package-card";
import { PackageBooking } from "@/components/package-booking";
import { Price } from "@/components/price";
import { TrustStrip, paymentsEnabled } from "@/components/trust-strip";
import { getDestination, getRegion } from "@/lib/travel-data";
import { getPackage, instalmentOption, publishedPackages } from "@/lib/server/store";
import { L } from "@/lib/use-lang";
import { abs, pageMeta } from "@/lib/seo";
import { StickyCta } from "@/components/mobile/sticky-cta";
import { ShareButton } from "@/components/mobile/share-button";
import { SnapCarousel } from "@/components/snap-carousel";

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P) {
  const p = await getPackage((await params).slug);
  if (!p) return {};
  const d = getDestination(p.destination);
  return pageMeta({
    title: p.seoTitle || `${d?.name ?? p.title} Holiday Packages from Abu Dhabi | Aerovy`,
    description:
      p.seoDescription ||
      `${p.title}: ${p.nights} nights from AED ${p.priceFrom.toLocaleString("en")} per person. ${p.highlights.slice(0, 2).join(", ")}.`,
    path: `/packages/${p.slug}`,
    image: p.ogImage || p.images[0],
  });
}

export default async function PackagePage({ params }: P) {
  const p = await getPackage((await params).slug);
  const inst = await instalmentOption();
  if (!p) notFound();
  const d = getDestination(p.destination);
  const r = getRegion(p.region);
  const related = (await publishedPackages())
    .filter((x) => x.slug !== p.slug && (x.region === p.region || x.destination !== p.destination))
    .slice(0, 3);
  const path = `/packages/${p.slug}`;

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Holidays", path: "/holidays" },
          ...(r ? [{ name: r.name, path: `/holidays/${r.slug}` }] : []),
          { name: p.title, path },
        ]}
      />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-[1fr_380px] lg:px-8">
        <div className="min-w-0 space-y-10">
          <header>
            <h1 className="page-band rounded-xl px-5 py-4 text-3xl font-bold sm:text-4xl">
              {p.title} from Abu Dhabi & Dubai
            </h1>
            <p className="text-ink/70 mt-3 flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1">
                <Moon className="size-4" aria-hidden="true" /> {p.nights} nights
              </span>
              <span>
                From <Price aed={p.priceFrom} className="text-burgundy text-xl font-bold" /> per
                person
              </span>
            </p>
            {inst?.enabled && (
              <p className="text-ink/80 mt-3 text-sm font-semibold">
                <L en={inst.text_en} ar={inst.text_ar || inst.text_en} />
              </p>
            )}
            <ShareButton title={p.title} text={`${p.title} | Aerovy Travels`} className="mt-4" />
          </header>

          <div className="grid gap-3 sm:grid-cols-3">
            {(p.images.length ? p.images : [d?.image ?? "/opengraph-image"])
              .slice(0, 3)
              .map((src, i) => (
                <div
                  key={src + i}
                  className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${i === 0 ? "sm:col-span-3 sm:aspect-[16/7]" : ""}`}
                >
                  <Image
                    src={src}
                    alt={`${p.title} photo ${i + 1}`}
                    fill
                    sizes={i === 0 ? "(max-width: 1024px) 100vw, 760px" : "33vw"}
                    priority={i === 0}
                    className="object-cover"
                  />
                </div>
              ))}
          </div>

          <section aria-labelledby="hl">
            <h2 id="hl" className="text-burgundy text-2xl font-semibold">
              Highlights
            </h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {p.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <Check className="text-gold mt-1 size-4 shrink-0" aria-hidden="true" /> {h}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="it">
            <h2 id="it" className="text-burgundy text-2xl font-semibold">
              Day-by-day itinerary
            </h2>
            <div className="divide-champagne/50 border-champagne/50 mt-3 divide-y rounded-2xl border bg-white">
              {p.itinerary.map((it) => (
                <details key={it.day} className="group" open={it.day === 1}>
                  <summary className="flex min-h-12 cursor-pointer items-center gap-3 px-5 py-3 font-medium">
                    <span className="bg-burgundy text-champagne flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold">
                      {it.day}
                    </span>
                    {it.title}
                  </summary>
                  <p className="text-ink/75 px-5 ps-16 pb-4 text-sm">{it.desc}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="grid gap-6 sm:grid-cols-2" aria-label="Inclusions and exclusions">
            <div>
              <h2 className="text-burgundy text-xl font-semibold">Included</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {p.inclusions.map((x) => (
                  <li key={x} className="flex gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-[#3f9b5d]" aria-hidden="true" />{" "}
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-burgundy text-xl font-semibold">Not included</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {p.exclusions.map((x) => (
                  <li key={x} className="flex gap-2">
                    <X className="text-danger mt-0.5 size-4 shrink-0" aria-hidden="true" /> {x}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {p.hotels.length > 0 && (
            <section aria-labelledby="ho">
              <h2 id="ho" className="text-burgundy text-2xl font-semibold">
                Hotel options
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {p.hotels.map((h) => (
                  <div key={h.tier} className="card-lux bg-ivory p-4">
                    <p className="text-gold text-xs font-semibold tracking-widest uppercase">
                      {h.tier}
                    </p>
                    <p className="mt-1 font-medium">{h.name}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section aria-labelledby="tc">
            <h2 id="tc" className="text-burgundy text-xl font-semibold">
              Terms
            </h2>
            <p className="text-ink/70 mt-2 text-sm">{p.terms}</p>
          </section>
        </div>

        <aside id="enquiry" className="scroll-mt-24 lg:sticky lg:top-24 lg:self-start">
          <PackageBooking
            slug={p.slug}
            title={p.title}
            priceFrom={p.priceFrom}
            path={path}
            payEnabled={paymentsEnabled()}
          />
        </aside>
      </div>

      <TrustStrip />
      <StickyCta
        price={`AED ${p.priceFrom.toLocaleString("en")}`}
        waMessage={`Hi Aerovy, I am interested in ${p.title} (${abs(path)}). Travel dates: __, Travellers: __`}
        event="sticky_package"
      />

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-burgundy mb-6 text-2xl font-semibold">Related packages</h2>
          <SnapCarousel
            label="Related packages"
            grid="md:grid-cols-2 lg:grid-cols-3"
            itemClass="w-[84%] max-w-sm"
          >
            {related.map((x) => (
              <PackageCard key={x.id} p={x} />
            ))}
          </SnapCarousel>
        </section>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          name: p.title,
          description: p.highlights.join(", "),
          image: p.images,
          touristType: "Leisure",
          itinerary: p.itinerary.map((i) => ({
            "@type": "TouristAttraction",
            name: i.title,
            description: i.desc,
          })),
          offers: {
            "@type": "Offer",
            price: p.priceFrom,
            priceCurrency: "AED",
            availability: "https://schema.org/InStock",
            url: abs(path),
          },
        }}
      />
    </>
  );
}
