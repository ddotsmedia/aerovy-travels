import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FlightSearchBox } from "@/components/flights/flight-search-shell";
import { WhatsAppCta } from "@/components/whatsapp-button";
import { JsonLd } from "@/components/JsonLd";
import { TrustStrip } from "@/components/trust-strip";
import { StickyCta } from "@/components/mobile/sticky-cta";
import { FactsTable, FaqList, LinkList, QuickAnswer } from "@/components/seo/blocks";
import { routes, routeBySlug, routeSlugParam, routePath } from "@/content/flights/routes";
import { CONTENT_UPDATED, fmtDate } from "@/content/seo/meta";
import {
  quickAnswer,
  relatedRoutes,
  routeDescription,
  routeFacts,
  routeFaqs,
  routeTitle,
} from "@/lib/route-content";
import { activeRoutes } from "@/lib/server/store";
import { abs, faqLd, pageMeta, serviceLd, webPageLd } from "@/lib/seo";

type Props = { params: Promise<{ route: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return routes.map((r) => ({ route: routeSlugParam(r) }));
}

const find = (p: string) => (p.startsWith("abu-dhabi-to-") ? routeBySlug(p.slice(13)) : undefined);

export async function generateMetadata({ params }: Props) {
  const r = find((await params).route);
  if (!r) return {};
  const o = (await activeRoutes().catch(() => [])).find((x) => x.code === r.code);
  return pageMeta({
    title: o?.seoTitle || routeTitle(r),
    description: o?.seoDescription || routeDescription(r),
    path: routePath(r),
    image: o?.ogImage || `${routePath(r)}/opengraph-image`,
  });
}

export default async function RoutePage({ params }: Props) {
  const r = find((await params).route);
  if (!r) notFound();
  const path = routePath(r);
  const f = routeFacts(r);
  const faqs = routeFaqs(r);
  const h1 = `Abu Dhabi to ${r.city} Flights`;
  return (
    <>
      <JsonLd
        data={webPageLd({
          path,
          name: h1,
          description: routeDescription(r),
          modified: CONTENT_UPDATED,
          speakable: true,
        })}
      />
      <JsonLd
        data={serviceLd({
          name: `Flight booking Abu Dhabi to ${r.city}`,
          path,
          serviceType: "Flight ticket booking",
          description: routeDescription(r),
        })}
      />
      <JsonLd data={faqLd(faqs)} />
      <PageHero title={h1} />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Flights", path: "/flights" },
          { name: h1, path },
        ]}
      />
      <section className="mx-auto max-w-3xl space-y-6 px-4 pb-8 sm:px-6">
        <QuickAnswer>{quickAnswer(r)}</QuickAnswer>
        <FactsTable
          caption={`Key facts for Abu Dhabi to ${r.city} flights`}
          rows={[
            ["From", "Abu Dhabi, UAE (AUH, Zayed International Airport)"],
            ["To", `${r.city}, ${r.country} (${r.code}, ${r.airportName})`],
            ["Distance", `About ${f.dist} (great-circle)`],
            ["Flight time", `About ${f.time}, approximate, non-stop`],
            ["Time difference", `${r.city} is ${r.tz}`],
            ["Currency", r.currency],
          ]}
        />
        <p className="text-ink/60 text-xs">Last updated: {fmtDate(CONTENT_UPDATED)}</p>
      </section>

      <section className="bg-burgundy px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-center text-2xl font-semibold text-white">
            Get fares for Abu Dhabi to {r.city}
          </h2>
          <FlightSearchBox defaultTo={r.code} />
          <div className="mt-5 flex justify-center">
            <WhatsAppCta
              name={`flights from Abu Dhabi (AUH) to ${r.city} (${r.code})`}
              path={path}
              label="Send route on WhatsApp"
              light
            />
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-3xl space-y-10 px-4 py-12 sm:px-6">
        <section>
          <h2 className="text-burgundy text-2xl font-semibold">
            When to book Abu Dhabi to {r.city} tickets
          </h2>
          <p className="text-ink/80 mt-3 leading-relaxed">
            {r.demand} Demand around these dates lifts fares and fills the most convenient flights
            first. Booking early gives you more choice of times and fare types, and flexible dates
            often help you find a better price. Fares move daily, so the quickest way to compare is
            to send your dates and let an agent check them for you.
          </p>
        </section>
        <section>
          <h2 className="text-burgundy text-2xl font-semibold">About {r.airportName}</h2>
          <p className="text-ink/80 mt-3 leading-relaxed">
            {r.about} Your flight leaves from Zayed International Airport in Abu Dhabi, and we
            recommend arriving at the airport well ahead of departure for check-in, baggage drop and
            immigration.
          </p>
        </section>
        <section>
          <h2 className="text-burgundy text-2xl font-semibold">
            {r.city} to Abu Dhabi return flights
          </h2>
          <p className="text-ink/80 mt-3 leading-relaxed">
            Many travellers also search for {r.city} to Abu Dhabi tickets. We book one-way and
            return fares in either direction, so you can price the full trip in one message. If you
            are travelling home for a holiday, tell us your return date as well and we will quote
            both legs together.
          </p>
        </section>
        <section>
          <h2 className="text-burgundy text-2xl font-semibold">Baggage and travel documents</h2>
          <p className="text-ink/80 mt-3 leading-relaxed">
            Baggage allowance depends on the airline and the fare, so we confirm it with your quote
            before you pay. Carry a valid passport and check the entry rules for your nationality
            before you fly; many countries also expect several months of passport validity.{" "}
            {r.visa ? (
              <>
                See our{" "}
                <Link
                  href={`/visa/${r.visa}-visa-for-uae-residents`}
                  className="text-burgundy font-semibold underline"
                >
                  {r.country} visa guide for UAE residents
                </Link>
                .
              </>
            ) : (
              <>
                Our team can also help with{" "}
                <Link href="/visa" className="text-burgundy font-semibold underline">
                  visa services
                </Link>
                .
              </>
            )}
          </p>
        </section>
        <section>
          <h2 className="text-burgundy mb-4 text-2xl font-semibold">
            Abu Dhabi to {r.city} flight FAQs
          </h2>
          <FaqList faqs={faqs} />
        </section>
        <LinkList
          title="Related routes"
          links={[
            ...relatedRoutes(r),
            { href: "/flights", label: "All flights from Abu Dhabi" },
            { href: "/contact", label: "Contact Aerovy" },
          ]}
        />
      </article>
      <TrustStrip />
      <StickyCta
        waMessage={`Hi Aerovy, I need flight fares from Abu Dhabi to ${r.city} (${abs(path)}).`}
        event="sticky_route"
      />
    </>
  );
}
