import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionTitle({
  eyebrow,
  title,
  sub,
  light,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  sub?: ReactNode;
  light?: boolean;
}) {
  return (
    <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
      {eyebrow && (
        <p
          className={`text-xs font-semibold tracking-widest uppercase ${light ? "text-champagne" : "text-burgundy-600"}`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-2 text-[clamp(1.6rem,6vw,2.25rem)] leading-tight font-semibold text-balance ${light ? "text-white" : "text-burgundy"}`}
      >
        {title}
      </h2>
      <span
        aria-hidden="true"
        className={`mx-auto mt-4 block h-0.5 w-12 ${light ? "bg-champagne/70" : "bg-burgundy-light/70"}`}
      />
      {sub && <p className={`mt-4 ${light ? "text-white/80" : "text-ink/70"}`}>{sub}</p>}
    </div>
  );
}

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`px-4 py-12 sm:px-6 sm:py-16 lg:px-8 ${className}`}>
      <Reveal className="mx-auto max-w-7xl">{children}</Reveal>
    </section>
  );
}
