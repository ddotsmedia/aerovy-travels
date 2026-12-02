"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Pauses the CSS animations while off-screen and adds a tiny mouse parallax (desktop pointers only). */
export function RouteMapMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const drift = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) =>
      el.classList.toggle("rm-paused", !e?.isIntersecting),
    );
    io.observe(el);
    const fine =
      matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let x = 0;
    let y = 0;
    const move = (e: PointerEvent) => {
      x = (e.clientX / innerWidth - 0.5) * 2;
      y = (e.clientY / innerHeight - 0.5) * 2;
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          if (drift.current) drift.current.style.transform = `translate3d(${x * 6}px,${y * 6}px,0)`;
        });
    };
    if (fine) addEventListener("pointermove", move, { passive: true });
    return () => {
      io.disconnect();
      removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={root} className="relative">
      <span className="rm-blob rm-blob-a" aria-hidden="true" />
      <span className="rm-blob rm-blob-b" aria-hidden="true" />
      <span className="rm-blob rm-blob-c rm-d" aria-hidden="true" />
      <div ref={drift} className="rm-drift relative">
        {children}
      </div>
    </div>
  );
}
