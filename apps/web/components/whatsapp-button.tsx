"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { waLink, waContextMessage } from "@/lib/whatsapp";
import { hasWhatsapp } from "@/lib/site-config";

// Records a lead event (best effort) when a WhatsApp link is clicked.
export function trackLead(event: string, page: string) {
  try {
    const body = JSON.stringify({ event, page });
    if (navigator.sendBeacon) {
      navigator.sendBeacon("/api/leads", new Blob([body], { type: "application/json" }));
    } else {
      void fetch("/api/leads", { method: "POST", body, keepalive: true });
    }
  } catch {
    /* ignore */
  }
}

export function TrackedWhatsApp({
  message,
  event = "whatsapp_click",
  className,
  children,
  ...rest
}: {
  message: string;
  event?: string;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
}) {
  const path = usePathname();
  if (!hasWhatsapp) return null;
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noreferrer"
      className={className}
      onClick={() => trackLead(event, path)}
      {...rest}
    >
      {children}
    </a>
  );
}

// Context button: item name + URL pre-filled into the message.
export function WhatsAppCta({
  name,
  path,
  label = "Enquire on WhatsApp",
  dates,
  travellers,
  light,
  className = "",
}: {
  name: string;
  path: string;
  label?: string;
  dates?: string;
  travellers?: string;
  light?: boolean;
  className?: string;
}) {
  const origin = process.env.NEXT_PUBLIC_APP_URL || "https://aerovy.ae";
  return (
    <TrackedWhatsApp
      message={waContextMessage(name, `${origin}${path}`, dates, travellers)}
      event={`whatsapp:${path}`}
      className={`btn-lux inline-flex h-12 items-center justify-center gap-2 rounded-full border px-6 text-xs font-semibold transition-colors ${
        light
          ? "hover:text-burgundy-dark border-white text-white hover:bg-white"
          : "border-burgundy text-burgundy hover:bg-burgundy hover:text-white"
      } ${className}`}
    >
      <MessageCircle className="size-4" aria-hidden="true" />
      {label}
    </TrackedWhatsApp>
  );
}
