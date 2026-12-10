import type { VisaInfo } from "./types";

export const uk: VisaInfo = {
  slug: "uk",
  country: "United Kingdom",
  visaType: "unverified",
  rule: "GOV.UK says whether you need a Standard Visitor visa, an electronic travel authorisation (ETA) or neither depends on your nationality.",
  conditions:
    "Depends on nationality, not on UAE residence. The fetched GOV.UK pages do not mention UAE residents or UAE-specific rules; the only residence-based exemption stated is for people with permission to live, work or study in the UK.",
  stayDays: "Usually up to 6 months (Standard Visitor visa and ETA)",
  fee: "Standard Visitor visa: GBP 135 for up to 6 months. ETA: GBP 20.",
  documents: [
    "Passport or travel document valid for the whole stay",
    "Proof you will leave the UK at the end of the visit",
    "Proof you can support yourself and any dependants, or that someone else will fund you",
    "Proof you can pay for your return or onward journey, or that someone else will",
  ],
  howToApply: [
    "Check the government visa checker to see whether you need a visa or an ETA.",
    "If a visa is needed, apply online before you travel; the earliest you can apply is 3 months before travel.",
    "If an ETA is needed, apply through the 'Apply for an ETA' link on GOV.UK.",
  ],
  officialSources: [
    { title: "GOV.UK - Standard Visitor visa", url: "https://www.gov.uk/standard-visitor" },
    {
      title: "GOV.UK - Electronic Travel Authorisation (ETA)",
      url: "https://www.gov.uk/guidance/electronic-travel-authorisation-eta",
    },
  ],
  lastChecked: "2026-12-10",
  notes:
    "An ETA does not guarantee entry to the UK. Processing times are not stated on the fetched pages.",
};
