// Visible "Last updated" date for generated money pages (matches dateModified in JSON-LD).
export const CONTENT_UPDATED = "2026-12-10";
export const fmtDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
