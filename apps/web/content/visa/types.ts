// Visa facts for UAE residents. Every value must come from an official government / embassy / eVisa portal
// page that was actually fetched. Leave a field undefined when it could not be verified.
export type VisaType = "visa-free" | "on-arrival" | "e-visa" | "embassy" | "unverified";

export type VisaInfo = {
  slug: string; // e.g. "oman" -> /visa/oman-visa-for-uae-residents
  country: string; // display name, e.g. "Oman"
  /** Visa type for UAE residents. "unverified" when no official source confirms it (page gets noindex). */
  visaType: VisaType;
  /** One plain sentence stating the rule exactly as the official source words it (who qualifies, key condition). */
  rule?: string;
  /** Who the rule applies to (nationality / residence / profession conditions), as published. */
  conditions?: string;
  stayDays?: string; // e.g. "30 days"
  validity?: string; // e.g. "90 days from issue"
  fee?: string; // as published, with currency, e.g. "OMR 5 per entry"
  processing?: string; // as published
  documents?: string[];
  howToApply?: string[];
  officialSources: { title: string; url: string }[]; // pages actually fetched
  lastChecked: string; // ISO date the sources were fetched, e.g. "2026-12-10"
  notes?: string;
  /** Extra answer-first FAQs backed by the fetched sources only. */
  faqs?: { q: string; a: string }[];
};
