import type { VisaInfo } from "./types";

export const turkey: VisaInfo = {
  slug: "turkey",
  country: "Türkiye",
  visaType: "unverified",
  conditions:
    "Eligibility for the e-visa depends on the traveller's nationality and passport type; some nationalities also need a valid Schengen, US, UK or Ireland visa or residence permit. UAE residence is not a stated criterion. UAE ordinary and official passport holders are visa-exempt for up to 90 days in any 180-day period.",
  stayDays: "UAE passport holders: up to 90 days in any 180-day period",
  documents: [
    "Passport valid at least 6 months from arrival, and 60 days beyond the authorised stay (Law No. 6458) unless exempt",
  ],
  officialSources: [
    {
      title: "Republic of Türkiye MFA - Visa information for foreigners",
      url: "https://www.mfa.gov.tr/visa-information-for-foreigners.en.mfa",
    },
  ],
  lastChecked: "2026-12-10",
  notes:
    "The e-visa is valid only for tourism or commerce. Most e-visas are single-entry and valid for one month, and fees are listed in an MFA fee schedule that was not fetched. The official page does not state a rule for UAE residents of other nationalities, so check eligibility on evisa.gov.tr by nationality.",
};
