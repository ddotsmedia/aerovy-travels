"use client";

import Image from "next/image";
import Link from "next/link";
import { CountdownTimer } from "@/components/ui/countdown-timer";
import { Price } from "@/components/price";
import { WhatsAppCta } from "@/components/whatsapp-button";
import { L } from "@/lib/use-lang";
import { savingPct } from "@/lib/deal-util";

export type DealView = {
  id: string;
  type: "package" | "flight" | "visa";
  title: string;
  image: string;
  priceWas: number;
  priceNow: number;
  validUntil: string;
  packageSlug?: string;
  route?: string;
  seatsLeft?: number;
};

export function DealCard({ deal, priority = false }: { deal: DealView; priority?: boolean }) {
  const pct = savingPct(deal);
  const book = `/deals/${deal.id}`;
  return (
    <article className="card-lux text-ink flex h-full flex-col overflow-hidden bg-white">
      <div className="relative aspect-[4/3] w-full">
        <Image
          src={deal.image}
          alt={deal.title}
          fill
          sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 380px"
          priority={priority}
          className="object-cover"
        />
        {pct > 0 && (
          <span className="text-burgundy-light ring-burgundy-200 absolute start-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold ring-1">
            <L en={`Save ${pct}%`} ar={`وفر ${pct}%`} />
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold">{deal.title}</h3>
        {deal.route && <p className="text-ink/60 text-sm">{deal.route}</p>}
        <div className="mt-3 flex items-baseline gap-2">
          <Price aed={deal.priceNow} className="text-burgundy text-2xl font-bold" />
          {deal.priceWas > deal.priceNow && (
            <Price aed={deal.priceWas} className="text-ink/50 text-sm line-through" />
          )}
          <span className="text-ink/60 text-xs">
            <L en="per person" ar="للشخص" />
          </span>
        </div>
        <div className="text-ink/70 mt-2 space-y-1 text-xs">
          <CountdownTimer endDate={deal.validUntil} label="Ends in" />
          {deal.seatsLeft ? (
            <p className="text-burgundy font-semibold">
              <L
                en={`Only ${deal.seatsLeft} seats left`}
                ar={`متبقي ${deal.seatsLeft} مقاعد فقط`}
              />
            </p>
          ) : null}
        </div>
        <div className="mt-auto grid gap-2 pt-4">
          <Link
            href={book}
            className="btn-lux btn-gold inline-flex h-12 items-center justify-center rounded-full text-xs font-semibold text-white"
          >
            <L en="Book this deal" ar="احجز العرض" />
          </Link>
          <WhatsAppCta name={deal.title} path={book} label="WhatsApp" />
        </div>
      </div>
    </article>
  );
}
