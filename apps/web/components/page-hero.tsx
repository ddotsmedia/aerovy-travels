import Image from "next/image";
import type { ReactNode } from "react";

// Compact hero with a heading; the one H1 for the page lives here.
export function PageHero({
  title,
  sub,
  image,
  children,
}: {
  title: ReactNode;
  sub?: ReactNode;
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-neutral-200 bg-neutral-50">
      {image && (
        <Image src={image} alt="" fill sizes="100vw" priority className="object-cover opacity-10" />
      )}
      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <h1 className="text-burgundy max-w-3xl text-[clamp(1.75rem,7vw,3rem)] leading-tight font-bold text-balance">
          {title}
        </h1>
        <hr className="bg-gold-accent mt-4 h-0.5 w-20 border-0" />
        {sub && <p className="text-ink/75 mt-4 max-w-[65ch] text-base sm:text-lg">{sub}</p>}
        {children}
      </div>
    </section>
  );
}
