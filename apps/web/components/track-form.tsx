"use client";

import { Button, Input } from "@aerovy/ui";
import { siteConfig, waDigits } from "@/lib/site-config";

// Sends the booking reference to the team on WhatsApp (no booking lookup exists yet).
export function TrackForm() {
  return (
    <form
      className="mt-6 space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        const ref = String(new FormData(e.currentTarget).get("ref") ?? "").trim();
        const text = encodeURIComponent(`Hello, please check my booking ${ref}`);
        window.open(
          `https://wa.me/${waDigits(siteConfig.whatsapp)}?text=${text}`,
          "_blank",
          "noopener",
        );
      }}
    >
      <label className="block">
        <span className="text-sm font-medium">Booking reference</span>
        <Input
          name="ref"
          placeholder="AER-XXXX"
          className="mt-1 font-mono"
          required
          maxLength={40}
        />
      </label>
      <Button size="lg" fullWidth type="submit">
        Ask about my booking on WhatsApp
      </Button>
    </form>
  );
}
