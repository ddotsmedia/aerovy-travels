import type { VisaInfo } from "./types";

export const armenia: VisaInfo = {
  slug: "armenia",
  country: "Armenia",
  visaType: "visa-free",
  rule: "Nationals of 111 listed countries who hold a valid UAE residence permit are exempt from the visa requirement from 1 July 2026 to 1 July 2027.",
  conditions:
    "The nationality must be on the Armenian MFA's temporary-exemption list of 111 countries. The residence permit (UAE, other GCC, US, EU or Schengen) must be valid for at least 6 months from the date of entry and be shown as a physical card or a passport sticker. Border authorities may accept it if it shows, in Latin script, the document title, name, nationality, date of birth and validity in Gregorian dates.",
  stayDays: "Up to 180 days within a one-year period",
  documents: [
    "Passport",
    "UAE residence permit valid at least 6 months from entry (card or passport sticker)",
  ],
  officialSources: [
    { title: "Armenian MFA - Visa", url: "https://www.mfa.am/en/visa/" },
    {
      title: "Armenian MFA - Temporary visa exemption list",
      url: "https://www.mfa.am/filemanager/consular/visa/2025/2025-12-30-LIST-OF-COUNTRIES-TEMPORARY-VISA-EXEMPTION.pdf",
    },
  ],
  lastChecked: "2026-12-10",
  notes:
    "Nationals who do not qualify must obtain a visa; the MFA page points to evisa.mfa.am but fees and processing times were not stated on the fetched pages. An earlier version of the exemption covered 1 January to 1 July 2026 for 113 countries.",
};
