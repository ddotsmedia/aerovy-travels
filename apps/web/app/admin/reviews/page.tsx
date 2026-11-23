"use client";

import { AdminCrud } from "@/components/admin/crud";

// Real customer reviews only. Never add invented testimonials.
export default function AdminReviews() {
  return (
    <AdminCrud
      collection="reviews"
      title="Customer reviews (real reviews only)"
      blank={{ author: "", rating: 5, text: "", date: new Date().toISOString().slice(0, 10) }}
      columns={[
        { key: "author", label: "Author" },
        { key: "rating", label: "Rating" },
        { key: "text", label: "Review", render: (r) => String(r.text).slice(0, 80) },
      ]}
      fields={[
        { key: "author", label: "Customer name", type: "text" },
        { key: "rating", label: "Rating (1-5)", type: "number" },
        { key: "text", label: "Review text", type: "textarea" },
        { key: "date", label: "Date", type: "text" },
      ]}
    />
  );
}
