"use client";

import { MessageCircle } from "lucide-react";
import { TrackedWhatsApp } from "./whatsapp-button";

// Floating WhatsApp button: bottom-end (right in LTR, left in RTL), above the mobile action bar.
export function WhatsAppFab() {
  return (
    <TrackedWhatsApp
      message="Hi Aerovy, I need help with travel planning"
      event="fab_whatsapp"
      aria-label="Chat on WhatsApp"
      className="fixed end-4 bottom-20 z-30 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-4 ring-[#25D366]/20 transition-transform hover:scale-105 lg:end-6 lg:bottom-6"
    >
      <MessageCircle className="size-6" aria-hidden="true" />
    </TrackedWhatsApp>
  );
}
