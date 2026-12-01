import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { destinations, regions } from "@/lib/travel-data";
import { activeDeals, publishedPackages } from "@/lib/server/store";

export const dynamic = "force-dynamic";

const BLOG = [
  "liwa-overnight-safari",
  "louvre-curator-picks",
  "grand-mosque-etiquette",
  "yas-island-family-itinerary",
  "corniche-sunset-walk",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const e = (path: string, priority = 0.6): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority,
    alternates: { languages: { "en-AE": `${SITE_URL}${path}`, "ar-AE": `${SITE_URL}${path}` } },
  });
  const [pkgs, deals] = await Promise.all([publishedPackages(), activeDeals()]);
  return [
    e("", 1),
    e("/holidays", 0.9),
    e("/deals", 0.9),
    e("/visa", 0.8),
    e("/flights", 0.9),
    e("/hotels", 0.6),
    e("/about", 0.5),
    e("/contact", 0.6),
    e("/blog", 0.5),
    e("/insurance", 0.4),
    e("/corporate", 0.4),
    e("/faq", 0.4),
    ...destinations.map((d) => e(`/visa/${d.slug}`, 0.5)),
    ...regions.map((r) => e(`/holidays/${r.slug}`, 0.8)),
    ...destinations.map((d) => e(`/holidays/${d.region}/${d.slug}`, 0.8)),
    ...pkgs.map((p) => e(`/packages/${p.slug}`, 0.8)),
    ...deals.map((d) => e(`/deals/${d.id}`, 0.6)),
    ...BLOG.map((s) => e(`/blog/${s}`, 0.4)),
  ];
}
