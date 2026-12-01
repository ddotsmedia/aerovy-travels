import type { Metadata } from "next";
import { siteConfig } from "./site-config";

export const SITE_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://aerovy.ae";
export const abs = (p: string) => `${SITE_URL}${p}`;

// Unique title (<=60) + description (<=155) + canonical + OG/Twitter + hreflang.
export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const title = opts.title.length > 60 ? `${opts.title.slice(0, 57)}...` : opts.title;
  const description =
    opts.description.length > 155 ? `${opts.description.slice(0, 152)}...` : opts.description;
  const images = [{ url: opts.image || "/opengraph-image", width: 1200, height: 630 }];
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: opts.path,
      languages: { "en-AE": opts.path, "ar-AE": opts.path },
    },
    openGraph: {
      title,
      description,
      url: opts.path,
      type: "website",
      siteName: siteConfig.name,
      locale: "en_AE",
      images,
    },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
  };
}

export const agencyLd = () => ({
  "@context": "https://schema.org",
  "@type": ["TravelAgency", "LocalBusiness"],
  name: siteConfig.name,
  url: SITE_URL,
  logo: abs("/brand/aerovy-logo.png"),
  image: abs("/opengraph-image"),
  telephone: siteConfig.phone,
  email: siteConfig.email,
  address: { "@type": "PostalAddress", streetAddress: siteConfig.address, addressCountry: "AE" },
  areaServed: "AE",
  ...(siteConfig.licence ? { identifier: siteConfig.licence } : {}),
  sameAs: [siteConfig.social.tiktok, siteConfig.social.linkedin, siteConfig.social.facebook].filter(
    Boolean,
  ),
});

export const flightServiceLd = () => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Flight booking",
  serviceType: "Flight ticket booking",
  provider: { "@type": "TravelAgency", name: siteConfig.name, url: SITE_URL },
  areaServed: [
    { "@type": "City", name: "Abu Dhabi" },
    { "@type": "City", name: "Dubai" },
  ],
  description:
    "Flight tickets from Abu Dhabi and Dubai: our agents compare airlines and send the best fares, with hotels, visas and insurance handled by the same team.",
  url: abs("/flights"),
});

export const faqLd = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
});
