"use client";

import { useEffect, useRef, useState } from "react";

// Counts up when scrolled into view. Non-numeric values (24/7) are shown as is.
export function Counter({ value }: { value: string }) {
  const m = /^(\d[\d,]*)(.*)$/.exec(value);
  const target = m ? Number(m[1]!.replace(/,/g, "")) : null;
  const suffix = m?.[2] ?? "";
  const [n, setN] = useState(target ?? 0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (target === null || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / 1400);
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [target]);

  if (target === null) return <span ref={ref}>{value}</span>;
  return (
    <span ref={ref}>
      {n.toLocaleString("en")}
      {suffix}
    </span>
  );
}
