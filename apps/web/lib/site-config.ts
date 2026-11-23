// Single source for contact details. Override via NEXT_PUBLIC_* env vars.
export const siteConfig = {
  name: "Aerovy Travels",
  logo: "/brand/logo.png",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "+971500000000",
  phone: process.env.NEXT_PUBLIC_PHONE || "+971500000000",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@aerovy.ae",
  address: process.env.NEXT_PUBLIC_OFFICE_ADDRESS || "Abu Dhabi, UAE",
  licence: process.env.NEXT_PUBLIC_TRADE_LICENCE || "",
  mapUrl: process.env.NEXT_PUBLIC_MAP_URL || "",
  social: { instagram: "", facebook: "", tiktok: "", youtube: "" },
  stats: { travellers: "5,000+", destinations: "40+", years: "5+", support: "24/7" },
};

export const waDigits = (n: string) => n.replace(/\D/g, "");
