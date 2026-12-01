import { siteConfig } from "@/lib/site-config";

const paths = {
  TikTok:
    "M19.6 6.8a4.8 4.8 0 0 1-3.8-4.3h-3.4v13.6a2.9 2.9 0 1 1-2-2.8V9.8a6.3 6.3 0 1 0 5.4 6.3V9.5a8.2 8.2 0 0 0 4.8 1.5V7.6a4.8 4.8 0 0 1-1-.8Z",
  LinkedIn:
    "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11.5H3V9.75Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6v5.9h-4v-5.2c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8v5.3h-4V9.75Z",
  Facebook:
    "M13.5 21v-7.5h2.5l.5-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21h3Z",
  Instagram:
    "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm0 2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H7Zm5 2.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm5-3.3a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z",
} as const;

// Social links; empty handles are skipped. Colour comes from the parent (text-*).
export function SocialIcons({ className = "" }: { className?: string }) {
  const s = siteConfig.social;
  const items = (
    [
      ["Instagram", s.instagram],
      ["TikTok", s.tiktok],
      ["LinkedIn", s.linkedin],
      ["Facebook", s.facebook],
    ] as const
  ).filter(([, href]) => href);
  if (!items.length) return null;
  return (
    <ul className={`flex gap-3 ${className}`}>
      {items.map(([label, href]) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="flex size-11 items-center justify-center rounded-full border border-current opacity-80 transition hover:opacity-100"
          >
            <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
              <path d={paths[label]} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
