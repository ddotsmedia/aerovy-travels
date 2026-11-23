/* eslint-disable no-console */
// Crawls internal pages of a running site, lists every href / form action, and reports non-2xx/3xx targets.
// Usage: node scripts/link-audit.mjs http://localhost:3000
const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const seen = new Set();
const queue = ["/"];
const bad = [];
const allLinks = new Map();

const hrefRe = /(?:href|action)="([^"#]*)(?:#[^"]*)?"/g;
while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  seen.add(path);
  let res;
  try {
    res = await fetch(base + path, { redirect: "follow" });
  } catch {
    bad.push([path, "fetch failed", "-"]);
    continue;
  }
  if (res.status >= 400) {
    bad.push([path, res.status, "(crawl)"]);
    continue;
  }
  if (!(res.headers.get("content-type") || "").includes("html")) continue;
  const html = await res.text();
  for (const m of html.matchAll(hrefRe)) {
    let h = m[1].replace(/&amp;/g, "&");
    if (
      !h ||
      h.startsWith("mailto:") ||
      h.startsWith("tel:") ||
      h.startsWith("http") ||
      h.startsWith("javascript")
    )
      continue;
    if (!h.startsWith("/")) continue;
    if (h.startsWith("/_next") || h.startsWith("/admin") || h.startsWith("/api/")) continue;
    if (!allLinks.has(h)) allLinks.set(h, path);
    if (!seen.has(h)) queue.push(h);
  }
}
console.log(`Crawled ${seen.size} pages, ${allLinks.size} distinct internal links`);
if (bad.length) {
  console.log("BROKEN:");
  for (const b of bad) console.log(" ", b[0], b[1], "linked from", allLinks.get(b[0]) || "-");
  process.exitCode = 1;
} else console.log("No broken internal links.");
