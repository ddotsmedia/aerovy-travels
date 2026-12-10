// All generated public URLs with their title/description (for the admin SEO table and the audit).
import { routes, routePath } from "@/content/flights/routes";
import { visaList } from "@/content/visa";
import { routeDescription, routeTitle } from "@/lib/route-content";
import { isVerified, visaDescription, visaMetaTitle, visaPath } from "@/lib/visa-content";

export type SeoRow = { path: string; title: string; description: string; noindex: boolean };

export function generatedSeoRows(): SeoRow[] {
  return [
    ...routes.map((r) => ({
      path: routePath(r),
      title: routeTitle(r),
      description: routeDescription(r),
      noindex: false,
    })),
    ...visaList.map((v) => ({
      path: visaPath(v),
      title: visaMetaTitle(v),
      description: visaDescription(v),
      noindex: !isVerified(v),
    })),
  ];
}
