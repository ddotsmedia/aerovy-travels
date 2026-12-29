"use client";

import { AdminCrud } from "@/components/admin/crud";

export default function AdminDeals() {
  return (
    <AdminCrud
      collection="deals"
      title="Travel deals"
      sampleBadge
      toggle={{ key: "active", on: true, off: false }}
      blank={{
        type: "package",
        title: "",
        image: "",
        priceWas: 0,
        priceNow: 0,
        validUntil: new Date(Date.now() + 14 * 86400000).toISOString(),
        packageSlug: "",
        route: "",
        seatsLeft: 0,
        active: true,
      }}
      columns={[
        { key: "title", label: "Title" },
        { key: "type", label: "Type" },
        { key: "priceNow", label: "Now (AED)" },
        {
          key: "validUntil",
          label: "Valid until",
          render: (r) => String(r.validUntil).slice(0, 16).replace("T", " "),
        },
        { key: "active", label: "Active", render: (r) => (r.active ? "Yes" : "No") },
      ]}
      fields={[
        { key: "type", label: "Type", type: "select", options: ["package", "flight", "visa"] },
        { key: "title", label: "Title", type: "text" },
        { key: "image", label: "Image URL", type: "text" },
        { key: "priceWas", label: "Old price (AED)", type: "number" },
        { key: "priceNow", label: "New price (AED)", type: "number" },
        { key: "validUntil", label: "Valid until (expired deals auto-hide)", type: "datetime" },
        { key: "packageSlug", label: "Package slug (optional)", type: "text" },
        { key: "route", label: "Route (flight deals)", type: "text" },
        { key: "seatsLeft", label: "Seats left (optional, 0 = hide)", type: "number" },
        { key: "active", label: "Active", type: "checkbox" },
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
