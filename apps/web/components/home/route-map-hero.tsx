import Link from "next/link";
import { Clock, Globe2, MessageCircle } from "lucide-react";
import { L } from "@/lib/use-lang";
import { WhatsAppCta } from "@/components/whatsapp-button";
import { hasWhatsapp } from "@/lib/site-config";
import { RouteMapMotion } from "./route-map-motion";
import { WORLD_BASE, WORLD_H, WORLD_NEAR, WORLD_PINS, WORLD_W } from "./world-dots.svg";

type Dest = {
  code: string;
  city: string;
  pos: "t" | "b" | "l" | "r";
  mobile?: boolean;
  m?: "t" | "b";
};
const DESTS: Dest[] = [
  { code: "COK", city: "Kochi", pos: "b", mobile: true },
  { code: "BOM", city: "Mumbai", pos: "r" },
  { code: "LHR", city: "London", pos: "b", m: "t", mobile: true },
  { code: "IST", city: "Istanbul", pos: "t", mobile: true },
  { code: "TBS", city: "Tbilisi", pos: "r" },
  { code: "CAI", city: "Cairo", pos: "b" },
  { code: "MNL", city: "Manila", pos: "r", m: "b", mobile: true },
  { code: "BKK", city: "Bangkok", pos: "b" },
];

const A = WORLD_PINS.AUH!;
const f = (n: number) => Math.round(n * 100) / 100;
// Quadratic bezier, control point lifted toward the north in proportion to the distance.
const arcs = DESTS.map((d, i) => {
  const [x, y] = WORLD_PINS[d.code]!;
  const dist = Math.hypot(x - A[0], y - A[1]);
  const cx = (A[0] + x) / 2;
  const cy = (A[1] + y) / 2 - Math.max(5, dist * 0.42);
  // Distinct durations (6.5-9.5s) and evenly spaced phases keep the planes spread along their arcs.
  const dur = f(6.5 + (((i * 5) % 8) / 7) * 3);
  const delay = -f((((i * 3) % 8) / 8) * dur);
  return { ...d, x, y, dur, delay, d: `M${A[0]} ${A[1]}Q${f(cx)} ${f(cy)} ${x} ${y}`, i };
});
const pct = (v: number, max: number) => `${f((v / max) * 100)}%`;
const PLANE =
  "M2.1 0 .3-.4-.9-1.9-1.3-1.8-.7-.35-1.7-.3-2-.9-2.4-.85-2.1 0-2.4.85-2 .9-1.7.3-.7.35-1.3 1.8-.9 1.9.3.4Z";

export function RouteMapHero() {
  return (
    <section
      className="rm-hero relative isolate -mt-[calc(4rem+env(safe-area-inset-top))] overflow-hidden text-white md:-mt-[calc(76px+env(safe-area-inset-top))]"
      style={{
        background: "radial-gradient(ellipse 75% 85% at 68% 50%, #6B1E2E 0%, #2A0A14 80%)",
      }}
    >
      <div className="rm-grain absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 pt-28 pb-28 sm:px-6 md:pt-[150px] lg:min-h-[88vh] lg:grid-cols-[5fr_7fr] lg:gap-6 lg:px-8 lg:pt-[130px] lg:pb-32">
        <div>
          <p className="text-champagne text-base font-semibold tracking-[0.2em] uppercase sm:text-lg">
            <L en="Travel agency in Abu Dhabi" ar="وكالة سفر في أبوظبي" />
          </p>
          <h1 className="font-display mt-4 text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.08] font-bold text-balance text-white">
            <L en="Flights & Travel, Sorted." ar="طيران وسفر، بلا عناء." />
          </h1>
          <p className="mt-5 max-w-[48ch] text-base text-white/85 sm:text-lg">
            <L
              en="Best fares from Abu Dhabi & Dubai, plus hotels, visas and insurance, handled by one team."
              ar="أفضل الأسعار من أبوظبي ودبي، مع الفنادق والتأشيرات والتأمين، عبر فريق واحد."
            />
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/flights"
              className="btn-lux bg-champagne text-burgundy-dark inline-flex h-12 items-center rounded-full px-8 text-xs font-semibold hover:brightness-105 active:scale-[.98]"
            >
              <L en="Get Best Fares" ar="احصل على أفضل الأسعار" />
            </Link>
            {hasWhatsapp && (
              <WhatsAppCta
                light
                name="a flight booking"
                path="/"
                label="WhatsApp an Agent"
                className="shrink-0 bg-white/10 backdrop-blur-sm"
              />
            )}
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/80">
            <li className="flex items-center gap-2">
              <Globe2 className="text-champagne size-4" aria-hidden="true" />
              <L en="120+ airports" ar="أكثر من 120 مطاراً" />
            </li>
            <li className="flex items-center gap-2">
              <Clock className="text-champagne size-4" aria-hidden="true" />
              <L en="Reply within 30 min" ar="رد خلال 30 دقيقة" />
            </li>
            {hasWhatsapp && (
              <li className="flex items-center gap-2">
                <MessageCircle className="text-champagne size-4" aria-hidden="true" />
                <L en="24/7 WhatsApp" ar="واتساب 24/7" />
              </li>
            )}
          </ul>
        </div>

        <RouteMapMotion>
          <p className="sr-only">
            <L en="Map of popular routes from Abu Dhabi" ar="خريطة أشهر الوجهات من أبوظبي" />
          </p>
          <div
            className="relative w-full"
            style={{ aspectRatio: `${WORLD_W} / ${WORLD_H}` }}
            aria-hidden="true"
          >
            <svg
              viewBox={`0 0 ${WORLD_W} ${WORLD_H}`}
              className="absolute inset-0 size-full overflow-visible"
              fill="none"
              strokeLinecap="round"
            >
              <defs>
                {arcs.map((a) => (
                  <linearGradient
                    key={a.code}
                    id={`rmg-${a.code}`}
                    gradientUnits="userSpaceOnUse"
                    x1={A[0]}
                    y1={A[1]}
                    x2={a.x}
                    y2={a.y}
                  >
                    <stop offset="0" stopColor="#D4B483" stopOpacity="0.1" />
                    <stop offset="0.45" stopColor="#D4B483" stopOpacity="0.85" />
                    <stop offset="1" stopColor="#D4B483" />
                  </linearGradient>
                ))}
              </defs>
              <path d={WORLD_BASE} stroke="#fff" strokeOpacity="0.14" strokeWidth="0.55" />
              <path d={WORLD_NEAR} stroke="#fff" strokeOpacity="0.2" strokeWidth="0.55" />
              {arcs.map((a) => (
                <g key={a.code} className={a.mobile ? "" : "rm-d"}>
                  <path
                    d={a.d}
                    className="rm-arc"
                    pathLength={1}
                    stroke={`url(#rmg-${a.code})`}
                    strokeWidth="0.28"
                    style={{ animationDelay: `${f(a.i * 0.35)}s` }}
                  />
                  <circle
                    cx={a.x}
                    cy={a.y}
                    r="0.7"
                    fill="#fff"
                    className="rm-fade"
                    style={{ animationDelay: `${f(1.2 + a.i * 0.35)}s` }}
                  />
                  <g
                    className="rm-plane"
                    style={{
                      offsetPath: `path('${a.d}')`,
                      animationDuration: `${a.dur}s`,
                      animationDelay: `${a.delay}s`,
                    }}
                  >
                    <path d={PLANE} fill="#fff" transform="scale(1.05)" />
                  </g>
                </g>
              ))}
              <circle
                cx={A[0]}
                cy={A[1]}
                r="1.5"
                className="rm-pulse"
                stroke="#D4B483"
                strokeWidth="0.25"
              />
              <circle
                cx={A[0]}
                cy={A[1]}
                r="1.5"
                className="rm-pulse"
                stroke="#D4B483"
                strokeWidth="0.25"
                style={{ animationDelay: "1.5s" }}
              />
              <circle cx={A[0]} cy={A[1]} r="1" fill="#D4B483" />
            </svg>
            {arcs.map((a) => (
              <span
                key={a.code}
                className={`rm-label rm-pos-${a.pos} ${a.m ? `rm-m-${a.m}` : ""} ${a.mobile ? "" : "rm-d"}`}
                style={{
                  left: pct(a.x, WORLD_W),
                  top: pct(a.y, WORLD_H),
                  animationDelay: `${f(1.2 + a.i * 0.35)}s`,
                }}
              >
                {a.city} · {a.code}
              </span>
            ))}
            <span
              className="rm-label rm-pos-b rm-origin"
              style={{ left: pct(A[0], WORLD_W), top: pct(A[1], WORLD_H) }}
            >
              Abu Dhabi · AUH
            </span>
          </div>
        </RouteMapMotion>
      </div>
    </section>
  );
}
