import Image from "next/image";
import { Clock, Globe2, MessageCircle } from "lucide-react";
import { HomeFlightPanel } from "./home-flight-panel";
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
const PLANE =
  "M2.1 0 .3-.4-.9-1.9-1.3-1.8-.7-.35-1.7-.3-2-.9-2.4-.85-2.1 0-2.4.85-2 .9-1.7.3-.7.35-1.3 1.8-.9 1.9.3.4Z";

export function RouteMapHero() {
  return (
    <section className="rm-hero relative overflow-hidden bg-gradient-to-b from-white to-neutral-50">
      <div className="relative mx-auto max-w-7xl px-4 pt-6 pb-10 sm:px-6 md:pt-10 md:pb-14 lg:px-8">
        <div className="relative z-[2] mb-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-2 md:mb-7">
          <div className="relative isolate">
            <Image
              src="/brand/aerovy-mark.svg"
              alt=""
              aria-hidden="true"
              width={560}
              height={375}
              className="pointer-events-none absolute start-1/2 top-1/2 -z-10 h-auto w-[60vw] max-w-[720px] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
            />
            <p className="text-burgundy-700 text-sm font-semibold tracking-widest uppercase sm:text-base">
              <L en="Travel agency in Abu Dhabi" ar="وكالة سفر في أبوظبي" />
            </p>
            <h1 className="font-display text-burgundy mt-1 text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.1] font-bold text-balance">
              <L en="Flights & Travel" ar="طيران وسفر" />
            </h1>
            <p className="text-ink/75 mt-2 max-w-[60ch] text-sm sm:text-base">
              <L
                en="Best fares from Abu Dhabi & Dubai, plus hotels, visas and insurance, handled by one team."
                ar="أفضل الأسعار من أبوظبي ودبي، مع الفنادق والتأشيرات والتأمين، عبر فريق واحد."
              />
            </p>
          </div>
          {hasWhatsapp && (
            <WhatsAppCta
              name="a flight booking"
              path="/"
              label="WhatsApp an Agent"
              className="!text-gold-deep hover:!text-burgundy shrink-0 !border-0 !px-0 underline hover:!bg-transparent max-md:!hidden"
            />
          )}
        </div>
        <div className="pointer-events-none relative z-[1] mb-3 w-full md:mb-4" aria-hidden="true">
          <div className="w-full md:-mt-[13%]">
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
                        <stop offset="0" style={{ stopColor: "var(--gold)" }} stopOpacity="0.05" />
                        <stop
                          offset="0.45"
                          style={{ stopColor: "var(--gold)" }}
                          stopOpacity="0.5"
                        />
                        <stop offset="1" style={{ stopColor: "var(--gold)" }} stopOpacity="0.5" />
                      </linearGradient>
                    ))}
                  </defs>
                  <path
                    d={WORLD_BASE}
                    style={{ stroke: "var(--neutral-200)" }}
                    strokeOpacity="1"
                    strokeWidth="0.55"
                  />
                  <path
                    d={WORLD_NEAR}
                    style={{ stroke: "var(--neutral-200)" }}
                    strokeOpacity="1"
                    strokeWidth="0.55"
                  />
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
                        className="rm-fade"
                        style={{ fill: "var(--gold)", animationDelay: `${f(1.2 + a.i * 0.35)}s` }}
                      />
                      <g
                        className="rm-plane"
                        style={{
                          offsetPath: `path('${a.d}')`,
                          animationDuration: `${a.dur}s`,
                          animationDelay: `${a.delay}s`,
                        }}
                      >
                        <path
                          d={PLANE}
                          style={{ fill: "var(--gold-deep)" }}
                          transform="scale(1.05)"
                        />
                      </g>
                    </g>
                  ))}
                  <circle
                    cx={A[0]}
                    cy={A[1]}
                    r="1.5"
                    className="rm-pulse"
                    style={{ stroke: "var(--gold)" }}
                    strokeWidth="0.25"
                  />
                  <circle
                    cx={A[0]}
                    cy={A[1]}
                    r="1.5"
                    className="rm-pulse"
                    strokeWidth="0.25"
                    style={{ stroke: "var(--gold)", animationDelay: "1.5s" }}
                  />
                  <circle cx={A[0]} cy={A[1]} r="1" style={{ fill: "var(--gold-deep)" }} />
                </svg>
              </div>
            </RouteMapMotion>
          </div>
        </div>
        <HomeFlightPanel />
        <ul className="text-ink/75 mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs">
          <li className="flex items-center gap-2">
            <Globe2 className="text-gold-accent size-4" aria-hidden="true" />
            <L en="120+ airports" ar="أكثر من 120 مطاراً" />
          </li>
          <li className="flex items-center gap-2">
            <Clock className="text-gold-accent size-4" aria-hidden="true" />
            <L en="Reply within 30 min" ar="رد خلال 30 دقيقة" />
          </li>
          {hasWhatsapp && (
            <li className="flex items-center gap-2">
              <MessageCircle className="text-gold-accent size-4" aria-hidden="true" />
              <L en="24/7 WhatsApp" ar="واتساب 24/7" />
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
