import { VisaHub, visaHubRows } from "@/components/seo/visa-hub";
import { pageMeta } from "@/lib/seo";

const path = "/visa/visa-on-arrival-for-uae-residents";
const description =
  "Visa on arrival countries for UAE residents, checked against official government sources, with the conditions for each. Message us to confirm your case.";

export const metadata = pageMeta({
  title: "Visa on Arrival Countries for UAE Residents | Aerovy",
  description,
  path,
  image: "/opengraph-image",
  noindex: visaHubRows("on-arrival").length < 2,
});

export default function Page() {
  return (
    <VisaHub
      type="on-arrival"
      path={path}
      h1="Visa on Arrival for UAE Residents"
      description={description}
      intro="Visa on arrival for UAE residents is offered by only some countries, and usually with conditions."
    />
  );
}
