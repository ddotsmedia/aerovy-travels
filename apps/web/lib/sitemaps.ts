import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { destinations, regions } from "@/lib/travel-data";
import { activeDeals, publishedPackages } from "@/lib/server/store";
import { routes, routePath } from "@/content/flights/routes";
import { visaList } from "@/content/visa";
import { CONTENT_UPDATED } from "@/content/seo/meta";
import { isVerified, visaPath } from "@/lib/visa-content";
import { visaHubRows } from "@/components/seo/visa-hub";
import { getPages } from "@/lib/server/pages";
import { NEW_PAGE_IDS, hiddenPaths, isHidden, type SitePage } from "@/lib/pages";

export const SITEMAP_IDS = ["pages", "flights", "visas", "holidays"];

/** Sitemap without hidden pages (admin "hide" removes them from every sitemap). */
export async function getSitemap(id: string): Promise<MetadataRoute.Sitemap> {
  const pages = await getPages();
  const hidden = hiddenPaths(pages);
  const items = await buildSitemap(id, pages);
  return items.filter((i) => !isHidden(new URL(i.url).pathname, hidden));
}

const BLOG = [
  "liwa-overnight-safari",
  "louvre-curator-picks",
  "grand-mosque-etiquette",
  "yas-island-family-itinerary",
  "corniche-sunset-walk",
];

async function buildSitemap(id: string, pages: SitePage[]): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const content = new Date(`${CONTENT_UPDATED}T00:00:00Z`);
  const e = (
    path: string,
    priority = 0.6,
    lastModified: Date = now,
    images?: string[],
  ): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: "weekly",
    priority,
    ...(images ? { images } : {}),
    alternates: {
      languages: {
        "en-AE": `${SITE_URL}${path}`,
        "ar-AE": `${SITE_URL}${path}`,
        "x-default": `${SITE_URL}${path}`,
      },
    },
  });
  if (id === "flights")
    return [
      e("/flights", 0.9, content),
      ...routes.map((r) =>
        e(routePath(r), 0.8, content, [`${SITE_URL}${routePath(r)}/opengraph-image`]),
      ),
    ];
  if (id === "visas")
    return [
      e("/visa", 0.8, content),
      e("/visa/visa-free-countries-for-uae-residents", 0.8, content),
      ...(visaHubRows("on-arrival").length >= 2
        ? [e("/visa/visa-on-arrival-for-uae-residents", 0.8, content)]
        : []),
      ...visaList
        .filter(isVerified)
        .map((v) =>
          e(visaPath(v), 0.7, new Date(`${v.lastChecked}T00:00:00Z`), [
            `${SITE_URL}${visaPath(v)}/opengraph-image`,
          ]),
        ),
    ];
  if (id === "holidays") {
    const [pkgs, deals] = await Promise.all([publishedPackages(), activeDeals()]);
    return [
      e("/holidays", 0.9),
      ...regions.map((r) => e(`/holidays/${r.slug}`, 0.8)),
      ...destinations.map((d) => e(`/holidays/${d.region}/${d.slug}`, 0.8)),
      ...pkgs.map((p) => e(`/packages/${p.slug}`, 0.8)),
      ...deals.map((d) => e(`/deals/${d.id}`, 0.6)),
    ];
  }
  return [
    e("", 1),
    e("/deals", 0.9),
    e("/hotels", 0.6),
    e("/about", 0.5),
    e("/contact", 0.6),
    e("/blog", 0.5),
    e("/insurance", 0.4),
    e("/corporate", 0.4),
    e("/faq", 0.4),
    ...BLOG.map((s) => e(`/blog/${s}`, 0.4)),
    ...pages.filter((p) => p.visible && NEW_PAGE_IDS.includes(p.id)).map((p) => e(p.path, 0.6)),
  ];
}

const esc = (x: string) => x.replace(/&/g, "&amp;").replace(/</g, "&lt;");
export function sitemapXml(items: MetadataRoute.Sitemap) {
  const rows = items
    .map((i) => {
      const alt = Object.entries(i.alternates?.languages ?? {})
        .map(([l, h]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${esc(String(h))}"/>`)
        .join("");
      const img = (i.images ?? [])
        .map((u) => `<image:image><image:loc>${esc(u)}</image:loc></image:image>`)
        .join("");
      return `<url><loc>${esc(i.url)}</loc>${i.lastModified ? `<lastmod>${new Date(i.lastModified).toISOString()}</lastmod>` : ""}${alt}${img}</url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${rows}
</urlset>
`;
}
