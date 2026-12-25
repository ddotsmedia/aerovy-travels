import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppCta } from "@/components/whatsapp-button";
import { JsonLd } from "@/components/JsonLd";
import { TrustStrip } from "@/components/trust-strip";
import { FaqList, QuickAnswer } from "@/components/seo/blocks";
import { visaList } from "@/content/visa";
import type { VisaType } from "@/content/visa/types";
import { CONTENT_UPDATED, fmtDate } from "@/content/seo/meta";
import { TYPE_LABEL, visaPath } from "@/lib/visa-content";
import { faqLd, itemListLd, webPageLd } from "@/lib/seo";

export function visaHubRows(type: VisaType) {
  return visaList.filter((v) => v.visaType === type);
}

export function VisaHub({
  type,
  path,
  h1,
  description,
  intro,
}: {
  type: VisaType;
  path: string;
  h1: string;
  description: string;
  intro: string;
}) {
  const rows = visaHubRows(type);
  const names = rows.map((r) => r.country);
  const list = names.length ? names.join(", ") : "none yet";
  const faqs = [
    {
      q: `Which countries are ${TYPE_LABEL[type].toLowerCase()} for UAE residents?`,
      a: names.length
        ? `Based on official sources we have checked, ${list}. Each has conditions, such as nationality or residence-permit rules, so open the country guide before you travel.`
        : `We have not yet verified any country for this category from an official source. Message us and we will confirm the current rule for your nationality.`,
    },
    {
      q: "Does the rule depend on my nationality?",
      a: "Often yes. Many countries set the rule by passport nationality, and a UAE residence permit only helps in some cases. Check the conditions in each country guide or message us.",
    },
    {
      q: "How current is this list?",
      a: `We only list a country after reading an official government, embassy or eVisa page. The list was last updated on ${fmtDate(CONTENT_UPDATED)}. Requirements change often, so message us for the current rules.`,
    },
  ];
  return (
    <>
      <JsonLd
        data={webPageLd({
          path,
          name: h1,
          description,
          modified: CONTENT_UPDATED,
          speakable: true,
        })}
      />
      <JsonLd data={faqLd(faqs)} />
      <JsonLd
        data={itemListLd(
          h1,
          rows.map((r) => ({ name: `${r.country} visa for UAE residents`, path: visaPath(r) })),
        )}
      />
      <PageHero title={h1} />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Visa", path: "/visa" },
          { name: h1, path },
        ]}
      />
      <article className="mx-auto max-w-4xl space-y-8 px-4 pb-12 sm:px-6">
        <QuickAnswer>
          {intro} Countries confirmed from official sources so far: {list}. Conditions apply to
          each, so check the country guide and confirm with us before you travel.
        </QuickAnswer>
        <section>
          <h2 className="text-burgundy text-2xl font-semibold">
            {TYPE_LABEL[type]} countries for UAE residents
          </h2>
          {rows.length ? (
            <div className="border-champagne/50 mt-4 overflow-x-auto rounded-2xl border bg-white">
              <table className="w-full text-start text-sm">
                <thead className="bg-burgundy-100 text-burgundy">
                  <tr>
                    <th className="px-4 py-3 text-start">Country</th>
                    <th className="px-4 py-3 text-start">Type</th>
                    <th className="px-4 py-3 text-start">Stay</th>
                    <th className="px-4 py-3 text-start">Condition</th>
                  </tr>
                </thead>
                <tbody className="divide-champagne/50 divide-y">
                  {rows.map((r) => (
                    <tr key={r.slug}>
                      <td className="px-4 py-3 font-medium">
                        <Link href={visaPath(r)} className="text-burgundy underline">
                          {r.country}
                        </Link>
                      </td>
                      <td className="px-4 py-3">{TYPE_LABEL[r.visaType]}</td>
                      <td className="px-4 py-3">{r.stayDays ?? "See guide"}</td>
                      <td className="text-ink/80 px-4 py-3">{r.rule ?? "See guide"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-ink/80 mt-3">
              We have not verified a country in this category from an official source yet. Message
              us for the current rules.
            </p>
          )}
          <p className="text-ink/60 mt-3 text-xs">
            Last updated: {fmtDate(CONTENT_UPDATED)}. Visa rules change. Confirm with us or the
            official source before you travel. See all{" "}
            <Link href="/visa" className="underline">
              visa guides
            </Link>
            .
          </p>
        </section>
        <section>
          <h2 className="text-burgundy mb-4 text-2xl font-semibold">FAQs</h2>
          <FaqList faqs={faqs} />
        </section>
      </article>
      <section id="enquiry" className="bg-neutral-50 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl">
          <h2 className="text-burgundy text-center text-2xl font-semibold">
            Check your visa with Aerovy
          </h2>
          <div className="card-lux mt-6 bg-white p-5">
            <EnquiryForm
              source={`visa-hub-${type}`}
              destination="Visa check"
              message
              cta="Apply with Aerovy"
            />
          </div>
          <div className="mt-4 flex justify-center">
            <WhatsAppCta name="a visa check" path={path} label="Ask on WhatsApp" />
          </div>
        </div>
      </section>
      <TrustStrip />
    </>
  );
}
