import { ListingPage } from "@/components/listing-page";
import { pageMeta } from "@/lib/seo";
import { getPage } from "@/lib/server/pages";
export const metadata = pageMeta({
  title: "Honeymoon Packages from the UAE | Aerovy Travels",
  description:
    "Honeymoon escapes for UAE residents with private transfers and handpicked stays. Tell us your dates and we send options.",
  path: "/honeymoon",
});

export default async function Page() {
  const page = await getPage("honeymoon");
  return <ListingPage page={page} source="honeymoon" category={"honeymoon"} />;
}
