import type { VisaInfo } from "./types";

export const georgia: VisaInfo = {
  slug: "georgia",
  country: "Georgia",
  visaType: "visa-free",
  rule: "Holders of a UAE visa or residence permit may enter and stay in Georgia without a visa for 90 calendar days in any 180-day period.",
  conditions:
    "The UAE residence permit must be valid on the day of entry and the day of departure, and the passport valid for at least 90 days. Nationals of Afghanistan, Bangladesh, Cameroon, Congo, Côte d'Ivoire, Ethiopia, Eritrea, Ghana, Morocco, Nigeria, Pakistan, Somalia, Sudan, Syria, Tanzania, Uganda and Yemen need a UAE visa or residence permit that is multiple-entry and valid for at least 1 year on the crossing date; if it is under one year they must apply for a C1 (tourism) visa instead (90 days, applied for online).",
  stayDays: "90 days in any 180-day period",
  documents: [
    "Valid national passport or other appropriate travel document",
    "Valid UAE visa or residence permit",
  ],
  officialSources: [
    {
      title: "Embassy of Georgia in the UAE - Visa Information",
      url: "https://uae.mfa.gov.ge/en/visa-information",
    },
  ],
  lastChecked: "2026-12-10",
  notes:
    "The embassy page words the one-year rule somewhat unclearly; it advises confirming details with the Embassy of Georgia in the UAE before travel.",
};
