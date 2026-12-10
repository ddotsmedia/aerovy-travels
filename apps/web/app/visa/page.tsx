import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppCta } from "@/components/whatsapp-button";
import { JsonLd } from "@/components/JsonLd";
import { TrustStrip } from "@/components/trust-strip";
import Link from "next/link";
import { destinations } from "@/lib/travel-data";
import { itemListLd, pageMeta } from "@/lib/seo";
import { topVisas, visaPath, TYPE_LABEL } from "@/lib/visa-content";

export const metadata = pageMeta({
  title: "Visa Services for UAE Residents | Aerovy Travels",
  description:
    "Visa guides for UAE residents: Oman, Saudi, Japan, Turkey, Georgia and more, with official sources. Send your documents on WhatsApp and we handle the rest.",
  path: "/visa",
});

const generalFaqs = [
  {
    q: "How long does a visa take?",
    a: "E-visas are often issued within a few working days. Embassy visas such as Schengen can take longer, so apply early. We give you a timeline for your destination.",
  },
  {
    q: "What documents do I need?",
    a: "Usually a passport valid for six months, your Emirates ID or UAE residence visa, a photo and proof of travel. We send a checklist for each country.",
  },
  {
    q: "Is a visa guaranteed?",
    a: "No. The embassy or immigration authority makes the final decision. We prepare your file carefully to avoid delays and avoidable refusals.",
  },
];

export default function VisaPage() {
  const faqs = [...generalFaqs, ...destinations.slice(0, 6).flatMap((d) => d.faqs.slice(0, 1))];
  return (
    <>
      <PageHero
        title="Visa Services for UAE Residents"
        sub="Tell us where you are going. We check the requirement for your nationality, prepare your application and keep you updated."
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Visa", path: "/visa" },
        ]}
      />
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap gap-3">
          <Link
            href="/visa/visa-free-countries-for-uae-residents"
            className="border-burgundy/30 text-burgundy hover:bg-burgundy inline-flex min-h-11 items-center rounded-full border px-4 text-sm hover:text-white"
          >
            Visa free countries for UAE residents
          </Link>
          <Link
            href="/visa/visa-on-arrival-for-uae-residents"
            className="border-burgundy/30 text-burgundy hover:bg-burgundy inline-flex min-h-11 items-center rounded-full border px-4 text-sm hover:text-white"
          >
            Visa on arrival for UAE residents
          </Link>
        </div>
        <h2 className="text-burgundy text-2xl font-semibold">Visa guide by destination</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {topVisas().map((v) => (
            <article key={v.slug} className="card-lux text-ink bg-white p-5">
              <h3 className="text-lg font-semibold">
                <Link href={visaPath(v)} className="hover:underline">
                  {v.country} visa for UAE residents
                </Link>
              </h3>
              <p className="text-ink/75 mt-2 text-sm">
                {v.visaType === "unverified"
                  ? "Message us for the current rules."
                  : TYPE_LABEL[v.visaType]}
              </p>
              <WhatsAppCta
                name={`${v.country} visa`}
                path={visaPath(v)}
                label="Ask on WhatsApp"
                className="mt-4 w-full"
              />
            </article>
          ))}
        </div>
      </section>

      <section id="enquiry" className="bg-ivory px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl">
          <h2 className="text-burgundy text-center text-2xl font-semibold">
            Start your visa application
          </h2>
          <div className="card-lux mt-6 bg-white p-5">
            <EnquiryForm source="visa" destination="" message cta="Request visa help" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <h2 className="text-burgundy text-2xl font-semibold">Visa FAQs</h2>
        <div className="mt-4 divide-y divide-[#e9dfcf] rounded-2xl border border-[#e9dfcf] bg-white">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="min-h-12 cursor-pointer px-5 py-3 font-medium">{f.q}</summary>
              <p className="text-ink/75 px-5 pb-4 text-sm">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <TrustStrip />
      <JsonLd
        data={itemListLd(
          "Visa guides for UAE residents",
          topVisas().map((v) => ({
            name: `${v.country} visa for UAE residents`,
            path: visaPath(v),
          })),
        )}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </>
  );
}
