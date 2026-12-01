"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/** Footer column: a tap-to-expand accordion below md, always open from md up. */
export function FooterAccordion({ title, children }: { title: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/10 md:border-0">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="font-display text-champagne flex min-h-12 w-full items-center justify-between text-start text-base font-semibold md:hidden"
      >
        {title}
        <ChevronDown
          className={`size-5 transition-transform md:hidden ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      <h3 className="font-display text-champagne hidden text-base font-semibold md:block">
        {title}
      </h3>
      <hr className="divider-champagne my-3 hidden md:block" />
      <div className={`${open ? "block pb-3" : "hidden"} md:block md:pb-0`}>{children}</div>
    </div>
  );
}
