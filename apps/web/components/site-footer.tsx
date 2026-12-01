import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Instagram,
  Facebook,
  Youtube,
  Music2,
} from "lucide-react";
import { siteConfig, hasPhone, hasWhatsapp } from "@/lib/site-config";
import { waLink } from "@/lib/whatsapp";
import { L } from "@/lib/use-lang";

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

export function SiteFooter() {
  const year = new Date().getFullYear();
  const s = siteConfig.social;
  const socials = [
    { href: s.instagram, label: "Instagram", Icon: Instagram },
    { href: s.facebook, label: "Facebook", Icon: Facebook },
    { href: s.tiktok, label: "TikTok", Icon: Music2 },
    { href: s.youtube, label: "YouTube", Icon: Youtube },
  ].filter((x) => x.href);
  const mapHref =
    siteConfig.mapUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address)}`;

  return (
    <footer className="bg-burgundy-dark text-white/85">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <Image
              src="/brand/logo.png"
              alt={siteConfig.name}
              width={160}
              height={128}
              className="h-12 w-auto brightness-0 invert"
            />
            <p className="mt-4 max-w-sm text-sm text-white/70">
              <L
                en="Handcrafted holidays, flights, hotels and visas for UAE residents. One trusted team, from first idea to safe return."
                ar="عطلات وتذاكر طيران وفنادق وتأشيرات مصممة بعناية لمقيمي الإمارات."
              />
            </p>
            {socials.length > 0 && (
              <div className="mt-5 flex gap-3">
                {socials.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:border-champagne hover:text-champagne flex size-11 items-center justify-center rounded-full border border-white/25"
                  >
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <FooterCol title={<L en="Quick links" ar="روابط سريعة" />} items={quick} />
          <FooterCol title={<L en="Services" ar="الخدمات" />} items={services} />

          <div>
            <h3 className="font-display text-champagne text-base font-semibold">
              <L en="Contact" ar="تواصل معنا" />
            </h3>
            <hr className="divider-champagne my-3" />
            <ul className="space-y-3 text-sm">
              {hasPhone && (
                <li>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="hover:text-champagne flex items-center gap-2"
                  >
                    <Phone className="size-4" aria-hidden="true" /> {siteConfig.phone}
                  </a>
                </li>
              )}
              {hasWhatsapp && (
                <li>
                  <a
                    href={waLink("Hi Aerovy, I'd like some help planning a holiday.")}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-champagne flex items-center gap-2"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
                  </a>
                </li>
              )}
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-champagne flex items-center gap-2"
                >
                  <Mail className="size-4" aria-hidden="true" /> {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={mapHref}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-champagne flex items-start gap-2"
                >
                  <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{" "}
                  {siteConfig.address}
                </a>
              </li>
            </ul>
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
              <Link key={l.href} href={l.href} className="hover:text-champagne py-2">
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
    <div>
      <h3 className="font-display text-champagne text-base font-semibold">{title}</h3>
      <hr className="divider-champagne my-3" />
      <ul className="space-y-1 text-sm">
        {items.map((l) => (
          <li key={l.href + l.en}>
            <Link href={l.href} className="hover:text-champagne inline-block py-1.5">
              <L en={l.en} ar={l.ar} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
