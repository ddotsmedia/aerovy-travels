import { NextResponse } from "next/server";
import { z } from "zod";
import { getAll, mutate, newId, type CollectionName } from "@/lib/server/store";
import { mergePages, isKnownPageId } from "@/lib/pages";

// Session is enforced by middleware.ts for every /api/admin/* path.
const str = z.string().max(2000);
const strs = z.array(str).max(60);
const date = z.string().max(40);
const day = z.string().regex(/^(\d{4}-\d{2}-\d{2})?$/, "Use YYYY-MM-DD");
// Optional SEO / share fields (deals, packages, routes).
const seo = {
  seoTitle: z.string().max(120).optional(),
  seoDescription: z.string().max(400).optional(),
  ogImage: str.optional(),
};

const schemas = {
  routes: z.object({
    id: z.string().optional(),
    code: z
      .string()
      .trim()
      .toUpperCase()
      .regex(/^[A-Z]{3}$/),
    city: str.min(2),
    country: str,
    image: str,
    fareFrom: z.coerce.number().min(0).optional(),
    order: z.coerce.number().int(),
    active: z.boolean(),
    sample: z.boolean().optional(),
    ...seo,
  }),
  packages: z.object({
    id: z.string().optional(),
    title: str.min(2),
    slug: z.string().regex(/^[a-z0-9-]+$/),
    region: str,
    destination: str,
    nights: z.coerce.number().int().min(1).max(60),
    priceFrom: z.coerce.number().min(0),
    images: strs,
    highlights: strs,
    itinerary: z.array(z.object({ day: z.number(), title: str, desc: str })).max(60),
    inclusions: strs,
    exclusions: strs,
    hotels: z.array(z.object({ tier: str, name: str })).max(12),
    terms: z.string().max(8000),
    featured: z.boolean(),
    status: z.enum(["published", "draft"]),
    sample: z.boolean().optional(),
    ...seo,
  }),
  deals: z.object({
    id: z.string().optional(),
    type: z.enum(["package", "flight", "visa"]),
    title: str.min(2),
    image: str,
    priceWas: z.coerce.number().min(0),
    priceNow: z.coerce.number().min(0),
    validUntil: date,
    packageSlug: z.string().max(120).optional(),
    route: z.string().max(120).optional(),
    seatsLeft: z.coerce.number().int().min(0).optional(),
    active: z.boolean(),
    sample: z.boolean().optional(),
    ...seo,
  }),
  promotions: z.object({
    id: z.string().optional(),
    kind: z.enum(["ticker", "banner"]),
    text_en: str.min(2),
    text_ar: str,
    link: z.string().max(300),
    startsAt: date,
    endsAt: date,
    active: z.boolean(),
    order: z.coerce.number().int(),
    sample: z.boolean().optional(),
  }),
  reviews: z.object({
    id: z.string().optional(),
    author: str.min(2),
    rating: z.coerce.number().min(1).max(5),
    text: z.string().min(5).max(2000),
    date: date,
  }),
  inquiries: z.object({ id: z.string(), status: z.enum(["New", "Contacted", "Closed"]) }),
  // Site pages: edit and hide only. Path and id are fixed (see lib/pages.ts).
  pages: z.object({
    id: z.string().min(1),
    title_en: str.min(2),
    title_ar: str,
    intro_en: str,
    intro_ar: str,
    body: z.string().max(8000),
    visible: z.boolean(),
    inMenu: z.boolean(),
    order: z.coerce.number().int(),
  }),
  listings: z.object({
    id: z.string().optional(),
    category: z.enum(["umrah", "honeymoon", "staycation", "eid", "departure"]),
    title: str.min(2),
    summary: str,
    image: str,
    nights: z.coerce.number().int().min(0).max(60),
    priceFrom: z.coerce.number().min(0), // 0 = price on request
    startDate: day,
    seatsLeft: z.coerce.number().int().min(0),
    inclusions: strs,
    visible: z.boolean(),
    order: z.coerce.number().int(),
  }),
  holidays: z.object({
    id: z.string().optional(),
    name_en: str.min(2),
    name_ar: str,
    from: day.refine(Boolean, "Start date required"),
    to: day.refine(Boolean, "End date required"),
    expected: z.boolean(),
    visible: z.boolean(),
  }),
  options: z.object({
    id: z.literal("instalments"),
    enabled: z.boolean(),
    text_en: str,
    text_ar: str,
  }),
} as const;

type Editable = keyof typeof schemas;
const readable: CollectionName[] = [
  "pages",
  "listings",
  "holidays",
  "options",
  "routes",
  "packages",
  "deals",
  "promotions",
  "reviews",
  "inquiries",
  "bookings",
  "leads",
];
// Never deletable: the page list and the instalment option are fixed.
const fixed = new Set<string>(["pages", "options"]);

type Ctx = { params: Promise<{ collection: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  const { collection } = await params;
  if (!readable.includes(collection as CollectionName)) {
    return NextResponse.json({ error: "Unknown collection" }, { status: 404 });
  }
  if (collection === "pages") return NextResponse.json({ rows: mergePages(await getAll("pages")) });
  return NextResponse.json({ rows: await getAll(collection as CollectionName) });
}

export async function POST(req: Request, { params }: Ctx) {
  const { collection } = await params;
  const schema = schemas[collection as Editable];
  if (!schema) return NextResponse.json({ error: "Not editable" }, { status: 404 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ") },
      { status: 400 },
    );
  }
  if (collection === "pages") {
    const { id, ...fields } = parsed.data as { id: string } & Record<string, unknown>;
    if (!isKnownPageId(id)) return NextResponse.json({ error: "Unknown page" }, { status: 400 });
    await mutate("pages", (rows) => {
      const i = rows.findIndex((r) => r.id === id);
      if (i >= 0) rows[i] = { ...rows[i], ...fields, id } as (typeof rows)[number];
      else rows.push({ ...fields, id } as (typeof rows)[number]);
    });
    return NextResponse.json({ ok: true, id });
  }
  // Saving in admin reviews a seeded sample, so it stops being a sample.
  const row = { ...parsed.data, sample: false, id: parsed.data.id || newId() } as {
    id: string;
  } & Record<string, unknown>;
  await mutate(collection as Editable, (rows) => {
    const list = rows as unknown as ({ id: string } & Record<string, unknown>)[];
    const i = list.findIndex((r) => r.id === row.id);
    if (i >= 0)
      list[i] = { ...list[i], ...row }; // merge so server-only fields survive
    else if (collection !== "inquiries") list.unshift(row);
  });
  return NextResponse.json({ ok: true, id: row.id });
}

export async function DELETE(req: Request, { params }: Ctx) {
  const { collection } = await params;
  const id = new URL(req.url).searchParams.get("id");
  if (!id || !(collection in schemas))
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  if (fixed.has(collection))
    return NextResponse.json({ error: "Cannot delete: hide it instead" }, { status: 405 });
  await mutate(collection as Editable, (rows) => {
    const list = rows as unknown as { id: string }[];
    const i = list.findIndex((r) => r.id === id);
    if (i >= 0) list.splice(i, 1);
  });
  return NextResponse.json({ ok: true });
}
