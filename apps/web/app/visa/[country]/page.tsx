import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppCta } from "@/components/whatsapp-button";
import { JsonLd } from "@/components/JsonLd";
import { StickyCta } from "@/components/mobile/sticky-cta";
import { ShareButton } from "@/components/mobile/share-button";
import { TrustStrip } from "@/components/trust-strip";
import { destinations, getDestination } from "@/lib/travel-data";
import { abs, faqLd, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ country: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return destinations.map((d) => ({ country: d.slug }));
}

export async function generateMetadata({ params }: Props) {
  const d = getDestination((await params).country);
  if (!d) return {};
  return pageMeta({
    title: `${d.country} Visa for UAE Residents | Aerovy`,
    description: `${d.country} visa help for UAE residents: requirements, documents and how Aerovy Travels applies for you. Send your documents on WhatsApp.`,
    path: `/visa/${d.slug}`,
  });
}

export default async function CountryVisaPage({ params }: Props) {
  const d = getDestination((await params).country);
  if (!d) notFound();
  return (
    <>
      <PageHero
        title={`${d.country} visa for UAE residents`}
        sub="We check the requirement for your nationality, prepare your application and keep you updated."
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Visa", path: "/visa" },
          { name: d.country, path: `/visa/${d.slug}` },
        ]}
      />
      <section className="mx-auto max-w-3xl px-4 pb-10 sm:px-6">
        <h2 className="text-burgundy text-2xl font-semibold">Requirements</h2>
        <p className="text-ink/80 mt-3 leading-relaxed">{d.visa}</p>
        <ShareButton title={`${d.country} visa for UAE residents`} className="me-3 mt-5" />
        <WhatsAppCta
          name={`${d.country} visa`}
          path={`/visa/${d.slug}`}
          label="Ask on WhatsApp"
          className="mt-5"
        />
      </section>
      <section id="enquiry" className="bg-burgundy-tint px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl">
          <h2 className="text-burgundy text-center text-2xl font-semibold">
            Start your {d.country} visa application
          </h2>
          <div className="card-lux mt-6 bg-white p-5">
            <EnquiryForm
              source={`visa:${d.slug}`}
              destination={`${d.country} visa`}
              message
              cta="Request visa help"
            />
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <h2 className="text-burgundy text-2xl font-semibold">{d.country} visa FAQs</h2>
        <div className="mt-4 divide-y divide-[#e9dfcf] rounded-2xl border border-[#e9dfcf] bg-white">
          {d.faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="min-h-12 cursor-pointer px-5 py-3 font-medium">{f.q}</summary>
              <p className="text-ink/75 px-5 pb-4 text-sm">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <TrustStrip />
      <StickyCta
        waMessage={`Hi Aerovy, I need help with the ${d.country} visa (${abs(`/visa/${d.slug}`)}).`}
        event="sticky_visa"
      />
      <JsonLd data={faqLd(d.faqs)} />
    </>
  );
}
