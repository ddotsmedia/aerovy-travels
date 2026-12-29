import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { siteConfig, formatPhone } from "@/lib/site-config";
import { FooterAccordion } from "@/components/footer-accordion";
import { SocialIcons } from "@/components/social-icons";
import { waLink } from "@/lib/whatsapp";
import { L } from "@/lib/use-lang";
import { routes as seoRoutes, routePath } from "@/content/flights/routes";
import { routeKeywords } from "@/content/seo/keywords";
import { topVisas, visaPath } from "@/lib/visa-content";
import { getPages } from "@/lib/server/pages";
import { hiddenPaths, isHidden } from "@/lib/pages";

const popularFlights = [...seoRoutes]
  .sort(
    (a, b) => (routeKeywords[b.code]?.primary.vol ?? 0) - (routeKeywords[a.code]?.primary.vol ?? 0),
  )
  .slice(0, 6)
  .map((r) => ({ href: routePath(r), en: `Abu Dhabi to ${r.city}`, ar: `أبوظبي إلى ${r.city}` }));
const visaGuides = topVisas()
  .slice(0, 6)
  .map((v) => ({ href: visaPath(v), en: `${v.country} visa`, ar: `تأشيرة ${v.country}` }));

const quick = [
  { href: "/", en: "Home", ar: "الرئيسية" },
  { href: "/flights", en: "Flights", ar: "الطيران" },
  { href: "/hotels", en: "Hotels", ar: "الفنادق" },
  { href: "/visa", en: "Visa", ar: "التأشيرات" },
  { href: "/holidays", en: "Holidays", ar: "العطلات" },
  { href: "/deals", en: "Deals", ar: "العروض" },
  { href: "/about", en: "About", ar: "من نحن" },
  { href: "/contact", en: "Contact", ar: "اتصل بنا" },
];
const services = [
  { href: "/holidays", en: "Holiday Packages", ar: "باقات العطلات" },
  { href: "/flights", en: "Flights", ar: "الطيران" },
  { href: "/hotels", en: "Hotels", ar: "الفنادق" },
  { href: "/visa", en: "Visa Services", ar: "خدمات التأشيرة" },
  { href: "/insurance", en: "Travel Insurance", ar: "تأمين السفر" },
  { href: "/corporate", en: "Corporate & Group", ar: "الشركات والمجموعات" },
];
const legal = [
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
  { href: "/cookies", label: "Cookies" },
  { href: "/cancellation", label: "Cancellation" },
];

export async function SiteFooter() {
  const pages = await getPages();
  const hidden = hiddenPaths(pages);
  const show = <T extends { href: string }>(xs: T[]) => xs.filter((x) => !isHidden(x.href, hidden));
  const menu = pages
    .filter((p) => p.visible && p.inMenu)
    .map((p) => ({ href: p.path, en: p.title_en, ar: p.title_ar || p.title_en }));
  const year = new Date().getFullYear();
  const mapHref =
    siteConfig.mapUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address)}`;

  return (
    <footer className="bg-burgundy-dark text-white/85">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr_1.3fr]">
          <div>
            <Image
              src="/brand/aerovy-logo-white.svg"
              alt="Aerovy Travels"
              width={113}
              height={80}
              className="h-20 w-auto"
            />
            <p className="mt-4 max-w-sm text-sm text-white/70">
              <L
                en="Handcrafted holidays, flights, hotels and visas for UAE residents. One trusted team, from first idea to safe return."
                ar="عطلات وتذاكر طيران وفنادق وتأشيرات مصممة بعناية لمقيمي الإمارات."
              />
            </p>
          </div>

          <FooterCol title={<L en="Quick links" ar="روابط سريعة" />} items={show(quick)} />
          <FooterCol title={<L en="Services" ar="الخدمات" />} items={show(services)} />
          {menu.length > 0 && <FooterCol title={<L en="More" ar="المزيد" />} items={menu} />}
          <FooterCol
            title={<L en="Popular flights" ar="رحلات شائعة" />}
            items={show(popularFlights)}
          />
          <FooterCol title={<L en="Visa guides" ar="أدلة التأشيرات" />} items={show(visaGuides)} />

          <div>
            <h3 className="font-display text-champagne text-base font-semibold">
              <L en="Contact" ar="تواصل معنا" />
            </h3>
            <hr className="divider-champagne my-3" />
            <ul className="space-y-1 text-sm">
              <li>
                <a
                  href={waLink("Hi Aerovy, I'd like some help planning a trip.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-champagne flex min-h-11 items-center gap-2"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />{" "}
                  <bdi dir="ltr">{formatPhone(siteConfig.whatsapp)}</bdi>
                </a>
              </li>
              {siteConfig.phones.slice(1).map((p) => (
                <li key={p}>
                  <a
                    href={`tel:${p}`}
                    className="hover:text-champagne flex min-h-11 items-center gap-2"
                  >
                    <Phone className="size-4" aria-hidden="true" />{" "}
                    <bdi dir="ltr">{formatPhone(p)}</bdi>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-champagne flex min-h-11 items-center gap-2"
                >
                  <Mail className="size-4" aria-hidden="true" /> {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={mapHref}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-champagne flex min-h-11 items-start gap-2 py-2"
                >
                  <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{" "}
                  {siteConfig.address}
                </a>
              </li>
            </ul>
            <SocialIcons className="text-champagne mt-5 [&_a:hover]:text-white" />
          </div>
        </div>

        <hr className="divider-champagne mt-10 opacity-60" />
        <div className="mt-6 flex flex-col gap-3 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}.{" "}
            {siteConfig.licence && (
              <>
                <L en="Trade licence" ar="الرخصة التجارية" /> {siteConfig.licence}.
              </>
            )}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {legal.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="hover:text-champagne inline-flex min-h-11 min-w-11 items-center justify-center px-1"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  items,
}: {
  title: React.ReactNode;
  items: { href: string; en: string; ar: string }[];
}) {
  return (
    <FooterAccordion title={title}>
      <ul className="space-y-1 text-sm">
        {items.map((l) => (
          <li key={l.href + l.en}>
            <Link
              href={l.href}
              className="hover:text-champagne inline-flex min-h-11 min-w-11 items-center justify-center px-1"
            >
              <L en={l.en} ar={l.ar} />
            </Link>
          </li>
        ))}
      </ul>
    </FooterAccordion>
  );
}
