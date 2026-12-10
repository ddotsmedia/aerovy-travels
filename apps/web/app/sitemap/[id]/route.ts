import { SITEMAP_IDS, getSitemap, sitemapXml } from "@/lib/sitemaps";

export const dynamic = "force-dynamic";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id;
  if (!SITEMAP_IDS.includes(id)) return new Response("Not found", { status: 404 });
  return new Response(sitemapXml(await getSitemap(id)), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
