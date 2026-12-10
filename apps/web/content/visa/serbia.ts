import type { VisaInfo } from "./types";

export const serbia: VisaInfo = {
  slug: "serbia",
  country: "Serbia",
  visaType: "unverified",
  rule: "Serbian MFA states UAE ordinary passport holders need no visa for visits of up to 90 days within a 6-month period.",
  conditions:
    "Applies to UAE passport holders. Serbia's residence-permit exemption covers permits from Schengen/EU countries and the USA, and the visa-holder exemption covers Schengen, UK, EU and US visas; UAE residence is not named. Other nationalities resident in the UAE should check their own passport rules.",
  stayDays: "90 days within 6 months (UAE passport)",
  officialSources: [
    {
      title: "Serbia MFA - Visa regime: United Arab Emirates",
      url: "https://mfa.gov.rs/en/citizens/travel-serbia/visa-regime/ujedinjeni-arapski-emirati",
    },
    {
      title: "Serbia MFA - Visa requirements",
      url: "https://www.mfa.gov.rs/en/citizens/travel-serbia/visa-requirements",
    },
  ],
  lastChecked: "2026-12-10",
};
