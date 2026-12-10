import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FlightSearchBox } from "@/components/flights/flight-search-shell";
import { PopularRoutes } from "@/components/flights/popular-routes";
import { JsonLd } from "@/components/JsonLd";
import { TrustStrip } from "@/components/trust-strip";
import { Section, SectionTitle } from "@/components/section";
import { activeRoutes } from "@/lib/server/store";
import { faqLd, flightServiceLd, itemListLd, pageMeta } from "@/lib/seo";
import { GROUP_LABEL, GROUP_ORDER, routePath, routes as seoRoutes } from "@/content/flights/routes";
import { routeKeywords } from "@/content/seo/keywords";

export const metadata = pageMeta({
  title: "Cheap Flights from Abu Dhabi | Flight Tickets | Aerovy",
  description:
    "Looking for the cheapest flight from Abu Dhabi? Send your route and dates and our agents reply with the best fares within 30 minutes.",
  path: "/flights",
});

const faqs = [
  {
    q: "What is the baggage allowance?",
    a: "It depends on the airline and fare. Economy fares usually include 20 to 30 kg of checked baggage and 7 kg of cabin baggage, while some low-cost fares include cabin baggage only. We confirm the exact allowance before you pay.",
  },
  {
    q: "Can I change my flight after booking?",
    a: "Many fares allow date changes for a fee plus any fare difference, and some flexible fares allow free changes. The rules are set by the airline, so we show you the change conditions before you confirm.",
  },
  {
    q: "Can I get a refund if I cancel?",
    a: "Refundability depends on the fare. Non-refundable fares may return only unused airport taxes, while flexible fares can be refunded minus fees. We explain the refund rules in your quote so there are no surprises.",
  },
  {
    q: "How long does booking take?",
    a: "Send your route and dates and an agent replies with the best fares, usually within 30 minutes during working hours. Once you choose a fare and share passport details, your ticket is typically issued the same day.",
  },
  {
    q: "Do you also help with visas and hotels?",
    a: "Yes. The same team can check visa requirements for your nationality, apply on your behalf and book hotels, so your whole trip is handled in one place.",
  },
];

export default async function FlightsPage() {
  const routes = await activeRoutes();
  return (
    <>
      <JsonLd data={flightServiceLd()} />
      <JsonLd data={faqLd(faqs)} />
      <JsonLd
        data={itemListLd(
          "Flights from Abu Dhabi",
          seoRoutes.map((r) => ({ name: `Abu Dhabi to ${r.city} flights`, path: routePath(r) })),
        )}
      />
      <PageHero
        title="Flight Tickets from Abu Dhabi & Dubai"
        sub="Looking for cheap flights from Abu Dhabi? We compare airlines for you and send the best fares with clear conditions. Hotels, visas and insurance are handled by the same team."
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Flights", path: "/flights" },
        ]}
      />
      <section className="bg-burgundy px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <FlightSearchBox />
        </div>
      </section>
      {routes.length > 0 && (
        <section className="bg-burgundy-dark px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              light
              eyebrow="Popular routes"
              title="Where our travellers fly"
              sub="Pick a route and we prefill the search for you."
            />
            <PopularRoutes
              routes={routes.map(({ code, city, country, image, fareFrom }) => ({
                code,
                city,
                country,
                image,
                fareFrom,
              }))}
            />
          </div>
        </section>
      )}
      <Section className="bg-white">
        <SectionTitle
          eyebrow="Route guides"
          title="Find the cheapest flight from Abu Dhabi"
          sub="Pick your destination for the distance, approximate flight time and an enquiry form. Fares change daily, so our agents send live prices."
        />
        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2">
          {GROUP_ORDER.map((g) => (
            <div key={g}>
              <h3 className="text-burgundy text-lg font-semibold">{GROUP_LABEL[g]}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {seoRoutes
                  .filter((r) => r.group === g)
                  .sort(
                    (a, b) =>
                      (routeKeywords[b.code]?.primary.vol ?? 0) -
                      (routeKeywords[a.code]?.primary.vol ?? 0),
                  )
                  .map((r) => (
                    <li key={r.code}>
                      <Link
                        href={routePath(r)}
                        className="border-burgundy/30 text-burgundy hover:bg-burgundy inline-flex min-h-11 items-center rounded-full border px-4 text-sm hover:text-white"
                      >
                        Abu Dhabi to {r.city}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
      <Section className="bg-white">
        <SectionTitle eyebrow="Good to know" title="Flight FAQs" />
        <div className="mx-auto max-w-3xl divide-y divide-[#e9dfcf] rounded-2xl border border-[#e9dfcf]">
          {faqs.map((f) => (
            <details key={f.q} className="group p-5">
              <summary className="text-burgundy cursor-pointer list-none font-semibold">
                {f.q}
              </summary>
              <p className="text-ink/80 mt-2 text-sm leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="text-ink/75 mt-6 text-center text-sm">
          Planning a hotel stay too? See our{" "}
          <Link href="/hotels" className="text-burgundy font-semibold underline">
            hotels
          </Link>{" "}
          or{" "}
          <Link href="/visa" className="text-burgundy font-semibold underline">
            visa services
          </Link>
          .
        </p>
      </Section>
      <TrustStrip />
    </>
  );
}
