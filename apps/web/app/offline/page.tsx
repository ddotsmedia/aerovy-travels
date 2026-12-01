import { MessageCircle, Phone, WifiOff } from "lucide-react";
import { siteConfig, formatPhone } from "@/lib/site-config";
import { waLink } from "@/lib/whatsapp";
import { pageMeta } from "@/lib/seo";

export const metadata = {
  ...pageMeta({
    title: "You're offline | Aerovy Travels",
    description: "No connection right now. Call or WhatsApp Aerovy Travels and we will help you.",
    path: "/offline",
  }),
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <section className="bg-burgundy-tint px-4 py-20 text-center">
      <div className="mx-auto max-w-md">
        <WifiOff className="text-burgundy mx-auto size-12" aria-hidden="true" />
        <h1 className="text-burgundy mt-4 text-3xl font-semibold">You&apos;re offline</h1>
        <p className="text-ink/80 mt-3">
          Check your connection and try again. Meanwhile, call or WhatsApp us and an agent will help
          right away.
        </p>
        <div className="mt-7 flex flex-col gap-3">
          <a
            href={`tel:${siteConfig.phone}`}
            className="bg-burgundy inline-flex h-14 items-center justify-center gap-2 rounded-full text-sm font-semibold text-white active:scale-[.98]"
          >
            <Phone className="size-5" aria-hidden="true" />
            Call <bdi dir="ltr">{formatPhone(siteConfig.phone)}</bdi>
          </a>
          <a
            href={waLink("Hi Aerovy, I need help with my travel plans.")}
            className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#1a7a43] text-sm font-semibold text-white active:scale-[.98]"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}
