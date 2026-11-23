import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { breadcrumbLd } from "@/lib/seo";

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <>
      <JsonLd data={breadcrumbLd(items)} />
      <nav
        aria-label="Breadcrumb"
        className="text-ink/60 mx-auto max-w-7xl px-4 py-4 text-xs sm:px-6 lg:px-8"
      >
        <ol className="flex flex-wrap items-center gap-2">
          {items.map((it, i) => (
            <li key={it.path} className="flex items-center gap-2">
              {i < items.length - 1 ? (
                <Link href={it.path} className="hover:text-burgundy py-2">
                  {it.name}
                </Link>
              ) : (
                <span aria-current="page" className="text-ink">
                  {it.name}
                </span>
              )}
              {i < items.length - 1 && <span aria-hidden="true">/</span>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
