import type { VisaInfo } from "./types";

export const bahrain: VisaInfo = {
  slug: "bahrain",
  country: "Bahrain",
  visaType: "unverified",
  notes:
    "The official eVisa portal lists eligible countries for the online eVisa and for visa on arrival but does not state any rule specific to UAE residents; eligibility terms are shown per nationality on the portal. Processing is stated as approximately 3-5 working days. Confirm your nationality on the portal before travel.",
  officialSources: [
    {
      title: "Bahrain eVisa - Countries eligible to get visa online",
      url: "https://www.evisa.gov.bh/list-of-online-visa-country.html",
    },
    {
      title: "Bahrain eVisa - On arrival visa eligibility",
      url: "https://www.evisa.gov.bh/list-of-onarrival-visa-country.html",
    },
    { title: "Bahrain eVisa - FAQ", url: "https://www.evisa.gov.bh/VisaBhr7En.html" },
  ],
  processing: "Approximately 3-5 working days",
  lastChecked: "2026-12-10",
};
