import type { VisaInfo } from "./types";

export const egypt: VisaInfo = {
  slug: "egypt",
  country: "Egypt",
  visaType: "e-visa",
  rule: "Citizens of listed countries, including the UAE and other GCC states, apply for an e-Visa through the official Egypt e-Visa portal before travel.",
  conditions:
    "Eligibility is listed by nationality; the portal pages fetched give no separate rule for UAE residents of other nationalities. Egyptian port authorities may refuse entry to an e-visa holder without explanation. Diplomatic, service and refugee travel documents cannot be used for an e-Visa request.",
  fee: "Single-entry tourism e-Visa USD 30; multiple-entry tourism e-Visa USD 65 (paid by card; processing fee non-refundable)",
  processing: "Create the application at least 7 days before departure; status is sent by email.",
  documents: [
    "Passport valid at least 6 months from arrival date",
    "Printed e-Visa",
    "Travel itinerary and hotel bookings or places to visit (tourists)",
    "Supporting letter for business or family visits",
  ],
  howToApply: [
    "Register and confirm an account on the e-Visa portal",
    "Sign in, choose Apply Now and select the visa type",
    "Complete the form and pay by card",
    "Wait for approval email, then download and print the e-Visa",
    "Show the printed e-Visa at the port of entry",
  ],
  officialSources: [
    { title: "Egypt e-Visa Portal - FAQ", url: "https://www.visa2egypt.gov.eg/eVisa/FAQ" },
    {
      title: "Egypt e-Visa Portal - How do I apply",
      url: "https://www.visa2egypt.gov.eg/eVisa/HowDoIApply",
    },
    {
      title: "Egypt e-Visa Portal - Disclaimer",
      url: "https://www.visa2egypt.gov.eg/eVisa/Disclaimer",
    },
  ],
  lastChecked: "2026-12-10",
  notes: "Stay duration and validity were not stated on the fetched portal pages.",
};
