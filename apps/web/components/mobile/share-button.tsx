"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

/** Web Share API with a copy-link fallback and a small toast. */
export function ShareButton({
  title,
  text,
  className = "",
  label = "Share",
}: {
  title: string;
  text?: string;
  className?: string;
  label?: string;
}) {
  const [toast, setToast] = useState("");
  const say = (m: string) => {
    setToast(m);
    window.setTimeout(() => setToast(""), 2500);
  };
  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (e) {
        if ((e as DOMException).name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      say("Link copied");
    } catch {
      window.prompt("Copy this link", url);
    }
  }
  return (
    <>
      <button
        type="button"
        onClick={share}
        className={`text-burgundy inline-flex min-h-11 items-center gap-2 rounded-full border border-current px-4 text-sm font-semibold transition active:scale-95 ${className}`}
      >
        <Share2 className="size-4" aria-hidden="true" />
        {label}
      </button>
      <div role="status" aria-live="polite" className="contents">
        {toast && (
          <div className="bg-ink fixed bottom-[calc(6rem+env(safe-area-inset-bottom))] left-1/2 z-[70] flex -translate-x-1/2 items-center gap-2 rounded-full px-4 py-2.5 text-sm text-white shadow-xl">
            <Check className="size-4" aria-hidden="true" />
            {toast}
          </div>
        )}
      </div>
    </>
  );
}
