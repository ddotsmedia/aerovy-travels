import Link from "next/link";
import type { ReactNode } from "react";

// Answer-first block: 40-60 word direct answer, marked for speakable.
export function QuickAnswer({ children }: { children: ReactNode }) {
  return (
    <div className="quick-answer border-gold-accent bg-gold-soft text-ink rounded-2xl border-s-4 p-5 text-base leading-relaxed">
      <p className="text-gold-deep mb-1 text-xs font-semibold tracking-widest uppercase">
        Quick answer
      </p>
      <p>{children}</p>
    </div>
  );
}

export function FactsTable({ caption, rows }: { caption: string; rows: [string, ReactNode][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-neutral-200 bg-white">
      <table className="w-full text-start text-sm">
        <caption className="sr-only">{caption}</caption>
        <tbody className="divide-champagne/50 divide-y">
          {rows.map(([k, v]) => (
            <tr key={k}>
              <th scope="row" className="text-ink/70 w-2/5 px-4 py-3 text-start font-medium">
                {k}
              </th>
              <td className="text-ink px-4 py-3">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="divide-champagne/50 divide-y rounded-2xl border border-neutral-200 bg-white">
      {faqs.map((f) => (
        <details key={f.q} className="group">
          <summary className="min-h-12 cursor-pointer px-5 py-3 font-medium">{f.q}</summary>
          <p className="text-ink/80 px-5 pb-4 text-sm leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function LinkList({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  if (!links.length) return null;
  return (
    <nav aria-label={title}>
      <h2 className="text-burgundy text-xl font-semibold">{title}</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="border-gold-accent text-gold-deep hover:bg-gold-soft inline-flex min-h-11 items-center rounded-full border bg-white px-4 text-sm"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
