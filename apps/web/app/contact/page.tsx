import { Mail, MapPin, MessageCircle, Phone, Clock } from "lucide-react";
import { SocialIcons } from "@/components/social-icons";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppCta } from "@/components/whatsapp-button";
import { siteConfig, formatPhone, waDigits } from "@/lib/site-config";
import { site } from "@/lib/site";
import { getDestination } from "@/lib/travel-data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Aerovy Travels | Holidays, Flights & Visas",
  description:
    "Talk to our UAE travel team on WhatsApp, phone or email, or send an enquiry for a free holiday quote.",
  path: "/contact",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; dest?: string }>;
}) {
  const q = await searchParams;
  const dest = q.dest ? getDestination(q.dest)?.name : "";
  const mapQuery = encodeURIComponent(siteConfig.address);
  return (
    <>
      <PageHero
        title="Contact Aerovy Travels"
        sub="Tell us about your trip. We reply within working hours, usually much faster on WhatsApp."
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="space-y-6">
          <ul className="space-y-4">
            <li className="flex gap-3">
              <MapPin className="text-gold mt-1 size-5" aria-hidden="true" />
              <span>{siteConfig.address}</span>
            </li>
            {siteConfig.phones.map((p, i) => (
              <li key={p} className="flex gap-3">
                <Phone className="text-gold mt-1 size-5" aria-hidden="true" />
                <span className="flex flex-wrap gap-x-3">
                  <a href={`tel:${p}`} className="hover:underline">
                    {formatPhone(p)}
                  </a>
                  {i === 0 && (
                    <a
                      href={`https://wa.me/${waDigits(p)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-burgundy font-semibold hover:underline"
                    >
                      WhatsApp
                    </a>
                  )}
                </span>
              </li>
            ))}
            <li className="flex gap-3">
              <Mail className="text-gold mt-1 size-5" aria-hidden="true" />
              <a href={`mailto:${siteConfig.email}`} className="hover:underline">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="text-gold mt-1 size-5" aria-hidden="true" />
              <span>{site.hours}</span>
            </li>
          </ul>
          <WhatsAppCta name="a holiday enquiry" path="/contact" label="Chat on WhatsApp" />
          <SocialIcons className="text-burgundy" />
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#e9dfcf]">
            <iframe
              title="Office location map"
              loading="lazy"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              className="absolute inset-0 size-full border-0"
            />
          </div>
          {siteConfig.mapUrl && (
            <a
              href={siteConfig.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="text-burgundy flex items-center gap-2 text-sm underline"
            >
              <MessageCircle className="size-4" aria-hidden="true" /> Open in Google Maps
            </a>
          )}
        </div>
        <div id="enquiry" className="card-lux scroll-mt-28 bg-white p-6">
          <h2 className="text-burgundy text-2xl font-semibold">
            {q.type === "quote" ? "Get a free quote" : "Send us a message"}
          </h2>
          <hr className="divider-champagne my-4" />
          <EnquiryForm
            source={q.type === "quote" ? "contact-quote" : "contact"}
            destination={dest}
            message
            cta="Send enquiry"
          />
        </div>
      </div>
    </>
  );
}
