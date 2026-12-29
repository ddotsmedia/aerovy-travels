import { ListingPage } from "@/components/listing-page";
import { HolidayCalendar } from "@/components/holiday-calendar";
import { pageMeta } from "@/lib/seo";
import { getPage } from "@/lib/server/pages";
import { publicHolidays } from "@/lib/server/store";

export const metadata = pageMeta({
  title: "Eid Breaks from Abu Dhabi & Dubai | Aerovy Travels",
  description:
    "Eid holiday getaways for UAE residents, with the holiday calendar. Dates are confirmed with you on WhatsApp.",
  path: "/eid-breaks",
});

export default async function Page() {
  const [page, holidays] = await Promise.all([getPage("eid-breaks"), publicHolidays()]);
  return (
    <ListingPage
      page={page}
      source="eid-breaks"
      category="eid"
      extra={<HolidayCalendar holidays={holidays} />}
    />
  );
}
