import localFont from "next/font/local";

// Self-hosted (no build-time network fetch). Paths are relative to this file.
export const playfair = localFont({
  src: [
    { path: "../app/fonts/playfair-500.woff2", weight: "500", style: "normal" },
    { path: "../app/fonts/playfair-600.woff2", weight: "600", style: "normal" },
    { path: "../app/fonts/playfair-700.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-playfair",
});
export const inter = localFont({
  src: [
    { path: "../app/fonts/inter-400.woff2", weight: "400", style: "normal" },
    { path: "../app/fonts/inter-500.woff2", weight: "500", style: "normal" },
    { path: "../app/fonts/inter-600.woff2", weight: "600", style: "normal" },
  ],
  display: "swap",
  variable: "--font-inter",
});
export const plexArabic = localFont({
  src: [
    { path: "../app/fonts/plex-arabic-400.woff2", weight: "400", style: "normal" },
    { path: "../app/fonts/plex-arabic-500.woff2", weight: "500", style: "normal" },
    { path: "../app/fonts/plex-arabic-700.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  preload: false, // Arabic only: load on demand instead of on every English page
  variable: "--font-plex-ar",
});
