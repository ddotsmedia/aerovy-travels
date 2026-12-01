"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

/** Progress dots for a horizontally scrolling element. */
export function useScrollDots(ref: React.RefObject<HTMLElement | null>, count: number) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const on = () => {
      const max = el.scrollWidth - el.clientWidth;
      setI(max > 0 ? Math.round((Math.abs(el.scrollLeft) / max) * (count - 1)) : 0);
    };
    on();
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, [ref, count]);
  return i;
}

export function Dots({
  count,
  index,
  className = "",
}: {
  count: number;
  index: number;
  className?: string;
}) {
  if (count < 2) return null;
  return (
    <div className={`flex justify-center gap-1.5 md:hidden ${className}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, k) => (
        <span
          key={k}
          className={`h-1.5 rounded-full transition-all ${k === index ? "bg-burgundy w-5" : "w-1.5 bg-current opacity-30"}`}
        />
      ))}
    </div>
  );
}

/**
 * Swipeable scroll-snap row below md (next card peeks in), a normal grid from md up.
 * Pass the grid classes for >= md in `grid`. `light` = dots for dark backgrounds.
 */
export function SnapCarousel({
  children,
  grid = "md:grid-cols-2 lg:grid-cols-4",
  label,
  light = false,
  itemClass = "w-[78%] max-w-xs",
}: {
  children: ReactNode;
  grid?: string;
  label: string;
  light?: boolean;
  itemClass?: string;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const items = Children.toArray(children);
  const idx = useScrollDots(ref, items.length);
  return (
    <div>
      <ul
        ref={ref}
        aria-label={label}
        className={`-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-3 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] md:mx-0 md:grid md:gap-5 md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden ${grid}`}
      >
        {items.map((c, k) => (
          <li key={k} className={`shrink-0 snap-start ${itemClass} md:w-auto md:max-w-none`}>
            {c}
          </li>
        ))}
      </ul>
      <Dots
        count={items.length}
        index={idx}
        className={`mt-3 ${light ? "[&_.bg-burgundy]:bg-champagne text-white" : "text-ink"}`}
      />
    </div>
  );
}
