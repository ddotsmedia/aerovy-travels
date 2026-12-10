/* eslint-disable no-console */
// Submits recently modified sitemap URLs to IndexNow. Skips silently when INDEXNOW_KEY is unset.
const key = process.env.INDEXNOW_KEY;
if (!key) process.exit(0);
const SITE = (process.env.SITE_URL || "https://aerovy.ae").replace(/\/$/, "");
const host = new URL(SITE).host;
const locs = (xml) =>
  [...xml.matchAll(/<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g)].map((m) => ({
    loc: m[1],
    lastmod: m[2],
  }));
try {
  const idx = await (await fetch(`${SITE}/sitemap.xml`)).text();
  const cutoff = Date.now() - 3 * 24 * 3600 * 1000;
  const urls = [];
  for (const sm of locs(idx)) {
    const xml = await (await fetch(sm.loc)).text();
    for (const u of locs(xml)) if (!u.lastmod || Date.parse(u.lastmod) >= cutoff) urls.push(u.loc);
  }
  const urlList = [...new Set(urls)].slice(0, 10000);
  if (!urlList.length) process.exit(0);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation: `${SITE}/indexnow.txt`, urlList }),
  });
  console.log(`IndexNow: submitted ${urlList.length} URLs, status ${res.status}`);
} catch (e) {
  console.log(`IndexNow skipped: ${e.message}`);
}
