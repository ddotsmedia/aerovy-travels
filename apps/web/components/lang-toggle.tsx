"use client";

import { useEffect, useState } from "react";
import { useLanguageStore } from "@/lib/store/language";

export function LangToggle({ glass = false }: { glass?: boolean }) {
  const lang = useLanguageStore((s) => s.lang);
  const toggle = useLanguageStore((s) => s.toggle);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const current = mounted ? lang : "en";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={current === "en" ? "Switch to Arabic" : "Switch to English"}
      className={`h-11 min-w-11 rounded-md border px-3 text-sm font-medium transition-colors ${
        glass
          ? "border-white/30 bg-white/10 text-white hover:border-white/60 hover:bg-white/20"
          : "border-border bg-bg text-ink hover:border-brand-primary"
      }`}
    >
      {current === "en" ? "عربي" : "EN"}
    </button>
  );
}
