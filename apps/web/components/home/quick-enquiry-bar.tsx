"use client";

import { useState } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { L } from "@/lib/use-lang";

const tabs = [
  { key: "holidays", en: "Holidays", ar: "عطلات" },
  { key: "flights", en: "Flights", ar: "طيران" },
  { key: "hotels", en: "Hotels", ar: "فنادق" },
  { key: "visa", en: "Visa", ar: "تأشيرة" },
] as const;

// Overlaps the hero bottom edge; every tab posts to the same enquiry API.
export function QuickEnquiryBar() {
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("holidays");
  return (
    <div className="relative z-10 mx-auto -mt-20 max-w-6xl px-4 sm:px-6">
      <div className="card-lux text-ink bg-white p-4 shadow-2xl sm:p-6">
        <div
          role="tablist"
          aria-label="Enquiry type"
          className="border-champagne/50 mb-4 flex flex-wrap gap-1 border-b"
        >
          {tabs.map((t) => (
            <button
              key={t.key}
              role="tab"
              aria-selected={tab === t.key}
              onClick={() => setTab(t.key)}
              className={`btn-lux -mb-px min-h-11 border-b-2 px-4 text-xs font-semibold ${
                tab === t.key
                  ? "border-burgundy text-burgundy"
                  : "text-ink/60 hover:text-ink border-transparent"
              }`}
            >
              <L en={t.en} ar={t.ar} />
            </button>
          ))}
        </div>
        <EnquiryForm
          key={tab}
          layout="bar"
          source={`quick-${tab}`}
          cta="Get my quote"
          email={false}
        />
      </div>
    </div>
  );
}
