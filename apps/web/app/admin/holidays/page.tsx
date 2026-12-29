"use client";

import { AdminCrud } from "@/components/admin/crud";

export default function AdminHolidays() {
  return (
    <AdminCrud
      collection="holidays"
      title="Public holidays (Eid calendar)"
      toggle={{ key: "visible", on: true, off: false }}
      blank={{ name_en: "", name_ar: "", from: "", to: "", expected: true, visible: true }}
      columns={[
        { key: "name_en", label: "Holiday" },
        { key: "from", label: "From" },
        { key: "to", label: "To" },
        { key: "expected", label: "Date", render: (r) => (r.expected ? "Expected" : "Fixed") },
        { key: "visible", label: "Visible", render: (r) => (r.visible ? "Yes" : "No") },
      ]}
      fields={[
        { key: "name_en", label: "Name (EN)", type: "text" },
        { key: "name_ar", label: "Name (AR)", type: "text" },
        { key: "from", label: "From (YYYY-MM-DD)", type: "text" },
        { key: "to", label: "To (YYYY-MM-DD)", type: "text" },
        {
          key: "expected",
          label: "Expected date (subject to moon sighting)",
          type: "checkbox",
        },
        { key: "visible", label: "Visible", type: "checkbox" },
      ]}
    />
  );
}
