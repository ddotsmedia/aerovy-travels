import type { VisaInfo } from "./types";

export const thailand: VisaInfo = {
  slug: "thailand",
  country: "Thailand",
  visaType: "visa-free",
  rule: "Holders of ordinary UAE passports are on Thailand's tourism visa-exemption list and may stay up to 30 days.",
  conditions:
    "Eligibility is based on the nationality of the passport (UAE is on the list dated 15 September 2026), for tourism. The Thai MFA pages fetched do not state a separate rule for UAE residents who hold other passports; they should check their own nationality against the Thai MFA lists.",
  stayDays: "Not exceeding 30 days",
  officialSources: [
    {
      title: "Thai MFA - List of countries entitled to 30-day tourism visa exemption (15 Sep 2026)",
      url: "https://image.mfa.go.th/mfa/0/7pRkP4tkCe/Visa_update_2569/%E0%B8%9C.30.pdf",
    },
    {
      title: "Thai MFA - Summary of weekly press briefing, 3 September 2026",
      url: "https://www.mfa.go.th/en/content/pb-summary-03092026-en?cate=674059168d902f116b4a9a52",
    },
    {
      title: "Thai MFA - General information",
      url: "https://www.mfa.go.th/en/page/general-information?menu=5e1ff6d057b01e00a6391dc5",
    },
  ],
  lastChecked: "2026-12-10",
  notes:
    "The revised schemes took effect 15 September 2026; the earlier 60-day exemption scheme was revoked.",
};
