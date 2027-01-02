import { FaqList } from "@/components/seo/blocks";
import { JsonLd } from "@/components/JsonLd";
import { faqLd } from "@/lib/seo";

export type Copy = { heading: string; intro: string; faqs: { q: string; a: string }[] };

// One FAQPage per URL. Pages that already emit FAQ JSON-LD must merge into it instead.
export function KeywordContent({ copy }: { copy: Copy }) {
  return (
    <section className="mx-auto max-w-4xl space-y-4 px-4 py-10 sm:px-6">
      <h2 className="text-2xl font-bold tracking-tight">{copy.heading}</h2>
      <p className="text-muted leading-relaxed">{copy.intro}</p>
      <FaqList faqs={copy.faqs} />
      <JsonLd data={faqLd(copy.faqs)} />
    </section>
  );
}
