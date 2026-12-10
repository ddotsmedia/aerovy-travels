import type { VisaInfo } from "./types";

export const kuwait: VisaInfo = {
  slug: "kuwait",
  country: "Kuwait",
  visaType: "unverified",
  notes:
    "Official Kuwait Ministry of Interior pages confirm an online e-Visa service exists, but the fetched pages did not state eligibility, fees or conditions for UAE residents.",
  officialSources: [
    {
      title: "Kuwait Ministry of Interior - Residence e-services",
      url: "https://www.moi.gov.kw/main/eservices/residence?culture=en",
    },
  ],
  lastChecked: "2026-12-10",
};
