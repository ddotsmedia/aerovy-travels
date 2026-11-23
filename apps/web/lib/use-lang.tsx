"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useLanguageStore, type Lang } from "./store/language";

// Language after mount (EN on the server) to avoid hydration mismatches.
export function useLang(): Lang {
  const stored = useLanguageStore((s) => s.lang);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? stored : "en";
}

// Inline bilingual text: <L en="Home" ar="الرئيسية" />
export function L({ en, ar }: { en: ReactNode; ar: ReactNode }) {
  return <>{useLang() === "ar" ? ar : en}</>;
}
