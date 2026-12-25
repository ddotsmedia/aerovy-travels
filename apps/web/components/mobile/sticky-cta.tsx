"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/whatsapp";
import { trackLead } from "@/components/whatsapp-button";

/**
 * Mobile-only sticky bar above the app bar: optional price + Enquire + WhatsApp.
 * Hides while the #enquiry form is on screen so it never covers the form.
 */
export function StickyCta({
  price,
  waMessage,
  href = "#enquiry",
  event = "sticky_cta",
}: {
  price?: string;
  waMessage: string;
  href?: string;
  event?: string;
}) {
  const [hide, setHide] = useState(false);
  useEffect(() => {
    document.body.dataset.cta = "1";
    const target = document.querySelector(href.startsWith("#") ? href : "#enquiry");
    let io: IntersectionObserver | undefined;
    if (target) {
      io = new IntersectionObserver(([e]) => setHide(Boolean(e?.isIntersecting)), {
        threshold: 0.15,
      });
      io.observe(target);
    }
    return () => {
      delete document.body.dataset.cta;
      io?.disconnect();
    };
  }, [href]);
  if (hide) return null;
  return (
    <div className="border-champagne/50 fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 flex items-center gap-3 border-t bg-white px-4 py-2.5 shadow-[0_-4px_16px_rgba(0,0,0,.08)] md:hidden">
      <div className="min-w-0 flex-1 leading-tight">
        {price ? (
          <>
            <span className="text-ink/70 block text-xs">From</span>
            <span className="text-burgundy block truncate text-lg font-semibold">{price}</span>
          </>
        ) : (
          <span className="text-burgundy text-sm font-semibold">Ready to plan this trip?</span>
        )}
      </div>
      <a
        href={waLink(waMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        onClick={() => trackLead(event, "sticky")}
        className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#1a7a43] text-white transition active:scale-95"
      >
        <MessageCircle className="size-5" aria-hidden="true" />
      </a>
      <a
        href={href}
        className="bg-burgundy active:bg-burgundy-dark flex h-12 shrink-0 items-center rounded-full px-7 text-sm font-semibold text-white transition active:scale-95"
      >
        Enquire
      </a>
    </div>
  );
}
