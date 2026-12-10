import type { VisaInfo } from "./types";

export const kazakhstan: VisaInfo = {
  slug: "kazakhstan",
  country: "Kazakhstan",
  visaType: "unverified",
  rule: "The Foreign Ministry table lists visa-free entry up to 30 days for ordinary passports of the United Arab Emirates.",
  conditions:
    "Applies to UAE ordinary passport holders. The page does not address residents of the UAE holding other nationalities; their rule depends on their own passport.",
  stayDays: "30 days (UAE ordinary passport)",
  officialSources: [
    {
      title: "Kazakhstan MFA - Visa regime for foreign citizens",
      url: "https://www.gov.kz/org/mfa/press/article/details/6764?lang=en",
    },
  ],
  lastChecked: "2026-12-10",
};
