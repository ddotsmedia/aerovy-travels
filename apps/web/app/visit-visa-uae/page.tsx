import { ListingPage } from "@/components/listing-page";
import { pageMeta } from "@/lib/seo";
import { getPage } from "@/lib/server/pages";
export const metadata = pageMeta({
  title: "UAE Visit Visa Help | Aerovy Travels",
  description:
    "Help with a UAE visit visa for residents and visitors. Send your passport details and travel dates on WhatsApp or by form.",
  path: "/visit-visa-uae",
});

export default async function Page() {
  const page = await getPage("visit-visa-uae");
  return <ListingPage page={page} source="visit-visa-uae" />;
}
