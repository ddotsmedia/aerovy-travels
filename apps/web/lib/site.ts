// Site copy + nav. Contact details come from site-config.ts.
import { siteConfig } from "./site-config";

export const site = {
  name: siteConfig.name,
  shortName: "Aerovy",
  tagline: "Luxury holidays from the UAE",
  description:
    "Handcrafted holiday packages, flights, hotels and visa services for UAE residents — Aerovy Travels, your licensed UAE travel agency.",
  email: siteConfig.email,
  phone: siteConfig.phone,
  whatsapp: siteConfig.whatsapp,
  address: siteConfig.address,
  hours: "Mon–Sun · 09:00–21:00 GST",
  socials: siteConfig.social,
};

export const primaryNav = [
  { href: "/", label: "Home" },
  { href: "/holidays", label: "Holidays" },
  { href: "/deals", label: "Deals" },
  { href: "/visa", label: "Visa" },
  { href: "/flights", label: "Flights & Hotels" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerNav = {
  book: [
    { href: "/flights", label: "Flights" },
    { href: "/hotels", label: "Hotels" },
    { href: "/experiences", label: "Experiences" },
    { href: "/transfers", label: "Transfers" },
    { href: "/cruises", label: "Cruises & yachts" },
    { href: "/packages", label: "Packages" },
    { href: "/events", label: "Events" },
  ],
  discover: [
    { href: "/destinations", label: "Destinations" },
    { href: "/experiences?category=cultural", label: "Cultural & heritage" },
    { href: "/experiences?category=desert", label: "Desert & adventure" },
    { href: "/experiences?category=theme-parks", label: "Theme parks" },
    { href: "/experiences?category=nature", label: "Nature" },
    { href: "/blog", label: "Journal" },
    { href: "/deals", label: "Deals" },
  ],
  services: [
    { href: "/visa", label: "UAE visa" },
    { href: "/insurance", label: "Travel insurance" },
    { href: "/rewards", label: "Aerovy Rewards" },
    { href: "/gift-cards", label: "Gift cards" },
    { href: "/groups", label: "Group bookings" },
    { href: "/corporate", label: "Corporate travel" },
    { href: "/plan", label: "AI Trip Planner" },
  ],
  support: [
    { href: "/help", label: "Help centre" },
    { href: "/track", label: "Track a booking" },
    { href: "/contact", label: "Contact" },
    { href: "/faq", label: "FAQ" },
    { href: "/reviews", label: "Reviews" },
    { href: "/cancellation", label: "Cancellation policy" },
  ],
  company: [
    { href: "/about", label: "About us" },
    { href: "/careers", label: "Careers" },
    { href: "/press", label: "Press" },
    { href: "/blog", label: "Journal" },
    { href: "/partners", label: "Become a supplier" },
  ],
  legal: [
    { href: "/terms", label: "Terms of service" },
    { href: "/privacy", label: "Privacy policy" },
    { href: "/cookies", label: "Cookie policy" },
    { href: "/cancellation", label: "Cancellation policy" },
  ],
};

export const fmtAED = (n: number, maximumFractionDigits = 0) =>
  new Intl.NumberFormat("en", {
    style: "currency",
    currency: "AED",
    maximumFractionDigits,
  }).format(n);

export const fmtDuration = (minutes: number) => {
  if (minutes >= 60 * 24) {
    const d = Math.round(minutes / (60 * 24));
    return `${d} day${d > 1 ? "s" : ""}`;
  }
  if (minutes >= 60) {
    const h = Math.round(minutes / 60);
    return `${h} hour${h > 1 ? "s" : ""}`;
  }
  return `${minutes} min`;
};
