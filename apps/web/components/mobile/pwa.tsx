"use client";

import { useEffect, useState } from "react";
import { Download, Share, X } from "lucide-react";

const VISITS = "aerovy:visits";
const DISMISSED = "aerovy:install-dismissed";
const CONSENT = "aerovy:cookie-consent-v1";

type InstallEvent = Event & { prompt: () => Promise<void> };

const store = {
  get(k: string) {
    try {
      return window.localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set(k: string, v: string) {
    try {
      window.localStorage.setItem(k, v);
    } catch {
      /* storage unavailable */
    }
  },
};

/** Registers the service worker (production only) and shows the Add-to-Home-Screen banner on the 2nd visit. */
export function Pwa() {
  const [evt, setEvt] = useState<InstallEvent | null>(null);
  const [ios, setIos] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (standalone || store.get(DISMISSED)) return;

    // Count one visit per browser session.
    let visits = Number(store.get(VISITS) ?? 0);
    try {
      if (!window.sessionStorage.getItem("aerovy:counted")) {
        window.sessionStorage.setItem("aerovy:counted", "1");
        visits += 1;
        store.set(VISITS, String(visits));
      }
    } catch {
      /* session storage unavailable */
    }
    if (visits < 2) return;

    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    setIos(isIos);
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setEvt(e as InstallEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    // Wait for the cookie choice so the two banners never overlap.
    const t = window.setInterval(() => {
      if (store.get(CONSENT)) {
        window.clearInterval(t);
        setShow(true);
      }
    }, 1500);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.clearInterval(t);
    };
  }, []);

  if (!show || (!evt && !ios)) return null;
  const dismiss = () => {
    store.set(DISMISSED, "1");
    setShow(false);
  };
  return (
    <div
      role="dialog"
      aria-label="Install the Aerovy app"
      className="bg-burgundy-dark fixed inset-x-3 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-40 flex items-center gap-3 rounded-2xl p-3 text-white shadow-2xl md:inset-x-auto md:end-6 md:bottom-6 md:max-w-sm"
    >
      <div className="bg-champagne text-burgundy-dark flex size-11 shrink-0 items-center justify-center rounded-xl">
        {evt ? (
          <Download className="size-5" aria-hidden="true" />
        ) : (
          <Share className="size-5" aria-hidden="true" />
        )}
      </div>
      <p className="min-w-0 flex-1 text-sm leading-snug">
        {evt ? (
          <>Add Aerovy to your home screen for faster booking.</>
        ) : (
          <>
            Install: tap <strong>Share</strong>, then <strong>Add to Home Screen</strong>.
          </>
        )}
      </p>
      {evt && (
        <button
          type="button"
          onClick={async () => {
            await evt.prompt();
            dismiss();
          }}
          className="bg-champagne text-burgundy-dark h-11 shrink-0 rounded-full px-4 text-xs font-semibold active:scale-95"
        >
          Install
        </button>
      )}
      <button
        type="button"
        aria-label="Dismiss"
        onClick={dismiss}
        className="flex size-11 shrink-0 items-center justify-center rounded-full active:bg-white/10"
      >
        <X className="size-5" aria-hidden="true" />
      </button>
    </div>
  );
}
