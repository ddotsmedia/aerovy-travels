import type { NextConfig } from "next";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Keep <title>/<meta> in <head> for every client (needed for SEO audits); default streams them into <body>.
  htmlLimitedBots: /.*/,
  output: "standalone",
  transpilePackages: ["@aerovy/ui", "@aerovy/api", "@aerovy/db"],
  outputFileTracingRoot: resolve(__dirname, "../.."),
  async redirects() {
    // Old menu routes that no longer exist.
    const visaSlugs = [
      "oman",
      "saudi",
      "japan",
      "turkey",
      "montenegro",
      "albania",
      "georgia",
      "qatar",
      "thailand",
      "armenia",
      "azerbaijan",
      "egypt",
      "bahrain",
      "kuwait",
      "singapore",
      "uzbekistan",
      "kazakhstan",
      "serbia",
      "uk",
      "vietnam",
      "china",
    ];
    const visaRedirects = [
      ...visaSlugs.map((s) => ({
        source: `/visa/${s}`,
        destination: `/visa/${s}-visa-for-uae-residents`,
        permanent: true,
      })),
      // Old destination guides without a new page fall back to the hub.
      ...["maldives", "sri-lanka", "bali", "malaysia", "kenya", "switzerland"].map((s) => ({
        source: `/visa/${s}`,
        destination: "/visa",
        permanent: true,
      })),
    ];
    return [
      ...visaRedirects,
      { source: "/packages", destination: "/holidays", permanent: true },
      { source: "/experiences", destination: "/holidays", permanent: true },
      { source: "/experiences/:path*", destination: "/holidays", permanent: true },
      { source: "/cruises", destination: "/holidays", permanent: true },
      { source: "/destinations", destination: "/holidays", permanent: true },
      { source: "/hotels/:path+", destination: "/hotels", permanent: true },
      { source: "/account/:path*", destination: "/track", permanent: false },
      { source: "/signin", destination: "/contact", permanent: false },
      { source: "/signup", destination: "/contact", permanent: false },
      { source: "/plan", destination: "/contact?type=quote", permanent: true },
    ];
  },
  async rewrites() {
    return [{ source: "/sitemap/:id.xml", destination: "/sitemap/:id" }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Service-Worker-Allowed", value: "/" },
        ],
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "cdn.aerovy.travel" },
      { protocol: "https", hostname: "ui-avatars.com" },
    ],
  },
};

export default nextConfig;
