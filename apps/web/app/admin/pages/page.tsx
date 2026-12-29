"use client";

import { AdminCrud } from "@/components/admin/crud";

export default function AdminPages() {
  return (
    <div className="space-y-10">
      <AdminCrud
        collection="pages"
        title="Pages: edit and hide"
        canAdd={false}
        canDelete={false}
        blank={{}}
        toggle={{ key: "visible", on: true, off: false }}
        columns={[
          { key: "title_en", label: "Title (EN)" },
          { key: "path", label: "Path" },
          { key: "visible", label: "Visible", render: (r) => (r.visible ? "Yes" : "Hidden") },
          { key: "inMenu", label: "In menu", render: (r) => (r.inMenu ? "Yes" : "No") },
          { key: "order", label: "Order" },
        ]}
        fields={[
          { key: "title_en", label: "Title (EN)", type: "text" },
          { key: "title_ar", label: "Title (AR)", type: "text" },
          { key: "intro_en", label: "Intro (EN)", type: "textarea" },
          { key: "intro_ar", label: "Intro (AR)", type: "textarea" },
          {
            key: "body",
            label: "Body text (optional, paragraphs separated by a blank line)",
            type: "textarea",
          },
          {
            key: "visible",
            label: "Visible on the website",
            type: "checkbox",
            help: "Hidden pages return 404 and disappear from menus, footer, home and sitemap.",
          },
          { key: "inMenu", label: "Show under More menu", type: "checkbox" },
          { key: "order", label: "Order", type: "number" },
        ]}
      />
      <AdminCrud
        collection="options"
        title="Instalment option"
        canAdd={false}
        canDelete={false}
        blank={{}}
        columns={[
          { key: "enabled", label: "Enabled", render: (r) => (r.enabled ? "Yes" : "No") },
          { key: "text_en", label: "Text (EN)" },
        ]}
        fields={[
          {
            key: "enabled",
            label: "Show instalment text on package and listing pages",
            type: "checkbox",
          },
          { key: "text_en", label: "Text (EN)", type: "text" },
          { key: "text_ar", label: "Text (AR)", type: "text" },
        ]}
      />
    </div>
  );
}
