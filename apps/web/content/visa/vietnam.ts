import type { VisaInfo } from "./types";

export const vietnam: VisaInfo = {
  slug: "vietnam",
  country: "Vietnam",
  visaType: "e-visa",
  rule: "Foreigners outside Vietnam holding a valid passport can apply for a Vietnam e-visa on the national immigration e-visa portal.",
  conditions:
    "Applicants must be outside Vietnam with a valid passport and must not fall under the entry-suspension cases in Article 21 of the Immigration Law; people in cases in Clauses 1 to 4, Article 8 cannot apply on the portal. The fetched pages do not mention UAE residents specifically or list eligible nationalities.",
  validity: "Maximum of 90 days, single or multiple entry",
  fee: "USD 25 single entry; USD 50 multiple entry. Paid via the electronic payment gateway; non-refundable if the application is refused.",
  processing: "3 working days",
  documents: ["Photo of the passport data page", "Straight-on portrait photo without glasses"],
  howToApply: [
    "Complete the online application on the e-visa portal with all required (asterisked) fields.",
    "Upload the passport data page and portrait photo, then pay the fee online.",
    "Keep the registration code; check the result with it, your registration email and date of birth.",
    "If approved, print the e-visa for entry and exit.",
  ],
  officialSources: [
    {
      title: "Vietnam National Portal on Immigration - e-visa",
      url: "https://immigration.gov.vn/web/guest/trang-chu-ttdt",
    },
    {
      title: "Vietnam e-visa portal - apply for e-visa",
      url: "https://evisa.immigration.gov.vn/en_US/web/guest/khai-thi-thuc-dien-tu/cap-thi-thuc-dien-tu",
    },
  ],
  lastChecked: "2026-12-10",
  notes: "Missing or incorrect information means the application will not be accepted.",
};
