"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@aerovy/ui";

const KEY = "aerovy:cookie-consent-v1";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.localStorage.getItem(KEY)) setVisible(true);
  }, []);

  function save(choice: "all" | "necessary") {
    window.localStorage.setItem(KEY, choice);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="border-border bg-bg/95 fixed inset-x-3 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-50 mx-auto max-w-2xl rounded-2xl border px-3 py-2 shadow-xl backdrop-blur-lg sm:inset-x-auto sm:right-auto sm:left-5 sm:p-5 md:bottom-3">
      <h2 className="text-sm font-semibold">Cookies help us improve your trip.</h2>
      <p className="text-muted mt-1 hidden text-xs sm:block">
        We use strictly-necessary cookies to run the site. With your consent we also use analytics
        and marketing cookies. Read our{" "}
        <Link href="/cookies" className="underline">
          cookie policy
        </Link>
        .
      </p>
      <div className="mt-1.5 flex flex-wrap items-center gap-2 sm:mt-4">
        <Button size="sm" className="min-h-11" onClick={() => save("all")}>
          Accept all
        </Button>
        <Button size="sm" variant="outline" className="min-h-11" onClick={() => save("necessary")}>
          Only necessary
        </Button>
        <Link
          href="/cookies"
          className="text-muted hover:text-gold inline-flex min-h-11 items-center px-3 py-1.5 text-xs"
        >
          Customise →
        </Link>
      </div>
    </div>
  );
}
