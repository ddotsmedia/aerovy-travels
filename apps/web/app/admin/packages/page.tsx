"use client";

import { AdminCrud } from "@/components/admin/crud";
import { regions, destinations } from "@/lib/travel-data";

export default function AdminPackages() {
  return (
    <AdminCrud
      collection="packages"
      title="Holiday packages"
      sampleBadge
      toggle={{ key: "status", on: "published", off: "draft" }}
      blank={{
        title: "",
        slug: "",
        region: regions[0]!.slug,
        destination: destinations[0]!.slug,
        nights: 5,
        priceFrom: 0,
        images: [],
        highlights: [],
        itinerary: [],
        inclusions: [],
        exclusions: [],
        hotels: [],
        terms: "",
        featured: false,
        status: "draft",
      }}
      columns={[
        { key: "title", label: "Title" },
        { key: "destination", label: "Destination" },
        { key: "nights", label: "Nights" },
        { key: "priceFrom", label: "From (AED)" },
        { key: "status", label: "Status" },
      ]}
      fields={[
        { key: "title", label: "Title", type: "text" },
        { key: "slug", label: "Slug (lowercase-with-dashes)", type: "text" },
        { key: "region", label: "Region", type: "select", options: regions.map((r) => r.slug) },
        {
          key: "destination",
          label: "Destination",
          type: "select",
          options: destinations.map((d) => d.slug),
        },
        { key: "nights", label: "Nights", type: "number" },
        { key: "priceFrom", label: "Price from (AED per person)", type: "number" },
        { key: "images", label: "Image URLs (one per line)", type: "lines" },
        { key: "highlights", label: "Highlights (one per line)", type: "lines" },
        {
          key: "itinerary",
          label: "Itinerary (one day per line: Title | Description)",
          type: "itinerary",
        },
        { key: "inclusions", label: "Inclusions (one per line)", type: "lines" },
        { key: "exclusions", label: "Exclusions (one per line)", type: "lines" },
        { key: "hotels", label: "Hotel options (Tier | Hotel name)", type: "hotels" },
        { key: "terms", label: "Terms", type: "textarea" },
        { key: "featured", label: "Featured", type: "checkbox" },
        { key: "status", label: "Status", type: "select", options: ["published", "draft"] },
        { key: "seoTitle", label: "SEO title override (max 60, optional)", type: "text" },
        {
          key: "seoDescription",
          label: "SEO description override (max 155, optional)",
          type: "textarea",
        },
        { key: "ogImage", label: "Social share image URL (optional)", type: "text" },
      ]}
    />
  );
}
