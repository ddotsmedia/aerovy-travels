import { visaList } from "@/content/visa";
import type { VisaInfo, VisaType } from "@/content/visa/types";
import { visaKeywords } from "@/content/seo/keywords";
import { fmtDate } from "@/content/seo/meta";

export const visaSlugParam = (v: VisaInfo) => `${v.slug}-visa-for-uae-residents`;
export const visaPath = (v: VisaInfo) => `/visa/${visaSlugParam(v)}`;
export const visaBySlugParam = (p: string) =>
  p.endsWith("-visa-for-uae-residents")
    ? visaList.find((v) => v.slug === p.slice(0, -"-visa-for-uae-residents".length))
    : undefined;
export const isVerified = (v: VisaInfo) => v.visaType !== "unverified";

export const TYPE_LABEL: Record<VisaType, string> = {
  "visa-free": "Visa-free",
  "on-arrival": "Visa on arrival",
  "e-visa": "e-Visa",
  embassy: "Embassy visa",
  unverified: "Check with us",
};
const UNSURE = "Requirements change often. Message us for the current rules.";

export const visaTitle = (v: VisaInfo) =>
  `${v.country} Visa for UAE Residents (2026): Requirements & How to Apply | Aerovy`;
// Titles over 60 chars are shortened but keep the primary keyword.
export const visaMetaTitle = (v: VisaInfo) => {
  const t = visaTitle(v);
  if (t.length <= 60) return t;
  const m = `${v.country} Visa for UAE Residents (2026) | Aerovy`;
  return m.length <= 60 ? m : `${v.country} Visa for UAE Residents | Aerovy`;
};
export const visaDescription = (v: VisaInfo) =>
  isVerified(v)
    ? `${v.country} visa for UAE residents: ${TYPE_LABEL[v.visaType].toLowerCase()} rules, documents and how to apply. Checked against official sources.`.slice(
        0,
        155,
      )
    : `${v.country} visa for UAE residents: official sources and how Aerovy helps. Message us for the current rules before you travel.`.slice(
        0,
        155,
      );

export function visaQuickAnswer(v: VisaInfo) {
  const date = fmtDate(v.lastChecked);
  if (!isVerified(v))
    return `${UNSURE} We could not confirm the visa type for UAE residents travelling to ${v.country} from an official source on our last check, so we do not guess. Send us your nationality and travel dates on WhatsApp and we confirm the rule. Last checked: ${date}.`;
  return `${v.country} entry for UAE residents: ${TYPE_LABEL[v.visaType].toLowerCase()}. ${v.rule ?? ""} Conditions apply, so read them below and confirm with us before you travel. Last checked: ${date}.`;
}

export function visaFaqs(v: VisaInfo) {
  const f: { q: string; a: string }[] = [];
  f.push({
    q: `Do UAE residents need a visa for ${v.country}?`,
    a:
      isVerified(v) && v.rule
        ? `${v.rule} Conditions apply: ${v.conditions ?? "see the requirements above"}`
        : UNSURE,
  });
  if (v.stayDays)
    f.push({
      q: `How long can I stay in ${v.country}?`,
      a: `${v.stayDays}, as published by the official source.`,
    });
  if (v.fee)
    f.push({
      q: `How much is the ${v.country} visa fee?`,
      a: `${v.fee}. Fees are set by the authority and can change.`,
    });
  if (v.processing)
    f.push({ q: `How long does the ${v.country} visa take?`, a: `${v.processing}.` });
  if (v.documents?.length)
    f.push({ q: `What documents do I need for ${v.country}?`, a: `${v.documents.join("; ")}.` });
  for (const x of v.faqs ?? []) f.push(x);
  f.push({
    q: `Can Aerovy help with my ${v.country} visa?`,
    a: `Yes. Send your passport details and travel dates on WhatsApp and our agents confirm the current rule for your nationality and help you apply. The authority makes the final decision.`,
  });
  f.push({
    q: `Is the ${v.country} visa guaranteed?`,
    a: `No. The immigration authority decides every application. We prepare your file carefully to avoid avoidable delays.`,
  });
  return f.slice(0, 7);
}

export function relatedVisas(v: VisaInfo, n = 4) {
  return [
    ...visaList.filter((x) => x.slug !== v.slug && isVerified(x)),
    ...visaList.filter((x) => x.slug !== v.slug && !isVerified(x)),
  ]
    .slice(0, n)
    .map((x) => ({ href: visaPath(x), label: `${x.country} visa for UAE residents` }));
}

export const topVisas = () =>
  [...visaList].sort(
    (a, b) => (visaKeywords[b.slug]?.primary.vol ?? 0) - (visaKeywords[a.slug]?.primary.vol ?? 0),
  );
