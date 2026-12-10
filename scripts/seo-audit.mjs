/* eslint-disable no-console */
// SEO audit: crawls every URL in the sitemaps of a running site and fails on
// missing/duplicate title, description, H1 and canonical, multiple H1s, missing alt text,
// over-length titles/descriptions and broken internal links.
// Usage: BASE_URL=http://localhost:3131 node scripts/seo-audit.mjs
const BASE = (process.env.BASE_URL || "http://localhost:3131").replace(/\/$/, "");
const errors = [];
const err = (path, msg) => errors.push(`${path}: ${msg}`);

const get = async (url) => {
  const res = await fetch(url, {
    redirect: "manual",
    headers: { "user-agent": "aerovy-seo-audit" },
  });
  return { status: res.status, text: res.status < 300 ? await res.text() : "" };
};
const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const toPath = (u) => {
  const x = new URL(u, BASE);
  return x.pathname + x.search;
};

const idx = await get(`${BASE}/sitemap.xml`);
if (idx.status !== 200) {
  console.error(`Cannot read ${BASE}/sitemap.xml (${idx.status})`);
  process.exit(1);
}
let urls = [];
for (const sm of locs(idx.text)) {
  const r = await get(`${BASE}${toPath(sm)}`);
  if (r.status !== 200) err(toPath(sm), `sitemap returned ${r.status}`);
  else urls.push(...locs(r.text));
}
urls = [...new Set(urls.map(toPath))];

const titles = new Map();
const descs = new Map();
const internal = new Set();
const dup = (map, key, path) => {
  const k = key.trim().toLowerCase();
  if (map.has(k)) return map.get(k);
  map.set(k, path);
};
const decode = (t) =>
  t
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'");
const attr = (tag, name) =>
  tag
    .match(new RegExp(`${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, "i"))
    ?.slice(2)
    .find((v) => v !== undefined);

for (const path of urls) {
  const { status, text: html } = await get(`${BASE}${path}`);
  if (status !== 200) {
    err(path, `status ${status}`);
    continue;
  }
  const rawTitle = html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim();
  const title = rawTitle && decode(rawTitle);
  if (!title) err(path, "missing title");
  else {
    if (title.length > 60) err(path, `title ${title.length} chars (>60)`);
    const d = dup(titles, title, path);
    if (d) err(path, `duplicate title with ${d}`);
  }
  const metas = [...html.matchAll(/<meta\b[^>]*>/gi)].map((m) => m[0]);
  const desc = metas.find((m) => /name\s*=\s*["']description["']/i.test(m));
  const dv = desc && decode(attr(desc, "content") ?? "");
  if (!dv) err(path, "missing meta description");
  else {
    if (dv.length > 155) err(path, `description ${dv.length} chars (>155)`);
    const d = dup(descs, dv, path);
    if (d) err(path, `duplicate description with ${d}`);
  }
  const canon = [...html.matchAll(/<link\b[^>]*>/gi)]
    .map((m) => m[0])
    .filter((l) => /rel\s*=\s*["']canonical["']/i.test(l));
  if (canon.length !== 1) err(path, `${canon.length} canonical tags`);
  const h1 = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1 !== 1) err(path, `${h1} H1 tags`);
  for (const img of html.matchAll(/<img\b[^>]*>/gi)) {
    if (attr(img[0], "alt") === undefined)
      err(path, `img without alt: ${(attr(img[0], "src") || "").slice(0, 60)}`);
  }
  for (const a of html.matchAll(/<a\b[^>]*>/gi)) {
    const href = attr(a[0], "href");
    if (href && href.startsWith("/") && !href.startsWith("//")) internal.add(href.split("#")[0]);
  }
  for (const ld of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(ld[1]);
    } catch {
      err(path, "invalid JSON-LD");
    }
  }
}

for (const href of internal) {
  if (!href || href.startsWith("/_next") || href.startsWith("/api/") || href.startsWith("/admin"))
    continue;
  const res = await fetch(`${BASE}${href}`, { redirect: "manual", method: "GET" });
  if (res.status >= 400) err(href, `broken internal link (${res.status})`);
}

console.log(`Audited ${urls.length} pages, ${internal.size} internal links.`);
if (errors.length) {
  console.error(`${errors.length} SEO error(s):\n${errors.join("\n")}`);
  process.exit(1);
}
console.log("SEO audit passed: 0 errors.");
