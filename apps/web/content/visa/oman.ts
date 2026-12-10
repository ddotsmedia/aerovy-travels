import type { VisaInfo } from "./types";

export const oman: VisaInfo = {
  slug: "oman",
  country: "Oman",
  visaType: "unverified",
  officialSources: [
    {
      title: "Royal Oman Police eVisa - Visa eligibility wizard",
      url: "https://evisa.rop.gov.om/visa-eligibility",
    },
  ],
  lastChecked: "2026-12-10",
  notes:
    "The Royal Oman Police eVisa portal asks whether the traveller lives in a GCC country (UAE included) and then shows the eligible visa types, fees and stay. The fetched pages did not publish those results, so no rule is stated here. Use the official eligibility wizard.",
};
