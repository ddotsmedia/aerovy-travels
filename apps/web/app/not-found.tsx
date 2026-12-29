import Link from "next/link";
import { getHiddenPaths } from "@/lib/server/pages";
import { isHidden } from "@/lib/pages";

export default async function NotFound() {
  // Only link to pages the admin has not hidden.
  const hidden = await getHiddenPaths().catch(() => [] as string[]);
  const links = [
    { href: "/flights", label: "Flights from Abu Dhabi" },
    { href: "/visa", label: "Visa guides" },
  ].filter((l) => !isHidden(l.href, hidden));
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-16 text-center">
      <div className="space-y-6">
        <h1 className="page-band rounded-xl px-5 py-3 text-6xl font-bold">404</h1>
        <h2 className="text-3xl font-bold">Page Not Found</h2>
        <p className="text-muted-foreground text-lg">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="bg-brand-primary text-brand-secondary inline-block rounded-lg px-6 py-3 font-semibold transition-opacity hover:opacity-90"
          >
            Back to Home
          </Link>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="border-brand-primary inline-block rounded-lg border px-6 py-3 font-semibold"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
