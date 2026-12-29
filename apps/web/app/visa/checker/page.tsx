import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { VisaChecker } from "@/components/visa-checker";
import { L } from "@/lib/use-lang";
import { pageMeta } from "@/lib/seo";
import { getPage } from "@/lib/server/pages";

export const metadata = pageMeta({
  title: "Visa Checker for UAE Residents | Aerovy Travels",
  description:
    "Check the visa requirement for your destination. Verified rules are shown, and we confirm your passport on WhatsApp.",
  path: "/visa/checker",
});

export default async function VisaCheckerPage() {
  const page = await getPage("visa-checker");
  return (
    <>
      <PageHero
        title={<L en={page.title_en} ar={page.title_ar || page.title_en} />}
        sub={<L en={page.intro_en} ar={page.intro_ar || page.intro_en} />}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Visa", path: "/visa" },
          { name: "Visa checker", path: "/visa/checker" },
        ]}
      />
      <div className="py-10">
        <VisaChecker />
      </div>
    </>
  );
}
