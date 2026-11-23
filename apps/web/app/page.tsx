import Link from "next/link";
import { Plane, Hotel, FileCheck2, ShieldPlus, Building2, Palmtree, Star } from "lucide-react";
import { HeroSlider, type Slide } from "@/components/home/hero-slider";
import { QuickEnquiryBar } from "@/components/home/quick-enquiry-bar";
import { OfferBand } from "@/components/home/offer-band";
import { Counter } from "@/components/home/counter";
import { DealsCarousel } from "@/components/deals/deals-carousel";
import { DestinationCard } from "@/components/destination-card";
import { NewsletterCta } from "@/components/home/newsletter-cta";
import { TrustStrip } from "@/components/trust-strip";
import { Section, SectionTitle } from "@/components/section";
import { L } from "@/lib/use-lang";
import { destinations, getDestination } from "@/lib/travel-data";
import { siteConfig } from "@/lib/site-config";
import { activeDeals, activePromotions, publishedPackages } from "@/lib/server/store";
import { getReviews } from "@/lib/server/reviews";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Luxury Holiday Packages from Abu Dhabi & Dubai | Aerovy",
  description:
    "Handcrafted holiday packages, flights, hotels and visas for UAE residents. Georgia, Turkey, Maldives, Thailand and more. Get a free quote on WhatsApp.",
  path: "/",
});

const services = [
  {
    Icon: Palmtree,
    en: "Holiday Packages",
    ar: "باقات العطلات",
    href: "/holidays",
    d: "Handcrafted trips with hotels, transfers and tours.",
  },
  {
    Icon: Plane,
    en: "Flights",
    ar: "الطيران",
    href: "/flights",
    d: "Competitive fares from Abu Dhabi and Dubai.",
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
    en: "Visa",
    ar: "التأشيرات",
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
    Icon: Building2,
    en: "Corporate & Group",
    ar: "الشركات والمجموعات",
    href: "/corporate",
    d: "Tailored itineraries for teams and families.",
  },
];

export default async function HomePage() {
  const [pkgs, deals, banners, reviewData] = await Promise.all([
    publishedPackages(),
    activeDeals(),
    activePromotions("banner"),
    getReviews(),
  ]);
  const from = (slug: string) => pkgs.find((p) => p.destination === slug)?.priceFrom;
  const heroSlugs = ["maldives", "georgia", "switzerland"];
  const slides: Slide[] = heroSlugs.map((slug) => {
    const d = getDestination(slug)!;
    const price = from(slug);
    return {
      slug,
      image: d.image,
      title: `Discover ${d.name}`,
      titleAr: `اكتشف ${d.name}`,
      offer: price ? `Holiday packages from AED ${price.toLocaleString("en")} per person` : d.blurb,
      offerAr: price ? `باقات تبدأ من ${price.toLocaleString("en")} درهم للشخص` : d.blurb,
      href: `/holidays/${d.region}/${d.slug}`,
    };
  });
  const popular = destinations.slice(0, 8);
  const banner = banners[0];

  return (
    <>
      <HeroSlider slides={slides} />
      <QuickEnquiryBar />

      {deals.length > 0 && (
        <Section>
          <div className="relative">
            <SectionTitle
              eyebrow={<L en="Limited-time offers" ar="عروض لفترة محدودة" />}
              title={<L en="Featured Travel Deals" ar="أبرز عروض السفر" />}
            />
            <DealsCarousel deals={deals.map((d) => ({ ...d }))} />
            <div className="mt-2 text-center">
              <Link
                href="/deals"
                className="btn-lux text-burgundy text-xs font-semibold underline underline-offset-4"
              >
                <L en="See all deals" ar="عرض كل العروض" />
              </Link>
            </div>
          </div>
        </Section>
      )}

      {banner && <OfferBand banner={{ ...banner }} />}

      <Section className="bg-ivory">
        <SectionTitle
          eyebrow={<L en="Where to next" ar="وجهتك القادمة" />}
          title={<L en="Popular Destinations" ar="الوجهات الأكثر طلباً" />}
        />
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {popular.map((d) => (
            <DestinationCard key={d.slug} d={d} from={from(d.slug)} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionTitle
          eyebrow={<L en="What we do" ar="خدماتنا" />}
          title={<L en="Everything for your journey" ar="كل ما تحتاجه لرحلتك" />}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ Icon, en, ar, href, d }) => (
            <Link key={href} href={href} className="card-lux text-ink block bg-white p-6">
              <span className="bg-champagne/25 text-burgundy flex size-14 items-center justify-center rounded-full">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-xl font-semibold">
                <L en={en} ar={ar} />
              </h3>
              <p className="text-ink/70 mt-1 text-sm">{d}</p>
            </Link>
          ))}
        </div>
      </Section>

      <section className="bg-burgundy-dark px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            light
            eyebrow={<L en="Why Aerovy" ar="لماذا أيروفي" />}
            title={<L en="Travel, handled with care" ar="سفر بعناية واهتمام" />}
            sub={
              <L
                en="We are a UAE-based team that plans every trip personally, from the first message to your safe return. No call-centre scripts, just people who know the destinations."
                ar="فريق مقره الإمارات يخطط كل رحلة بشكل شخصي من أول رسالة حتى عودتك بسلام."
              />
            }
          />
          {Object.values(siteConfig.stats).some(Boolean) && (
            <dl className="grid grid-cols-2 gap-6 text-center lg:grid-cols-4">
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
                  <div key={k} className="rounded-2xl border border-white/15 p-6">
                    <dd className="font-display text-champagne text-4xl font-bold">
                      <Counter value={siteConfig.stats[k]} />
                    </dd>
                    <dt className="mt-1 text-sm text-white/80">
                      <L en={en} ar={ar} />
                    </dt>
                  </div>
                ))}
            </dl>
          )}
        </div>
      </section>

      {reviewData && (
        <Section className="bg-ivory">
          <SectionTitle
            eyebrow={<L en="Reviews" ar="آراء العملاء" />}
            title={<L en="What our travellers say" ar="ماذا يقول مسافرونا" />}
            sub={
              reviewData.aggregate
                ? `${reviewData.aggregate.rating.toFixed(1)} / 5 on Google (${reviewData.aggregate.count} reviews)`
                : undefined
            }
          />
          <div className="grid gap-5 md:grid-cols-3">
            {reviewData.reviews.slice(0, 3).map((r, i) => (
              <figure key={i} className="card-lux text-ink bg-white p-6">
                <div className="text-champagne flex" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: Math.round(r.rating) }).map((_, s) => (
                    <Star key={s} className="size-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-3 text-sm leading-relaxed">{r.text}</blockquote>
                <figcaption className="text-ink/60 mt-4 text-xs font-semibold">
                  {r.author}
                </figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}

      <TrustStrip />
      <NewsletterCta />
    </>
  );
}
