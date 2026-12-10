import type { VisaInfo } from "./types";

export const china: VisaInfo = {
  slug: "china",
  country: "China",
  visaType: "unverified",
  rule: "The Chinese Visa Application Service Center in Dubai states that ordinary passport holders visiting mainland China must submit visa applications at the center.",
  conditions:
    "Notice is dated 2017/2018 and does not address nationality-based exemptions or UAE residency, so the current rule for UAE residents could not be confirmed from the fetched official pages.",
  fee: "Service fee (2018 notice): AED 210 regular, AED 283.5 express, both incl. 5% VAT. Visa fee schedule not retrieved.",
  officialSources: [
    {
      title: "Chinese Visa Application Service Center, Dubai - notices",
      url: "https://bio.visaforchina.cn/DXB4_EN/tongzhigonggao/p2.html",
    },
  ],
  lastChecked: "2026-12-10",
  notes:
    "Center location: Wafi Mall, Level 3, Falcon Phase 2, Umm Hurair 2, Dubai. Fees listed may be outdated; confirm with the center or the Chinese Embassy in Abu Dhabi.",
};
