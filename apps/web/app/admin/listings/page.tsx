"use client";

import { AdminCrud } from "@/components/admin/crud";

export default function AdminListings() {
  return (
    <AdminCrud
      collection="listings"
      title="Listings: Umrah, honeymoon, staycations, Eid, departures"
      toggle={{ key: "visible", on: true, off: false }}
      blank={{
        category: "honeymoon",
        title: "",
        summary: "",
        image: "",
        nights: 3,
        priceFrom: 0,
        startDate: "",
        seatsLeft: 0,
        inclusions: [],
        visible: true,
        order: 99,
      }}
      columns={[
        { key: "title", label: "Title" },
        { key: "category", label: "Category" },
        { key: "priceFrom", label: "From (AED, 0 = on request)" },
        { key: "startDate", label: "Start date" },
        { key: "visible", label: "Visible", render: (r) => (r.visible ? "Yes" : "No") },
      ]}
      fields={[
        {
          key: "category",
          label: "Category",
          type: "select",
          options: ["umrah", "honeymoon", "staycation", "eid", "departure"],
          help: "umrah: /umrah, honeymoon: /honeymoon, staycation: /staycations, eid: /eid-breaks, departure: /group-departures",
        },
        { key: "title", label: "Title", type: "text" },
        { key: "summary", label: "Summary", type: "textarea" },
        { key: "image", label: "Image URL", type: "text" },
        { key: "nights", label: "Nights", type: "number" },
        { key: "priceFrom", label: "Price from, AED (0 = price on request)", type: "number" },
        { key: "startDate", label: "Start date (YYYY-MM-DD, departures only)", type: "text" },
        { key: "seatsLeft", label: "Seats left (departures; 0 = hidden)", type: "number" },
        { key: "inclusions", label: "Inclusions (one per line)", type: "lines" },
        { key: "visible", label: "Visible", type: "checkbox" },
        { key: "order", label: "Order", type: "number" },
      ]}
    />
  );
}
