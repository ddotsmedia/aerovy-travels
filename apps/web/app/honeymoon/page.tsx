import { ListingPage } from "@/components/listing-page";
import { KeywordContent } from "@/components/seo/keyword-content";
import { pageCopy } from "@/content/seo/page-copy";
import { pageMeta } from "@/lib/seo";
import { getPage } from "@/lib/server/pages";

export const metadata = pageMeta({
  title: "Honeymoon Packages from UAE: Maldives, Bali | Aerovy",
  description:
    "Maldives, Bali and other honeymoon packages for UAE residents. Tell us your dates and budget and we send options.",
  path: "/honeymoon",
});

export default async function Page() {
  const page = await getPage("honeymoon");
  return (
    <>
      <ListingPage page={page} source="honeymoon" category="honeymoon" />
      <KeywordContent copy={pageCopy.honeymoon!} />
    </>
  );
}
