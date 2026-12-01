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
    <section className="bg-burgundy-dark relative overflow-hidden text-white">
      {image && (
        <Image src={image} alt="" fill sizes="100vw" priority className="object-cover opacity-35" />
      )}
      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <h1 className="max-w-3xl text-[clamp(1.75rem,7vw,3rem)] leading-tight font-bold text-balance">
          {title}
        </h1>
        {sub && <p className="mt-4 max-w-[65ch] text-base text-white/85 sm:text-lg">{sub}</p>}
        {children}
      </div>
    </section>
  );
}
