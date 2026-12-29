import { ListingPage } from "@/components/listing-page";
import { pageMeta } from "@/lib/seo";
import { getPage } from "@/lib/server/pages";
export const metadata = pageMeta({
  title: "UAE Staycations for Residents | Aerovy Travels",
  description:
    "Short UAE staycations for residents who want a break close to home. Tell us your dates and we send hotel options.",
  path: "/staycations",
});

export default async function Page() {
  const page = await getPage("staycations");
  return <ListingPage page={page} source="staycations" category={"staycation"} />;
}
