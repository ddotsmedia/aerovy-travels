import { ListingPage } from "@/components/listing-page";
import { pageMeta } from "@/lib/seo";
import { getPage } from "@/lib/server/pages";
export const metadata = pageMeta({
  title: "Group Departures from the UAE | Aerovy Travels",
  description:
    "Fixed group departure dates from the UAE with seats shown as they become available.",
  path: "/group-departures",
});

export default async function Page() {
  const page = await getPage("departures");
  return <ListingPage page={page} source="departures" category={"departure"} departures />;
}
