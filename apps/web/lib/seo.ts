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
  noindex?: boolean;
}): Metadata {
  const title = opts.title.length > 60 ? `${opts.title.slice(0, 57)}...` : opts.title;
  const description =
    opts.description.length > 155 ? `${opts.description.slice(0, 152)}...` : opts.description;
  const images = [{ url: opts.image || "/opengraph-image", width: 1200, height: 630 }];
  return {
    title: { absolute: title },
    description,
    ...(opts.noindex ? { robots: { index: false, follow: true } } : {}),
    alternates: {
      canonical: opts.path,
      languages: { "en-AE": opts.path, "ar-AE": opts.path, "x-default": opts.path },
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

export const ORG_ID = `${SITE_URL}/#organization`;
export const SITE_ID = `${SITE_URL}/#website`;

// One stable TravelAgency entity; other schemas reference it by @id.
export const agencyLd = () => ({
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": ORG_ID,
  name: siteConfig.name,
  legalName: undefined as string | undefined,
  url: SITE_URL,
  logo: abs("/brand/aerovy-logo.png"),
  image: abs("/opengraph-image"),
  telephone: siteConfig.phone,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: undefined as string | undefined,
    addressLocality: "Abu Dhabi",
    addressCountry: "AE",
    description: siteConfig.address,
  },
  areaServed: ["AE"],
  ...(siteConfig.licence ? { identifier: siteConfig.licence } : {}),
  sameAs: [siteConfig.social.tiktok, siteConfig.social.linkedin, siteConfig.social.facebook].filter(
    Boolean,
  ),
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: siteConfig.whatsapp,
      availableLanguage: ["en", "ar", "ml", "hi"],
      areaServed: "AE",
    },
  ],
  knowsAbout: ["flight booking", "UAE resident visas", "holiday packages", "travel insurance"],
});

export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": SITE_ID,
  url: SITE_URL,
  name: siteConfig.name,
  inLanguage: ["en-AE", "ar-AE"],
  publisher: { "@id": ORG_ID },
});

export const webPageLd = (o: {
  path: string;
  name: string;
  description: string;
  modified: string;
  speakable?: boolean;
}) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${abs(o.path)}#webpage`,
  url: abs(o.path),
  name: o.name,
  description: o.description,
  inLanguage: "en-AE",
  isPartOf: { "@id": SITE_ID },
  publisher: { "@id": ORG_ID },
  dateModified: o.modified,
  ...(o.speakable
    ? { speakable: { "@type": "SpeakableSpecification", cssSelector: [".quick-answer"] } }
    : {}),
});

export const serviceLd = (o: {
  name: string;
  path: string;
  description: string;
  serviceType: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: o.name,
  serviceType: o.serviceType,
  description: o.description,
  url: abs(o.path),
  provider: { "@id": ORG_ID },
  areaServed: { "@type": "Country", name: "United Arab Emirates" },
});

export const itemListLd = (name: string, items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name,
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    url: abs(it.path),
  })),
});

export const howToLd = (o: { name: string; steps: string[] }) => ({
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: o.name,
  step: o.steps.map((text, i) => ({ "@type": "HowToStep", position: i + 1, text })),
});

export const flightServiceLd = () => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Flight booking",
  serviceType: "Flight ticket booking",
  provider: { "@id": ORG_ID },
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
