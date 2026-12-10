import type { VisaInfo } from "./types";

export const singapore: VisaInfo = {
  slug: "singapore",
  country: "Singapore",
  visaType: "unverified",
  rule: "Singapore ICA sets visa requirements by the country that issued the travel document, not by country of residence.",
  conditions:
    "ICA lists nationalities whose passports require a visa (e.g. India, Pakistan, Bangladesh, Egypt, Jordan, Lebanon, Nigeria). A UAE temporary passport also requires a visa. The page does not mention UAE residents; holders of passports not on the list are not shown as visa-required.",
  notes: "Check your own passport nationality against the ICA list.",
  officialSources: [
    {
      title: "ICA - Visa Guidelines",
      url: "https://www.ica.gov.sg/enter-transit-depart/entering-singapore/visa_requirements",
    },
  ],
  lastChecked: "2026-12-10",
};
