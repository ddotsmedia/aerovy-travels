import Image from "next/image";
import { HERO_IMAGE } from "@/lib/routes";
import { L } from "@/lib/use-lang";
import { WhatsAppCta } from "@/components/whatsapp-button";
import { hasWhatsapp } from "@/lib/site-config";

// Static, server-rendered hero: sky imagery under a burgundy gradient (left strong, right light).
export function FlightHero() {
  return (
    <section className="bg-burgundy-dark relative -mt-[calc(4rem+env(safe-area-inset-top))] overflow-hidden text-white md:-mt-[calc(76px+env(safe-area-inset-top))]">
      <Image
        src={HERO_IMAGE}
        quality={60}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[68%_center] md:object-center"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(74,20,32,.88) 0%, rgba(74,20,32,.7) 45%, rgba(107,30,46,.38) 100%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 pt-32 pb-28 sm:px-6 md:pt-[150px] md:pb-32 lg:px-8 lg:pt-[180px]">
        <p className="text-champagne text-xs font-semibold tracking-[0.3em] uppercase">
          <L en="Abu Dhabi travel agency" ar="وكالة سفر في أبوظبي" />
        </p>
        <h1 className="mt-4 max-w-3xl text-[clamp(2rem,9vw,3.75rem)] leading-tight font-bold text-balance">
          <L en="Flights & Travel, Sorted." ar="طيران وسفر، بلا عناء." />
        </h1>
        <p className="mt-4 max-w-[65ch] text-base text-white/90 sm:text-lg">
          <L
            en="Best fares from Abu Dhabi & Dubai, plus hotels, visas and insurance, handled by one team."
            ar="أفضل الأسعار من أبوظبي ودبي، مع الفنادق والتأشيرات والتأمين، عبر فريق واحد."
          />
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#search"
            className="btn-lux text-burgundy-dark inline-flex h-12 items-center rounded-full bg-white px-8 text-xs font-semibold hover:bg-[#f6edef] active:scale-[.98]"
          >
            <L en="Search Flights" ar="ابحث عن رحلات" />
          </a>
          {hasWhatsapp && (
            <WhatsAppCta
              light
              name="a flight booking"
              path="/"
              label="WhatsApp an Agent"
              className="shrink-0"
            />
          )}
        </div>
      </div>
    </section>
  );
}
