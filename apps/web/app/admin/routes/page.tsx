"use client";

import { AdminCrud } from "@/components/admin/crud";

export default function AdminRoutes() {
  return (
    <AdminCrud
      collection="routes"
      toggle={{ key: "active", on: true, off: false }}
      title="Popular flight routes"
      blank={{ code: "", city: "", country: "", image: "", fareFrom: 0, order: 99, active: true }}
      columns={[
        { key: "order", label: "#" },
        { key: "code", label: "To" },
        { key: "city", label: "City" },
        {
          key: "fareFrom",
          label: "Fare from (AED)",
          render: (r) => (r.fareFrom ? String(r.fareFrom) : "hidden"),
        },
        { key: "active", label: "Shown", render: (r) => (r.active ? "Yes" : "No") },
      ]}
      fields={[
        { key: "code", label: "Airport code (3 letters, e.g. COK)", type: "text" },
        { key: "city", label: "City", type: "text" },
        { key: "country", label: "Country", type: "text" },
        { key: "image", label: "Image URL", type: "text" },
        { key: "fareFrom", label: "Fare from, AED (0 or empty hides the price)", type: "number" },
        { key: "order", label: "Order", type: "number" },
        { key: "active", label: "Show on site", type: "checkbox" },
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
