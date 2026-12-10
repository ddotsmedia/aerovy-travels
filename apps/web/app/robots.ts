import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const BLOCK = ["/admin", "/api", "/account", "/offline"];
const AGENTS = [
  "Googlebot",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: BLOCK },
      ...AGENTS.map((userAgent) => ({ userAgent, allow: "/", disallow: BLOCK })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
