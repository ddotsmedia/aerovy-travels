"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";

/** Appears after two screens of scroll; sits above the app bar and any sticky page CTA. */
export function BackToTop() {
  const [show, setShow] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 2);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  if (!show || pathname.startsWith("/admin")) return null;
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        })
      }
      className="btt bg-burgundy fixed right-4 z-30 flex size-12 items-center justify-center rounded-full text-white shadow-lg transition active:scale-95 md:right-6 md:bottom-24"
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </button>
  );
}
