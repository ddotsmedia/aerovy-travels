// Renders a JSON-LD script. Data is server-built, never user HTML.
// "<" is escaped so a string like "</script>" cannot close the tag early.
const LT_ESCAPE = String.fromCharCode(92) + "u003c"; // the 6-char sequence <

export function jsonLdHtml(data: unknown): string {
  return JSON.stringify(data).replace(/</g, LT_ESCAPE);
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(data) }} />
  );
}
