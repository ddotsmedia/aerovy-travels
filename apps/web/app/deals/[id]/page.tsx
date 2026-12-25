import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppCta } from "@/components/whatsapp-button";
import { Price } from "@/components/price";
import { CountdownTimer } from "@/components/ui/countdown-timer";
import { savingPct } from "@/lib/deal-util";
import { StickyCta } from "@/components/mobile/sticky-cta";
import { ShareButton } from "@/components/mobile/share-button";
import { JsonLd } from "@/components/JsonLd";
import { activeDeals } from "@/lib/server/store";
import { abs, pageMeta } from "@/lib/seo";

type P = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: P) {
  const { id } = await params;
  const d = (await activeDeals()).find((x) => x.id === id);
  if (!d) return {};
  return pageMeta({
    title: d.seoTitle || `${d.title} Deal from the UAE | Aerovy Travels`,
    description:
      d.seoDescription ||
      `${d.title} from AED ${d.priceNow.toLocaleString("en")} per person. Limited-time offer. Enquire or book on WhatsApp.`,
    path: `/deals/${d.id}`,
    image: d.ogImage || d.image,
  });
}

export default async function DealPage({ params }: P) {
  const { id } = await params;
  const d = (await activeDeals()).find((x) => x.id === id);
  if (!d) notFound();
  const path = `/deals/${d.id}`;
  const pct = savingPct(d);
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Deals", path: "/deals" },
          { name: d.title, path },
        ]}
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-[1fr_380px] lg:px-8">
        <div>
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
            <Image
              src={d.image}
              alt={d.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 700px"
              className="object-cover"
            />
          </div>
          <h1 className="page-band mt-6 rounded-xl px-5 py-4 text-3xl font-bold sm:text-4xl">
            {d.title}
          </h1>
          {d.route && <p className="text-ink/70">{d.route}</p>}
          <ShareButton title={d.title} text={`${d.title} | Aerovy Travels`} className="mt-3" />
          <p className="mt-4 flex flex-wrap items-baseline gap-3">
            <Price aed={d.priceNow} className="text-burgundy text-3xl font-bold" />
            <Price aed={d.priceWas} className="text-ink/50 line-through" />
            {pct > 0 && (
              <span className="text-burgundy-light ring-burgundy-200 rounded-full bg-white px-3 py-1 text-xs font-semibold ring-1">
                Save {pct}%
              </span>
            )}
          </p>
          <p className="text-ink/70 mt-2 text-sm">
            <CountdownTimer endDate={d.validUntil} label="Offer ends in" />
          </p>
          {d.packageSlug && (
            <Link
              href={`/packages/${d.packageSlug}`}
              className="text-burgundy mt-4 inline-block text-sm font-semibold underline"
            >
              View full itinerary and inclusions
            </Link>
          )}
        </div>
        <aside
          id="enquiry"
          className="card-lux h-fit scroll-mt-24 bg-white p-5 shadow-xl lg:sticky lg:top-24"
        >
          <h2 className="text-burgundy text-xl font-semibold">Book this deal</h2>
          <hr className="divider-champagne my-3" />
          <EnquiryForm
            source={`deal:${d.id}`}
            destination={d.title}
            destinationEditable={false}
            cta="Book / Get quote"
          />
          <div className="mt-3">
            <WhatsAppCta name={d.title} path={path} label="WhatsApp" className="w-full" />
          </div>
        </aside>
      </div>
      <StickyCta
        price={`AED ${d.priceNow.toLocaleString("en")}`}
        waMessage={`Hi Aerovy, I am interested in ${d.title} (${abs(path)}). Travel dates: __, Travellers: __`}
        event="sticky_deal"
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Offer",
          name: d.title,
          price: d.priceNow,
          priceCurrency: "AED",
          priceValidUntil: d.validUntil,
          url: abs(path),
          availability: "https://schema.org/InStock",
        }}
      />
    </>
  );
}
