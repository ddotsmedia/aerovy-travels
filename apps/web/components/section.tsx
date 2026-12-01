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
    <div className="mx-auto mb-10 max-w-2xl text-center">
      {eyebrow && (
        <p
          className={`text-xs font-semibold tracking-[0.3em] uppercase ${light ? "text-champagne" : "text-burgundy-light"}`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-2 text-3xl font-semibold sm:text-4xl ${light ? "text-white" : "text-burgundy"}`}
      >
        {title}
      </h2>
      <hr className="divider-champagne mx-auto mt-4 w-32" />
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
    <section id={id} className={`px-4 py-16 sm:px-6 lg:px-8 ${className}`}>
      <Reveal className="mx-auto max-w-7xl">{children}</Reveal>
    </section>
  );
}
