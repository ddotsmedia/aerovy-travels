import { VisaHub } from "@/components/seo/visa-hub";
import { pageMeta } from "@/lib/seo";

const path = "/visa/visa-free-countries-for-uae-residents";
const description =
  "Visa free countries for UAE residents, checked against official government sources, with the conditions for each. Message us to confirm your nationality.";

export const metadata = pageMeta({
  title: "Visa Free Countries for UAE Residents (2026) | Aerovy",
  description,
  path,
  image: "/opengraph-image",
});

export default function Page() {
  return (
    <VisaHub
      type="visa-free"
      path={path}
      h1="Visa Free Countries for UAE Residents"
      description={description}
      intro="Which countries are visa free for UAE residents depends on your passport and residence permit."
    />
  );
}
