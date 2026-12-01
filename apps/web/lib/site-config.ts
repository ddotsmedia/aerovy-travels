export const waDigits = (n: string) => n.replace(/\D/g, "");

// Single source for contact details. Override via NEXT_PUBLIC_* env vars.
export const siteConfig = {
  name: "Aerovy Travels",
  logo: "/brand/aerovy-logo.svg",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "+971500000000",
  phone: process.env.NEXT_PUBLIC_PHONE || "+971500000000",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@aerovy.ae",
  address: process.env.NEXT_PUBLIC_OFFICE_ADDRESS || "Abu Dhabi, UAE",
  licence: process.env.NEXT_PUBLIC_TRADE_LICENCE || "",
  mapUrl: process.env.NEXT_PUBLIC_MAP_URL || "",
  // Shown under the flight search. No live fares are promised.
  flightNote: "Our agents reply with the best fares within 30 minutes",
  social: { instagram: "", facebook: "", tiktok: "", youtube: "" },
  // Hidden on the public site until set (e.g. NEXT_PUBLIC_STAT_TRAVELLERS="5,000+").
  stats: {
    travellers: process.env.NEXT_PUBLIC_STAT_TRAVELLERS || "",
    destinations: process.env.NEXT_PUBLIC_STAT_DESTINATIONS || "",
    years: process.env.NEXT_PUBLIC_STAT_YEARS || "",
    support: process.env.NEXT_PUBLIC_STAT_SUPPORT || "",
  },
};

// Placeholder numbers are hidden on the public site until real values are set.
const PLACEHOLDER = "971500000000";
export const hasWhatsapp = waDigits(siteConfig.whatsapp) !== PLACEHOLDER;
export const hasPhone = waDigits(siteConfig.phone) !== PLACEHOLDER;
