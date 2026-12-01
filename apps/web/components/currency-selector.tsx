"use client";
import { useEffect, useState } from "react";
import { DollarSign } from "lucide-react";
import { useCurrencyStore, type Currency } from "@/lib/store/currency";

const currencies: { code: Currency; label: string }[] = [
  { code: "AED", label: "AED · UAE Dirham" },
  { code: "USD", label: "USD · US Dollar" },
  { code: "EUR", label: "EUR · Euro" },
  { code: "GBP", label: "GBP · British Pound" },
  { code: "INR", label: "INR · Indian Rupee" },
];

export function CurrencySelector({ glass = false }: { glass?: boolean }) {
  const selected = useCurrencyStore((s) => s.selected);
  const setCurrency = useCurrencyStore((s) => s.setCurrency);
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  // Persisted choice is applied after mount to keep SSR markup stable.
  useEffect(() => setMounted(true), []);
  const code = mounted ? selected : "AED";

  function pick(next: Currency) {
    setCurrency(next);
    setOpen(false);
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className={`flex h-11 items-center gap-1.5 rounded-md border px-3 text-sm transition-colors ${
          glass
            ? "border-white/30 bg-white/10 text-white hover:border-white/60 hover:bg-white/20"
            : "border-border bg-bg text-ink hover:border-brand-primary"
        }`}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <DollarSign
          className={`size-3.5 ${glass ? "text-white/80" : "text-muted"}`}
          aria-hidden="true"
        />
        {code}
      </button>
      {open && (
        <ul
          role="listbox"
          className="border-border bg-bg text-ink absolute right-0 mt-2 w-52 rounded-lg border p-1 text-sm shadow-lg"
        >
          {currencies.map((c) => (
            <li key={c.code}>
              <button
                onClick={() => pick(c.code)}
                className={`hover:bg-surface flex min-h-11 w-full items-center justify-between rounded-md px-3 py-2 text-left ${
                  c.code === code ? "bg-brand-primary/10 font-medium" : ""
                }`}
              >
                <span>{c.label}</span>
                {c.code === code && <span className="text-gold">✓</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
