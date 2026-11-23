import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppCta } from "@/components/whatsapp-button";
import { TrustStrip } from "@/components/trust-strip";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Flights & Hotels from Abu Dhabi & Dubai | Aerovy",
  description:
    "Get competitive flight and hotel quotes from Abu Dhabi and Dubai. Tell us your route and dates and our team replies with the best options.",
  path: "/flights",
});

export default function FlightsHotelsPage() {
  return (
    <>
      <PageHero
        title="Flights & Hotels from Abu Dhabi & Dubai"
        sub="We compare airlines and hotels for you and send the best options with clear prices."
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Flights & Hotels", path: "/flights" },
        ]}
      />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 pb-16 sm:px-6 md:grid-cols-2 lg:px-8">
        <section className="card-lux bg-white p-6" aria-labelledby="fl">
          <h2 id="fl" className="text-burgundy text-2xl font-semibold">
            Flight quote
          </h2>
          <hr className="divider-champagne my-3" />
          <EnquiryForm source="flights" destination="" message cta="Request flight quote" />
          <WhatsAppCta name="flights" path="/flights" className="mt-3 w-full" />
        </section>
        <section id="hotels" className="card-lux bg-white p-6" aria-labelledby="ht">
          <h2 id="ht" className="text-burgundy text-2xl font-semibold">
            Hotel quote
          </h2>
          <hr className="divider-champagne my-3" />
          <EnquiryForm source="hotels" destination="" message cta="Request hotel quote" />
          <WhatsAppCta name="hotels" path="/flights#hotels" className="mt-3 w-full" />
        </section>
      </div>
      <TrustStrip />
    </>
  );
}
