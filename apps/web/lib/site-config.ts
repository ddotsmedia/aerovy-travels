export const waDigits = (n: string) => n.replace(/\D/g, "");

// "+971547055544" -> "+971 54 705 5544"
export const formatPhone = (n: string) => {
  const d = waDigits(n);
  return d.startsWith("971") && d.length === 12
    ? `+971 ${d.slice(3, 5)} ${d.slice(5, 8)} ${d.slice(8)}`
    : n;
};

// Single source for contact details. Override via NEXT_PUBLIC_* env vars.
export const siteConfig = {
  name: "Aerovy Travels",
  logo: "/brand/aerovy-logo.svg",
  website: "https://aerovy.ae",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "+971547055544",
  phone: process.env.NEXT_PUBLIC_PHONE || "+971547055544",
  phones: ["+971547055544", "+971502716725", "+971502716715"],
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@aerovy.ae",
  address: process.env.NEXT_PUBLIC_OFFICE_ADDRESS || "Abu Dhabi, UAE",
  licence: process.env.NEXT_PUBLIC_TRADE_LICENCE || "",
  mapUrl: process.env.NEXT_PUBLIC_MAP_URL || "",
  // Shown under the flight search. No live fares are promised.
  flightNote: "Our agents reply with the best fares within 30 minutes",
  // Empty handles are hidden. Instagram defaults to the Aerovy handle.
  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/aerovy_travels/",
    tiktok: "https://www.tiktok.com/@aerovy_travels",
    linkedin: "https://www.linkedin.com/in/aerovy-travels-077563329/",
    facebook: "https://www.facebook.com/profile.php?id=61565674692383",
    youtube: "",
  },
  // Hidden on the public site until set (e.g. NEXT_PUBLIC_STAT_TRAVELLERS="5,000+").
  stats: {
    travellers: process.env.NEXT_PUBLIC_STAT_TRAVELLERS || "",
    destinations: process.env.NEXT_PUBLIC_STAT_DESTINATIONS || "",
    years: process.env.NEXT_PUBLIC_STAT_YEARS || "",
    support: process.env.NEXT_PUBLIC_STAT_SUPPORT || "",
  },
};

export const hasWhatsapp = waDigits(siteConfig.whatsapp).length > 0;
export const hasPhone = waDigits(siteConfig.phone).length > 0;
