import Image from "next/image";
import Link from "next/link";
import { Price } from "./price";
import { L } from "@/lib/use-lang";
import type { Destination } from "@/lib/travel-data";

export function DestinationCard({ d, from }: { d: Destination; from?: number }) {
  return (
    <Link
      href={`/holidays/${d.region}/${d.slug}`}
      className="card-lux group bg-burgundy-dark relative block aspect-[4/5] overflow-hidden"
    >
      <Image
        src={d.image}
        alt={`${d.name} holiday packages`}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4 text-white">
        <h3 className="text-xl font-semibold">{d.name}</h3>
        <p className="text-xs text-white/80">{d.blurb}</p>
        {from ? (
          <p className="text-champagne mt-2 text-sm font-semibold">
            <L en="From" ar="ابتداءً من" /> <Price aed={from} />
          </p>
        ) : null}
      </div>
    </Link>
  );
}
