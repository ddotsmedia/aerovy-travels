import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppCta } from "@/components/whatsapp-button";
import { JsonLd } from "@/components/JsonLd";
import { StickyCta } from "@/components/mobile/sticky-cta";
import { TrustStrip } from "@/components/trust-strip";
import { FactsTable, FaqList, LinkList, QuickAnswer } from "@/components/seo/blocks";
import { visaList } from "@/content/visa";
import { routes, routePath } from "@/content/flights/routes";
import { fmtDate } from "@/content/seo/meta";
import {
  TYPE_LABEL,
  isVerified,
  relatedVisas,
  visaBySlugParam,
  visaDescription,
  visaFaqs,
  visaMetaTitle,
  visaPath,
  visaQuickAnswer,
  visaSlugParam,
} from "@/lib/visa-content";
import { abs, faqLd, howToLd, pageMeta, serviceLd, webPageLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return visaList.map((v) => ({ slug: visaSlugParam(v) }));
}

export async function generateMetadata({ params }: Props) {
  const v = visaBySlugParam((await params).slug);
  if (!v) return {};
  return pageMeta({
    title: visaMetaTitle(v),
    description: visaDescription(v),
    path: visaPath(v),
    image: `${visaPath(v)}/opengraph-image`,
    noindex: !isVerified(v),
  });
}

export default async function VisaCountryPage({ params }: Props) {
  const v = visaBySlugParam((await params).slug);
  if (!v) notFound();
  const path = visaPath(v);
  const faqs = visaFaqs(v);
  const h1 = `${v.country} Visa for UAE Residents`;
  const rows: [string, string | undefined][] = [
    [
      "Visa type for UAE residents",
      isVerified(v) ? TYPE_LABEL[v.visaType] : "Message us to confirm",
    ],
    ["Rule", v.rule],
    ["Who it applies to", v.conditions],
    ["Permitted stay", v.stayDays],
    ["Validity", v.validity],
    ["Fee (as published)", v.fee],
    ["Processing", v.processing],
  ];
  const shown = rows.filter((r): r is [string, string] => Boolean(r[1]));
  const linkedRoutes = routes.filter((r) => r.visa === v.slug);
  return (
    <>
      <JsonLd
        data={webPageLd({
          path,
          name: h1,
          description: visaDescription(v),
          modified: v.lastChecked,
          speakable: true,
        })}
      />
      <JsonLd
        data={serviceLd({
          name: `${v.country} visa assistance for UAE residents`,
          path,
          serviceType: "Visa application assistance",
          description: visaDescription(v),
        })}
      />
      <JsonLd data={faqLd(faqs)} />
      {v.howToApply?.length ? (
        <JsonLd
          data={howToLd({
            name: `How to apply for a ${v.country} visa from the UAE`,
            steps: v.howToApply,
          })}
        />
      ) : null}
      <PageHero title={h1} />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Visa", path: "/visa" },
          { name: h1, path },
        ]}
      />
      <article className="mx-auto max-w-3xl space-y-10 px-4 pb-12 sm:px-6">
        <div className="space-y-6">
          <QuickAnswer>{visaQuickAnswer(v)}</QuickAnswer>
          <FactsTable caption={`${v.country} visa key facts for UAE residents`} rows={shown} />
          <p className="text-ink/60 text-xs">
            Last checked: {fmtDate(v.lastChecked)}. Visa rules change. Confirm with us or the
            official source before you travel.
          </p>
        </div>
        {v.documents?.length ? (
          <section>
            <h2 className="text-burgundy text-2xl font-semibold">Documents required</h2>
            <ul className="text-ink/80 mt-3 list-disc space-y-1 ps-6">
              {v.documents.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </section>
        ) : null}
        {v.howToApply?.length ? (
          <section>
            <h2 className="text-burgundy text-2xl font-semibold">How to apply</h2>
            <ol className="text-ink/80 mt-3 list-decimal space-y-2 ps-6">
              {v.howToApply.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </section>
        ) : null}
        {v.fee || v.processing ? (
          <section>
            <h2 className="text-burgundy text-2xl font-semibold">Fees and processing time</h2>
            <p className="text-ink/80 mt-3">
              {v.fee ? `Fee: ${v.fee}. ` : ""}
              {v.processing ? `Processing: ${v.processing}.` : ""}
            </p>
          </section>
        ) : null}
        {v.notes ? <p className="text-ink/70 text-sm">Note: {v.notes}</p> : null}
        <section>
          <h2 className="text-burgundy mb-4 text-2xl font-semibold">{v.country} visa FAQs</h2>
          <FaqList faqs={faqs} />
        </section>
        {v.officialSources.length ? (
          <section>
            <h2 className="text-burgundy text-2xl font-semibold">Official sources</h2>
            <ul className="mt-3 list-disc space-y-1 ps-6 text-sm">
              {v.officialSources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="text-burgundy underline"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-ink/60 mt-2 text-xs">Last checked: {fmtDate(v.lastChecked)}</p>
          </section>
        ) : null}
        <LinkList
          title="Related pages"
          links={[
            ...linkedRoutes.map((r) => ({
              href: routePath(r),
              label: `Abu Dhabi to ${r.city} flights`,
            })),
            ...relatedVisas(v),
            { href: "/visa", label: "All visa guides" },
          ]}
        />
      </article>
      <section id="enquiry" className="bg-burgundy-tint px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl">
          <h2 className="text-burgundy text-center text-2xl font-semibold">Apply with Aerovy</h2>
          <div className="card-lux mt-6 bg-white p-5">
            <EnquiryForm
              source={`visa-${v.slug}`}
              destination={`${v.country} visa`}
              message
              cta="Apply with Aerovy"
            />
          </div>
          <div className="mt-4 flex justify-center">
            <WhatsAppCta name={`${v.country} visa`} path={path} label="Ask on WhatsApp" />
          </div>
        </div>
      </section>
      <TrustStrip />
      <StickyCta
        waMessage={`Hi Aerovy, I need help with the ${v.country} visa (${abs(path)}).`}
        event="sticky_visa"
      />
    </>
  );
}
