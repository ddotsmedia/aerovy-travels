import Link from "next/link";
import { Hotel } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppCta } from "@/components/whatsapp-button";
import { TrustStrip } from "@/components/trust-strip";
import { Section, SectionTitle } from "@/components/section";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Hotel Booking for UAE Travellers | Best Rates | Aerovy",
  description:
    "Hotels in Dubai, Abu Dhabi, Istanbul, London, Bangkok and more. Tell us your city and dates and our agents reply with the best rates.",
  path: "/hotels",
});

const cities = [
  "Dubai",
  "Abu Dhabi",
  "Istanbul",
  "London",
  "Bangkok",
  "Kuala Lumpur",
  "Tbilisi",
  "Cairo",
  "Kochi",
  "Mumbai",
  "Maldives",
  "Baku",
];

export default function HotelsPage() {
  return (
    <>
      <PageHero
        title="Hotels for every trip"
        sub="From city stays to resorts. Tell us where and when, and we send the best rates with clear cancellation terms."
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Hotels", path: "/hotels" },
        ]}
      />
      <section id="enquiry" className="bg-neutral-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="text-ink mx-auto max-w-5xl rounded-3xl border border-neutral-200 bg-white p-5 shadow-xl sm:p-6">
          <h2 className="text-burgundy text-xl font-semibold">Hotel enquiry</h2>
          <p className="text-ink/75 mb-4 text-sm">
            Add the city, your dates and number of guests. Our agents reply with the best rates.
          </p>
          <EnquiryForm layout="bar" source="hotels" cta="Get hotel rates" email={false} />
        </div>
      </section>
      <Section>
        <SectionTitle eyebrow="Top cities" title="Where UAE travellers stay" />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {cities.map((c) => (
            <li
              key={c}
              className="text-burgundy border-champagne/50 flex items-center gap-2 rounded-xl border bg-white px-4 py-3 text-sm font-semibold"
            >
              <Hotel className="text-champagne size-4 shrink-0" aria-hidden="true" />
              {c}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <WhatsAppCta name="a hotel booking" path="/hotels" label="Ask on WhatsApp" />
          <Link
            href="/flights"
            className="text-burgundy inline-flex min-h-11 items-center text-sm font-semibold underline"
          >
            Need flights too?
          </Link>
        </div>
      </Section>
      <TrustStrip />
    </>
  );
}
