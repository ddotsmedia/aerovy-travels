import { NextResponse } from "next/server";
import { z } from "zod";
import { getAll, mutate, newId, type CollectionName } from "@/lib/server/store";

// Session is enforced by middleware.ts for every /api/admin/* path.
const str = z.string().max(2000);
const strs = z.array(str).max(60);
const date = z.string().max(40);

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
} as const;

type Editable = keyof typeof schemas;
const readable: CollectionName[] = [
  "routes",
  "packages",
  "deals",
  "promotions",
  "reviews",
  "inquiries",
  "bookings",
  "leads",
];

type Ctx = { params: Promise<{ collection: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  const { collection } = await params;
  if (!readable.includes(collection as CollectionName)) {
    return NextResponse.json({ error: "Unknown collection" }, { status: 404 });
  }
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
  await mutate(collection as Editable, (rows) => {
    const list = rows as unknown as { id: string }[];
    const i = list.findIndex((r) => r.id === id);
    if (i >= 0) list.splice(i, 1);
  });
  return NextResponse.json({ ok: true });
}
