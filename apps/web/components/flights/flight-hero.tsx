import Image from "next/image";
import { HERO_IMAGE } from "@/lib/routes";
import { L } from "@/lib/use-lang";
import { WhatsAppCta } from "@/components/whatsapp-button";
import { hasWhatsapp } from "@/lib/site-config";

// Static, server-rendered hero: sky imagery under a burgundy gradient (left strong, right light).
export function FlightHero() {
  return (
    <section className="bg-burgundy-dark relative -mt-[76px] overflow-hidden text-white">
      <Image
        src={HERO_IMAGE}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(74,20,32,.88) 0%, rgba(74,20,32,.7) 45%, rgba(107,30,46,.38) 100%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 pt-[150px] pb-28 sm:px-6 md:pb-32 lg:px-8 lg:pt-[180px]">
        <p className="text-champagne text-xs font-semibold tracking-[0.3em] uppercase">
          <L en="Abu Dhabi travel agency" ar="وكالة سفر في أبوظبي" />
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
          <L en="Flights & Travel, Sorted." ar="طيران وسفر، بلا عناء." />
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">
          <L
            en="Best fares from Abu Dhabi & Dubai, plus hotels, visas and insurance, handled by one team."
            ar="أفضل الأسعار من أبوظبي ودبي، مع الفنادق والتأشيرات والتأمين، عبر فريق واحد."
          />
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#search"
            className="btn-lux text-burgundy-dark inline-flex h-12 items-center rounded-full bg-white px-8 text-xs font-semibold hover:bg-[#f6edef]"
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
