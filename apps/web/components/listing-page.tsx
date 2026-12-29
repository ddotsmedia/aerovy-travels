import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppCta } from "@/components/whatsapp-button";
import { Price } from "@/components/price";
import { L } from "@/lib/use-lang";
import { fmtDay, type SitePage } from "@/lib/pages";
import { instalmentOption, publicListings, type Listing } from "@/lib/server/store";

/** Shared page: hero from the admin-editable page, optional listing cards, enquiry form. */
export async function ListingPage({
  page,
  source,
  category,
  departures = false,
  extra,
}: {
  page: SitePage;
  source: string;
  category?: Listing["category"];
  departures?: boolean; // hide past start dates, show seats left
  extra?: React.ReactNode;
}) {
  const today = new Date().toISOString().slice(0, 10);
  const all = category ? await publicListings(category) : [];
  const list = departures ? all.filter((l) => l.startDate >= today) : all;
  const inst = await instalmentOption();

  return (
    <>
      <PageHero
        title={<L en={page.title_en} ar={page.title_ar || page.title_en} />}
        sub={<L en={page.intro_en} ar={page.intro_ar || page.intro_en} />}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: page.title_en, path: page.path },
        ]}
      />
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        {page.body && (
          <div className="text-ink/80 mb-10 max-w-[70ch] space-y-4 whitespace-pre-line">
            {page.body}
          </div>
        )}
        {extra}
        {inst?.enabled && (
          <p className="text-ink/80 mb-6 text-sm font-semibold">
            <L en={inst.text_en} ar={inst.text_ar || inst.text_en} />
          </p>
        )}
        {category &&
          (list.length === 0 ? (
            <p className="text-ink/75 mb-10">
              <L
                en="Tell us your dates and we will send options."
                ar="أخبرنا بتواريخك وسنرسل لك الخيارات."
              />
            </p>
          ) : (
            <div className="mb-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((l) => (
                <ListingCard key={l.id} l={l} page={page} departures={departures} />
              ))}
            </div>
          ))}
        <div className="max-w-2xl">
          <h2 className="text-burgundy mb-4 text-2xl font-semibold">
            <L en="Send us your details" ar="أرسل لنا بياناتك" />
          </h2>
          <EnquiryForm source={source} destination={page.title_en} message />
        </div>
      </section>
    </>
  );
}

function ListingCard({ l, page, departures }: { l: Listing; page: SitePage; departures: boolean }) {
  return (
    <article className="card-lux text-ink flex flex-col overflow-hidden bg-white">
      {l.image && (
        <div className="relative aspect-[4/3]">
          <Image
            src={l.image}
            alt={l.title}
            fill
            unoptimized
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-burgundy text-lg font-semibold">{l.title}</h3>
        {l.summary && <p className="text-ink/75 mt-2 text-sm">{l.summary}</p>}
        <ul className="text-ink/75 mt-3 space-y-1 text-sm">
          {l.nights > 0 && (
            <li>
              {l.nights} <L en="nights" ar="ليلة" />
            </li>
          )}
          {l.startDate && (
            <li>
              <L en="Starts" ar="تبدأ" /> {fmtDay(l.startDate)}
            </li>
          )}
          {departures && l.seatsLeft > 0 && (
            <li>
              {l.seatsLeft} <L en="seats left" ar="مقاعد متاحة" />
            </li>
          )}
        </ul>
        {l.inclusions.length > 0 && (
          <ul className="text-ink/80 mt-3 list-disc space-y-1 ps-5 text-sm">
            {l.inclusions.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        )}
        <p className="text-burgundy mt-auto pt-4 text-xl font-bold">
          {l.priceFrom > 0 ? (
            <>
              <L en="From " ar="من " />
              <Price aed={l.priceFrom} />
            </>
          ) : (
            <L en="Price on request" ar="السعر عند الطلب" />
          )}
        </p>
        <div className="mt-4">
          <WhatsAppCta
            name={l.title}
            path={page.path}
            dates={l.startDate || undefined}
            label="Enquire on WhatsApp"
          />
        </div>
      </div>
    </article>
  );
}
