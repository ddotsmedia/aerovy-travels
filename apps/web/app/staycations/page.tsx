import { ListingPage } from "@/components/listing-page";
import { KeywordContent } from "@/components/seo/keyword-content";
import { pageCopy } from "@/content/seo/page-copy";
import { pageMeta } from "@/lib/seo";
import { getPage } from "@/lib/server/pages";

export const metadata = pageMeta({
  title: "Staycation in Abu Dhabi & UAE for Residents | Aerovy",
  description:
    "Abu Dhabi and UAE staycation options for residents. Tell us your dates and we send hotel choices.",
  path: "/staycations",
});

export default async function Page() {
  const page = await getPage("staycations");
  return (
    <>
      <ListingPage page={page} source="staycations" category="staycation" />
      <KeywordContent copy={pageCopy.staycations!} />
    </>
  );
}
