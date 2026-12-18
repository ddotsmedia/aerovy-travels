import Image from "next/image";
import Link from "next/link";
import { Moon } from "lucide-react";
import { Price } from "./price";
import { L } from "@/lib/use-lang";
import type { Package } from "@/lib/server/store";

export function PackageCard({ p, priority = false }: { p: Package; priority?: boolean }) {
  return (
    <Link href={`/packages/${p.slug}`} className="card-lux text-ink block overflow-hidden bg-white">
      <div className="relative aspect-[4/3] w-full">
        <Image
          src={p.images[0] ?? "/opengraph-image"}
          alt={`${p.title} from the UAE`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
          className="object-cover"
        />
        <span className="text-burgundy-light ring-burgundy-200 absolute start-3 top-3 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold ring-1">
          <Moon className="size-3" aria-hidden="true" /> {p.nights} <L en="nights" ar="ليالٍ" />
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold">{p.title}</h3>
        <p className="text-ink/60 mt-1 line-clamp-1 text-sm">{p.highlights.join(" · ")}</p>
        <p className="mt-3 text-sm">
          <span className="text-ink/60">
            <L en="From" ar="ابتداءً من" />{" "}
          </span>
          <Price aed={p.priceFrom} className="text-burgundy text-xl font-bold" />
          <span className="text-ink/60 text-xs">
            {" "}
            <L en="per person" ar="للشخص" />
          </span>
        </p>
      </div>
    </Link>
  );
}
