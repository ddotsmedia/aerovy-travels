import { ListingPage } from "@/components/listing-page";
import { KeywordContent } from "@/components/seo/keyword-content";
import { pageCopy } from "@/content/seo/page-copy";
import { pageMeta } from "@/lib/seo";
import { getPage } from "@/lib/server/pages";

export const metadata = pageMeta({
  title: "UAE Visit Visa Help in Abu Dhabi | Aerovy Travels",
  description:
    "Help with UAE visit visa applications and extension questions. Send your details and our Abu Dhabi team will reply.",
  path: "/visit-visa-uae",
});

export default async function Page() {
  const page = await getPage("visit-visa-uae");
  return (
    <>
      <ListingPage page={page} source="visit-visa-uae" />
      <KeywordContent copy={pageCopy.visitVisa!} />
    </>
  );
}
