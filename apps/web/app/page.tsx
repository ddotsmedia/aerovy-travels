import Link from "next/link";
import {
  Plane,
  Hotel,
  FileCheck2,
  ShieldPlus,
  Car,
  Palmtree,
  Star,
  MessageCircle,
  Phone,
  BadgeCheck,
  Headset,
  Search,
} from "lucide-react";
import { RouteMapHero } from "@/components/home/route-map-hero";
import { QuickStart } from "@/components/home/quick-start";
import { PopularRoutes } from "@/components/flights/popular-routes";
import { OfferBand } from "@/components/home/offer-band";
import { Counter } from "@/components/home/counter";
import { DealsCarousel } from "@/components/deals/deals-carousel";
import { NewsletterCta } from "@/components/home/newsletter-cta";
import { TrustStrip } from "@/components/trust-strip";
import { JsonLd } from "@/components/JsonLd";
import { TrackedWhatsApp } from "@/components/whatsapp-button";
import { Section, SectionTitle } from "@/components/section";
import { SnapCarousel } from "@/components/snap-carousel";
import { L } from "@/lib/use-lang";
import { routes as seoRoutes, routePath } from "@/content/flights/routes";
import { routeKeywords } from "@/content/seo/keywords";
import { topVisas, visaPath } from "@/lib/visa-content";
import { siteConfig, hasPhone, hasWhatsapp } from "@/lib/site-config";
import { activeDeals, activePromotions, activeRoutes } from "@/lib/server/store";
import { getHiddenPaths } from "@/lib/server/pages";
import { isHidden } from "@/lib/pages";
import { getReviews } from "@/lib/server/reviews";
import { flightServiceLd, pageMeta } from "@/lib/seo";
import { KeywordContent } from "@/components/seo/keyword-content";
import { pageCopy } from "@/content/seo/page-copy";

export const metadata = pageMeta({
  title: "Travel Agency in Abu Dhabi | Flights, Holidays, Visas",
  description:
    "Aerovy Travels is a travel agency in Abu Dhabi for flight tickets, holiday packages and visa help for UAE residents. Message us on WhatsApp.",
  path: "/",
});

const services = [
  {
    Icon: Plane,
    en: "Flights",
    ar: "الطيران",
    href: "/flights",
    d: "Best fares from Abu Dhabi and Dubai to 120+ airports.",
  },
  {
    Icon: Hotel,
    en: "Hotels",
    ar: "الفنادق",
    href: "/hotels",
    d: "Hand-picked stays from boutique to five-star.",
  },
  {
    Icon: FileCheck2,
    en: "Visa Services",
    ar: "خدمات التأشيرة",
    href: "/visa",
    d: "Fast, guided visa applications for UAE residents.",
  },
  {
    Icon: ShieldPlus,
    en: "Travel Insurance",
    ar: "تأمين السفر",
    href: "/insurance",
    d: "Cover for medical, baggage and cancellations.",
  },
  {
    Icon: Car,
    en: "Airport Transfers",
    ar: "التوصيل من وإلى المطار",
    href: "/transfers",
    d: "Meet-and-greet and private transfers at both ends.",
  },
  {
    Icon: Palmtree,
    en: "Holiday Packages",
    ar: "باقات العطلات",
    href: "/holidays",
    d: "Handcrafted trips with hotels, transfers and tours.",
  },
];

const topRoutes = [...seoRoutes]
  .sort(
    (a, b) => (routeKeywords[b.code]?.primary.vol ?? 0) - (routeKeywords[a.code]?.primary.vol ?? 0),
  )
  .slice(0, 6);

export default async function HomePage() {
  const hidden = await getHiddenPaths();
  const show = (href: string) => !isHidden(href, hidden);
  const [routes, deals, banners, reviewData] = await Promise.all([
    activeRoutes(),
    activeDeals(),
    activePromotions("banner"),
    getReviews(),
  ]);
  const banner = banners[0];
  const visaDests = topVisas().slice(0, 6);
  const points = [
    { Icon: Search, en: "Best-fare check across airlines", ar: "مقارنة الأسعار بين شركات الطيران" },
    hasWhatsapp && {
      Icon: Headset,
      en: "24/7 WhatsApp support",
      ar: "دعم واتساب على مدار الساعة",
    },
    siteConfig.licence && {
      Icon: BadgeCheck,
      en: "Licensed UAE travel agency",
      ar: "وكالة سفر مرخصة في الإمارات",
    },
  ].filter(Boolean) as { Icon: typeof Search; en: string; ar: string }[];

  return (
    <>
      <JsonLd data={flightServiceLd()} />
      <RouteMapHero />
      <QuickStart hidden={hidden} />

      {routes.length > 0 && show("/flights") && (
        <section className="bg-ivory px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              eyebrow={<L en="Popular routes" ar="وجهات رائجة" />}
              title={<L en="Where our travellers fly" ar="وجهات مسافرينا" />}
              sub={
                <L
                  en="Pick a route and we prefill the search for you."
                  ar="اختر وجهتك ونعبّئ البحث لك."
                />
              }
            />
            <PopularRoutes
              routes={routes.map(({ code, city, country, image, fareFrom }) => ({
                code,
                city,
                country,
                image,
                fareFrom,
              }))}
            />
          </div>
        </section>
      )}

      {show("/flights") && (
        <Section>
          <SectionTitle
            eyebrow="Flights from Abu Dhabi"
            title="Cheap flights from Abu Dhabi to popular destinations"
          />
          <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-3">
            {topRoutes.map((r) => (
              <li key={r.code}>
                <Link
                  href={routePath(r)}
                  className="border-gold-accent text-gold-deep hover:bg-gold-soft inline-flex min-h-11 items-center rounded-full border bg-white px-4 text-sm"
                >
                  Abu Dhabi to {r.city}
                </Link>
              </li>
            ))}
            {show("/flights") && (
              <li>
                <Link
                  href="/flights"
                  className="border-burgundy-200 text-burgundy-600 hover:bg-burgundy-tint inline-flex min-h-11 items-center rounded-full border bg-white px-4 text-sm font-semibold"
                >
                  All flights from Abu Dhabi
                </Link>
              </li>
            )}
          </ul>
        </Section>
      )}

      {banner && <OfferBand banner={{ ...banner }} />}

      <Section>
        <SectionTitle
          eyebrow={<L en="What we do" ar="خدماتنا" />}
          title={<L en="Everything for your journey" ar="كل ما تحتاجه لرحلتك" />}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services
            .filter((s) => show(s.href))
            .map(({ Icon, en, ar, href, d }) => (
              <Link
                key={href}
                href={href}
                className="card-lux text-ink hover:border-gold-accent block border border-neutral-200 bg-white p-6"
              >
                <span className="bg-burgundy text-champagne flex size-14 items-center justify-center rounded-full">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="text-burgundy mt-4 text-xl font-semibold">
                  <L en={en} ar={ar} />
                </h3>
                <p className="text-ink/75 mt-1 text-sm">{d}</p>
              </Link>
            ))}
        </div>
      </Section>

      <section className="bg-neutral-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow={<L en="Why Aerovy" ar="لماذا أيروفي" />}
            title={<L en="Travel, handled with care" ar="سفر بعناية واهتمام" />}
          />
          {Object.values(siteConfig.stats).some(Boolean) && (
            <dl className="mb-10 grid grid-cols-2 gap-6 text-center lg:grid-cols-4">
              {(
                [
                  ["travellers", "Happy travellers", "مسافر سعيد"],
                  ["destinations", "Destinations", "وجهة"],
                  ["years", "Years of experience", "سنوات خبرة"],
                  ["support", "Support", "دعم"],
                ] as const
              )
                .filter(([k]) => siteConfig.stats[k])
                .map(([k, en, ar]) => (
                  <div key={k} className="rounded-2xl border border-neutral-200 bg-white p-6">
                    <dd className="font-display text-gold-deep text-4xl font-bold">
                      <Counter value={siteConfig.stats[k]} />
                    </dd>
                    <dt className="text-ink/75 mt-1 text-sm">
                      <L en={en} ar={ar} />
                    </dt>
                  </div>
                ))}
            </dl>
          )}
          <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-4">
            {points.map(({ Icon, en, ar }) => (
              <li
                key={en}
                className="flex w-full items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-5 sm:w-72"
              >
                <span className="bg-burgundy text-champagne flex size-11 shrink-0 items-center justify-center rounded-full">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-medium">
                  <L en={en} ar={ar} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section className="bg-neutral-50">
        <SectionTitle
          eyebrow={<L en="Visa help" ar="مساعدة التأشيرات" />}
          title={<L en="Visas for UAE residents" ar="تأشيرات لمقيمي الإمارات" />}
        />
        <SnapCarousel
          label="Visa guides"
          grid="md:grid-cols-3 lg:grid-cols-6"
          itemClass="w-[44%] max-w-[10rem]"
        >
          {visaDests.map((d) => (
            <div key={d.slug}>
              <Link
                href={visaPath(d)}
                className="text-burgundy hover:border-gold-accent block rounded-xl border border-neutral-200 bg-white px-4 py-4 text-center text-sm font-semibold transition-colors"
              >
                {d.country}
                <span className="text-ink/70 mt-0.5 block text-xs font-normal">
                  <L en="Visa guide" ar="دليل التأشيرة" />
                </span>
              </Link>
            </div>
          ))}
        </SnapCarousel>
        {show("/visa") && (
          <p className="mt-6 text-center">
            <Link href="/visa" className="text-gold-deep text-sm font-semibold underline">
              <L en="All visa guides for UAE residents" ar="كل خدمات التأشيرة" />
            </Link>
          </p>
        )}
      </Section>

      {deals.length > 0 && (
        <Section>
          <SectionTitle
            eyebrow={<L en="Limited-time offers" ar="عروض لفترة محدودة" />}
            title={<L en="Featured holiday deals" ar="أبرز عروض العطلات" />}
          />
          <DealsCarousel deals={deals.slice(0, 3).map((d) => ({ ...d }))} />
          {show("/holidays") && (
            <p className="mt-2 text-center">
              <Link
                href="/holidays"
                className="text-gold-deep text-sm font-semibold underline underline-offset-4"
              >
                <L en="View all holidays" ar="عرض كل العطلات" />
              </Link>
            </p>
          )}
        </Section>
      )}

      {reviewData && (
        <Section className="bg-neutral-50">
          <SectionTitle
            eyebrow={<L en="Reviews" ar="آراء العملاء" />}
            title={<L en="What our travellers say" ar="ماذا يقول مسافرونا" />}
            sub={
              reviewData.aggregate
                ? `${reviewData.aggregate.rating.toFixed(1)} / 5 on Google (${reviewData.aggregate.count} reviews)`
                : undefined
            }
          />
          <SnapCarousel label="Reviews" grid="md:grid-cols-3" itemClass="w-[86%] max-w-sm">
            {reviewData.reviews.slice(0, 3).map((r, i) => (
              <figure key={i} className="card-lux text-ink h-full bg-white p-6">
                <div className="text-gold-accent flex" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: Math.round(r.rating) }).map((_, s) => (
                    <Star key={s} className="size-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-3 text-sm leading-relaxed">{r.text}</blockquote>
                <figcaption className="text-ink/70 mt-4 text-xs font-semibold">
                  {r.author}
                </figcaption>
              </figure>
            ))}
          </SnapCarousel>
        </Section>
      )}

      <TrustStrip />

      <section className="page-band border-y px-4 py-14 text-center sm:px-6 lg:px-8">
        <h2 className="text-burgundy text-3xl font-semibold sm:text-4xl">
          <L en="Need a fare today?" ar="تحتاج سعراً اليوم؟" />
        </h2>
        <p className="text-ink/75 mx-auto mt-3 max-w-xl">
          <L
            en="Message an agent with your route and dates. We reply with the best options."
            ar="راسل أحد وكلائنا بمسارك وتواريخك وسنرد بأفضل الخيارات."
          />
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {show("/flights") && (
            <Link
              href="/flights"
              className="btn-lux btn-gold text-ink inline-flex h-12 items-center rounded-full px-8 text-xs font-semibold"
            >
              <L en="Search Flights" ar="ابحث عن رحلات" />
            </Link>
          )}
          {hasWhatsapp && (
            <TrackedWhatsApp
              message="Hi Aerovy, I need a flight fare today."
              event="cta_band_whatsapp"
              className="btn-lux border-burgundy-200 text-burgundy-600 hover:bg-burgundy-tint inline-flex h-12 items-center gap-2 rounded-full border bg-white px-8 text-xs font-semibold"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              WhatsApp
            </TrackedWhatsApp>
          )}
          {hasPhone && (
            <a
              href={`tel:${siteConfig.phone}`}
              className="btn-lux border-burgundy-200 text-burgundy-600 hover:bg-burgundy-tint inline-flex h-12 items-center gap-2 rounded-full border bg-white px-8 text-xs font-semibold"
            >
              <Phone className="size-4" aria-hidden="true" />
              <L en="Call" ar="اتصل" />
            </a>
          )}
        </div>
      </section>

      <NewsletterCta />
      <KeywordContent copy={pageCopy.home!} />
    </>
  );
}
