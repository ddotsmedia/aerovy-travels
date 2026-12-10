import { generatedSeoRows } from "@/lib/seo-index";
import { activeDeals, activeRoutes, publishedPackages } from "@/lib/server/store";

export const dynamic = "force-dynamic";

const Len = ({ n, max }: { n: number; max: number }) => (
  <span className={n === 0 || n > max ? "font-semibold text-red-700" : "text-green-700"}>
    {n}/{max}
  </span>
);

export default async function AdminSeo() {
  const [pkgs, deals, routes] = await Promise.all([
    publishedPackages(),
    activeDeals(),
    activeRoutes(),
  ]);
  const overrides = [
    ...pkgs.map((p) => ({ path: `/packages/${p.slug}`, t: p.seoTitle, d: p.seoDescription })),
    ...deals.map((p) => ({ path: `/deals/${p.id}`, t: p.seoTitle, d: p.seoDescription })),
    ...routes.map((p) => ({
      path: `/flights (route ${p.code})`,
      t: p.seoTitle,
      d: p.seoDescription,
    })),
  ].filter((o) => o.t || o.d);
  const rows = generatedSeoRows();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">SEO overview</h1>
      <p className="text-sm text-neutral-600">
        Generated pages (read only). Package, deal and route titles can be overridden in their own
        admin pages.
      </p>
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-start text-sm">
          <thead className="bg-neutral-100">
            <tr>
              <th className="p-2 text-start">URL</th>
              <th className="p-2 text-start">Title</th>
              <th className="p-2 text-start">Title length</th>
              <th className="p-2 text-start">Description length</th>
              <th className="p-2 text-start">Index</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((r) => (
              <tr key={r.path}>
                <td className="p-2">{r.path}</td>
                <td className="p-2">{r.title}</td>
                <td className="p-2">
                  <Len n={r.title.length} max={60} />
                </td>
                <td className="p-2">
                  <Len n={r.description.length} max={155} />
                </td>
                <td className="p-2">{r.noindex ? "noindex" : "index"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2 className="text-lg font-semibold">Overrides in use ({overrides.length})</h2>
      <ul className="list-disc ps-6 text-sm">
        {overrides.map((o) => (
          <li key={o.path}>
            {o.path}:{" "}
            {o.t ? (
              <>
                title <Len n={o.t.length} max={60} />{" "}
              </>
            ) : null}
            {o.d ? (
              <>
                description <Len n={o.d.length} max={155} />
              </>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
