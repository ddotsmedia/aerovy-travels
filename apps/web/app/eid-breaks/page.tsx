import { ListingPage } from "@/components/listing-page";
import { HolidayCalendar } from "@/components/holiday-calendar";
import { KeywordContent } from "@/components/seo/keyword-content";
import { pageCopy } from "@/content/seo/page-copy";
import { pageMeta } from "@/lib/seo";
import { getPage } from "@/lib/server/pages";
import { publicHolidays } from "@/lib/server/store";

export const metadata = pageMeta({
  title: "Eid Holiday Packages from Abu Dhabi & Dubai | Aerovy",
  description:
    "Eid holiday travel packages from the UAE. Send your Eid dates early and we suggest short and long break options.",
  path: "/eid-breaks",
});

export default async function Page() {
  const [page, holidays] = await Promise.all([getPage("eid-breaks"), publicHolidays()]);
  return (
    <>
      <ListingPage
        page={page}
        source="eid-breaks"
        category="eid"
        extra={<HolidayCalendar holidays={holidays} />}
      />
      <KeywordContent copy={pageCopy.eidBreaks!} />
    </>
  );
}
