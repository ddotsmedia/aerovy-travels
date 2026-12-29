"use client";

import Link from "next/link";
import { AdminCrud } from "@/components/admin/crud";

export default function AdminTicker() {
  return (
    <div className="space-y-4">
      <Link href="/admin/promotions" className="admin-accent text-sm underline">
        Promo codes
      </Link>
      <AdminCrud
        collection="promotions"
        title="Ticker messages & offer banners"
        sampleBadge
        toggle={{ key: "active", on: true, off: false }}
        blank={{
          kind: "ticker",
          text_en: "",
          text_ar: "",
          link: "/deals",
          order: 1,
          active: true,
          startsAt: new Date().toISOString(),
          endsAt: new Date(Date.now() + 30 * 86400000).toISOString(),
        }}
        columns={[
          { key: "text_en", label: "Text" },
          { key: "kind", label: "Kind" },
          { key: "order", label: "Order" },
          {
            key: "endsAt",
            label: "Ends",
            render: (r) => String(r.endsAt).slice(0, 16).replace("T", " "),
          },
          { key: "active", label: "Active", render: (r) => (r.active ? "Yes" : "No") },
        ]}
        fields={[
          {
            key: "kind",
            label: "Kind (ticker = top strip, banner = offer band with countdown)",
            type: "select",
            options: ["ticker", "banner"],
          },
          { key: "text_en", label: "Text (English)", type: "text" },
          { key: "text_ar", label: "Text (Arabic)", type: "text" },
          { key: "link", label: "Link", type: "text" },
          { key: "startsAt", label: "Starts at", type: "datetime" },
          { key: "endsAt", label: "Ends at", type: "datetime" },
          { key: "order", label: "Order", type: "number" },
          { key: "active", label: "Active", type: "checkbox" },
        ]}
      />
    </div>
  );
}
