import { ShieldCheck, Headset, BadgeCheck, CreditCard } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { L } from "@/lib/use-lang";

export const paymentsEnabled = () =>
  Boolean(process.env.TELR_STORE_ID && process.env.TELR_AUTH_KEY);

// Only shows claims that are true: licence line needs a licence, payments need a live provider.
export function TrustStrip({ className = "" }: { className?: string }) {
  const items = [
    siteConfig.licence && {
      Icon: BadgeCheck,
      en: "Licensed UAE travel agency",
      ar: "وكالة سفر مرخصة في الإمارات",
    },
    paymentsEnabled() && {
      Icon: CreditCard,
      en: "Secure online payment (Telr)",
      ar: "دفع آمن عبر Telr",
    },
    siteConfig.stats.support && {
      Icon: Headset,
      en: `${siteConfig.stats.support} customer support`,
      ar: `دعم العملاء ${siteConfig.stats.support}`,
    },
    siteConfig.stats.travellers && {
      Icon: ShieldCheck,
      en: "Trusted by UAE travellers",
      ar: "موثوق من مسافري الإمارات",
    },
  ].filter(Boolean) as { Icon: typeof ShieldCheck; en: string; ar: string }[];
  return (
    <ul
      className={`text-ink flex flex-wrap items-center justify-center gap-x-8 gap-y-3 bg-[#faf7f2] px-4 py-5 text-sm ${className}`}
    >
      {items.map(({ Icon, en, ar }) => (
        <li key={en} className="flex items-center gap-2">
          <Icon className="text-burgundy-light size-5" aria-hidden="true" />
          <L en={en} ar={ar} />
        </li>
      ))}
    </ul>
  );
}
