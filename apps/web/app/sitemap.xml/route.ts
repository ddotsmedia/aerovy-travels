import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";
import { SITEMAP_IDS as IDS } from "@/lib/sitemaps";

// Sitemap index pointing at the split sitemaps from app/sitemap.ts.
export function GET() {
  const now = new Date().toISOString();
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${IDS.map((id) => `  <sitemap><loc>${SITE_URL}/sitemap/${id}.xml</loc><lastmod>${now}</lastmod></sitemap>`).join("\n")}\n</sitemapindex>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
