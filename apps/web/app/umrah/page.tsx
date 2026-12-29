import { ListingPage } from "@/components/listing-page";
import { pageMeta } from "@/lib/seo";
import { getPage } from "@/lib/server/pages";
export const metadata = pageMeta({
  title: "Umrah Packages from the UAE | Aerovy Travels",
  description:
    "Umrah travel planning with flights, hotels and transfers for UAE residents. Tell us your dates for options.",
  path: "/umrah",
});

export default async function Page() {
  const page = await getPage("umrah");
  return <ListingPage page={page} source="umrah" category={"umrah"} />;
}
