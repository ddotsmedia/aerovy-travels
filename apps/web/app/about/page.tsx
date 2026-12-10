import Link from "next/link";
import { Heart, Compass, ShieldCheck, Sparkles } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { TrustStrip } from "@/components/trust-strip";
import { siteConfig } from "@/lib/site-config";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta, webPageLd } from "@/lib/seo";
import { CONTENT_UPDATED } from "@/content/seo/meta";

export const metadata = pageMeta({
  title: "About Aerovy Travels | UAE Holiday Specialists",
  description:
    "Aerovy Travels is a UAE-based travel agency creating handcrafted holidays, flights, hotels and visa support for UAE residents.",
  path: "/about",
});

const why = [
  {
    Icon: Heart,
    t: "Personal service",
    d: "One consultant plans your trip from first message to safe return.",
  },
  {
    Icon: Compass,
    t: "Handcrafted trips",
    d: "Itineraries built around your dates, budget and pace.",
  },
  {
    Icon: ShieldCheck,
    t: "Transparent pricing",
    d: "Clear inclusions and exclusions. No surprises at checkout.",
  },
  {
    Icon: Sparkles,
    t: "End-to-end support",
    d: "Visas, flights, hotels and transfers handled in one place.",
  },
];

export default function AboutPage() {
  const mapQuery = encodeURIComponent(siteConfig.address);
  return (
    <>
      <JsonLd
        data={webPageLd({
          path: "/about",
          name: "About Aerovy Travels",
          description: "About Aerovy Travels, a travel agency in Abu Dhabi.",
          modified: CONTENT_UPDATED,
        })}
      />
      <PageHero
        title="About Aerovy Travels"
        sub="A UAE-based team that believes a holiday should feel effortless from the first enquiry."
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
      <section className="mx-auto max-w-4xl space-y-6 px-4 pb-12 sm:px-6">
        <h2 className="text-burgundy text-3xl font-semibold">Who we are</h2>
        <p className="text-ink/80 leading-relaxed">
          Aerovy Travels is a travel agency in Abu Dhabi, UAE. We book flights, hotels, visas,
          travel insurance and holiday packages for UAE residents. Our UAE-based travel agents reply
          on WhatsApp, usually within 30 minutes. Our office is in Abu Dhabi.
        </p>
        <h2 className="text-burgundy text-3xl font-semibold">Our story</h2>
        <p className="text-ink/80 leading-relaxed">
          Aerovy Travels was founded to make outbound travel simple for UAE residents. We combine
          local knowledge of the UAE market with trusted partners in each destination, so your
          hotels, transfers, tours and visas are looked after by people who know them.
        </p>
        <h2 className="text-burgundy text-3xl font-semibold">Our mission</h2>
        <p className="text-ink/80 leading-relaxed">
          To give every traveller a premium, stress-free holiday with honest advice, fair prices and
          a real person to call when plans change.
        </p>
        {siteConfig.licence && (
          <p className="bg-ivory rounded-xl p-4 text-sm">
            Licensed UAE travel agency. Trade licence no. <strong>{siteConfig.licence}</strong>.
          </p>
        )}
      </section>

      <section className="bg-neutral-50 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-burgundy mb-8 text-center text-3xl font-semibold">Why choose us</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {why.map(({ Icon, t, d }) => (
              <div key={t} className="card-lux text-ink bg-white p-6">
                <span className="bg-gold-soft text-gold-deep flex size-12 items-center justify-center rounded-full">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{t}</h3>
                <p className="text-ink/70 mt-1 text-sm">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-burgundy text-3xl font-semibold">Visit our office</h2>
        <p className="text-ink/75 mt-2">{siteConfig.address}</p>
        <div className="relative mt-5 aspect-[16/8] overflow-hidden rounded-2xl border border-[#e9dfcf]">
          <iframe
            title="Aerovy Travels office map"
            loading="lazy"
            src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            className="absolute inset-0 size-full border-0"
          />
        </div>
        <Link
          href="/contact"
          className="btn-lux bg-burgundy hover:bg-burgundy-dark mt-6 inline-flex h-12 items-center rounded-full px-8 text-xs font-semibold text-white"
        >
          Contact us
        </Link>
      </section>
      <TrustStrip />
    </>
  );
}
