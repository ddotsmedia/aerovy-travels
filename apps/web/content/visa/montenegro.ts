import type { VisaInfo } from "./types";

export const montenegro: VisaInfo = {
  slug: "montenegro",
  country: "Montenegro",
  visaType: "unverified",
  rule: "UAE citizens may enter, transit and stay in Montenegro up to 90 days without a visa; UAE residents of other nationalities depend on their own nationality.",
  conditions:
    "UAE citizens: visa-free with a valid UAE travel document (an ID card is not enough). Other nationalities living in the UAE whose citizenship requires a visa can apply in the UAE. Holders of a valid Schengen, US, UK or Irish visa or residence permit may enter, stay or transit up to 30 days (limited to the visa expiry if sooner).",
  stayDays:
    "90 days (UAE citizens); 30 days (holders of Schengen/US/UK/Irish visa or residence permit)",
  documents: [
    "Valid travel document issued within the last 10 years, valid at least 3 months after planned departure",
  ],
  howToApply: [
    "Residents needing a visa apply at the Embassy of Montenegro in Abu Dhabi",
    "Or at VFS Global application centres in Abu Dhabi (The Mall, World Trade Centre) or Dubai (Wafi Mall)",
  ],
  officialSources: [
    {
      title: "Government of Montenegro - Montenegro embassy and visa regime, UAE",
      url: "https://www.gov.me/en/diplomatic-missions/embassies-and-consulates-of-montenegro/united-arab-emirates",
    },
    { title: "Government of Montenegro - Visas", url: "https://www.gov.me/en/article/visas" },
  ],
  lastChecked: "2026-12-10",
  notes:
    "Visa-free status is confirmed only for UAE citizens, so UAE residents of other nationalities are marked unverified; the list of visa-required countries, fees and processing times were not on the fetched pages.",
};
