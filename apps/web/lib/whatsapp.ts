import { siteConfig, waDigits } from "./site-config";

export const waLink = (message: string) =>
  `https://wa.me/${waDigits(siteConfig.whatsapp)}?text=${encodeURIComponent(message)}`;

// Pre-filled enquiry message for a package / deal / destination / visa page.
export const waContextMessage = (name: string, url: string, dates = "__", travellers = "__") =>
  `Hi Aerovy, I'm interested in ${name} (${url}). Travel dates: ${dates}, Travellers: ${travellers}`;
