"use client";

import { useEffect, useRef } from "react";
import { DealCard, type DealView } from "./deal-card";
import { Dots, useScrollDots } from "../snap-carousel";

// Scroll-snap carousel: swipe natively, auto-slides only while on screen and not hovered/touched.
export function DealsCarousel({ deals }: { deals: DealView[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const state = useRef({ visible: false, hold: false });
  const idx = useScrollDots(ref, deals.length);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      state.current.visible = Boolean(e?.isIntersecting);
    });
    io.observe(el);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setInterval(() => {
      const s = state.current;
      if (reduce || !s.visible || s.hold) return;
      const step = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 320;
      const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
      el.scrollTo({ left: end ? 0 : el.scrollLeft + step + 20, behavior: "smooth" });
    }, 4500);
    return () => {
      io.disconnect();
      clearInterval(id);
    };
  }, []);

  const hold = (v: boolean) => () => {
    state.current.hold = v;
  };
  return (
    <div>
      <div
        ref={ref}
        className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-6 [scrollbar-width:thin] sm:mx-0 sm:px-0"
        onMouseEnter={hold(true)}
        onMouseLeave={hold(false)}
        onTouchStart={hold(true)}
        onTouchEnd={() => setTimeout(hold(false), 3000)}
        onFocus={hold(true)}
        onBlur={hold(false)}
        tabIndex={-1}
      >
        {deals.map((d, i) => (
          <div key={d.id} className="w-[85%] shrink-0 snap-start sm:w-[45%] lg:w-[31%]">
            <DealCard deal={d} priority={i === 0} />
          </div>
        ))}
      </div>
      <Dots count={deals.length} index={idx} className="text-ink" />
    </div>
  );
}
