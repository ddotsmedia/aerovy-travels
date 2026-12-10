import type { VisaInfo } from "./types";

export const qatar: VisaInfo = {
  slug: "qatar",
  country: "Qatar",
  visaType: "on-arrival",
  rule: "GCC residents whose profession is on the approved list, and their accompanying persons, can be issued a visa on arrival at all Qatar ports of entry.",
  conditions:
    "The applicant's profession must be on the Ministry of Interior's approved list (published as a separate document). The residence permit must be valid for at least 6 months. Accompanying persons must travel with the applicant. GCC nationals (including UAE citizens) do not need a visa, but that is based on nationality, not residence.",
  stayDays: "1 month on entry; extendable by up to 3 additional months",
  fee: "QR 100 (paid by credit card); extension QR 100 per month; overstay penalty QR 200 per day",
  documents: [
    "Passport valid for at least 6 months",
    "Residence permit valid for at least 6 months",
  ],
  officialSources: [
    {
      title: "MOI Qatar - Visa for GCC residents and their accompaniers",
      url: "https://portal.moi.gov.qa/wps/wcm/connect/wcmlib-internet-en/sa-departmentcommittee/generaladministrationofnationalitybordersandexpatriateaffairs/visas/c27484",
    },
    {
      title: "MOI Qatar - On-arrival visas",
      url: "https://portal.moi.gov.qa/wps/wcm/connect/wcmlib-internet-en/sa-departmentcommittee/generaladministrationofnationalitybordersandexpatriateaffairs/visas/c27493",
    },
    { title: "Visit Qatar - Visas", url: "https://visitqatar.com/intl-en/plan-your-trip/visas" },
  ],
  lastChecked: "2026-12-10",
  notes:
    "Visit Qatar lists a 'GCC Resident Visa (A2)' on the Hayya platform but gives no further details; the approved profession list was not readable from the fetched pages.",
};
