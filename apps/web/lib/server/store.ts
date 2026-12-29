import "server-only";
import { promises as fs } from "node:fs";
import { dirname, join } from "node:path";
import { destinations, getDestination } from "../travel-data";
import { routeSeeds } from "../routes";
import type { PageOverride } from "../pages";

// File-backed JSON store (single container). Set DATA_DIR to a mounted volume to persist across deploys.
const FILE = join(process.env.DATA_DIR || join(process.cwd(), ".data"), "aerovy-data.json");

export type Package = {
  id: string;
  title: string;
  slug: string;
  region: string;
  destination: string;
  nights: number;
  priceFrom: number;
  images: string[];
  highlights: string[];
  itinerary: { day: number; title: string; desc: string }[];
  inclusions: string[];
  exclusions: string[];
  hotels: { tier: string; name: string }[];
  terms: string;
  featured: boolean;
  status: "published" | "draft";
  seoTitle?: string;
  seoDescription?: string;
  ogImage?: string;
  sample?: boolean;
};
export type Deal = {
  id: string;
  type: "package" | "flight" | "visa";
  title: string;
  image: string;
  priceWas: number;
  priceNow: number;
  validUntil: string;
  packageSlug?: string;
  route?: string;
  seatsLeft?: number;
  active: boolean;
  seoTitle?: string;
  seoDescription?: string;
  ogImage?: string;
  sample?: boolean;
};
export type Promotion = {
  id: string;
  kind: "ticker" | "banner";
  text_en: string;
  text_ar: string;
  link: string;
  startsAt: string;
  endsAt: string;
  active: boolean;
  order: number;
  sample?: boolean;
};
export type Inquiry = {
  id: string;
  createdAt: string;
  source: string;
  name: string;
  phone: string;
  email: string;
  destination: string;
  dates: string;
  travellers: string;
  message: string;
  consent: boolean;
  status: "New" | "Contacted" | "Closed";
};
export type Review = {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
};
export type Booking = {
  id: string;
  createdAt: string;
  packageSlug: string;
  name: string;
  phone: string;
  email: string;
  travellers: number;
  amount: number; // server-calculated, AED
  payType: "deposit" | "full";
  status: "pending" | "paid" | "failed";
  telrRef?: string;
  webhookIds: string[];
};
export type Lead = { id: string; createdAt: string; event: string; page: string };
export type FlightRoute = {
  id: string;
  code: string; // destination airport code, e.g. COK
  city: string;
  country: string;
  image: string;
  fareFrom?: number; // AED, optional: hidden on the site when empty or 0
  order: number;
  active: boolean;
  seoTitle?: string;
  seoDescription?: string;
  ogImage?: string;
  sample?: boolean;
};

export type Listing = {
  id: string;
  category: "umrah" | "honeymoon" | "staycation" | "eid" | "departure";
  title: string;
  summary: string;
  image: string;
  nights: number;
  priceFrom: number; // 0 = "Price on request"
  startDate: string; // YYYY-MM-DD, optional
  seatsLeft: number;
  inclusions: string[];
  visible: boolean;
  order: number;
};
export type Holiday = {
  id: string;
  name_en: string;
  name_ar: string;
  from: string; // YYYY-MM-DD
  to: string; // YYYY-MM-DD
  expected: boolean; // shown as "subject to moon sighting"
  visible: boolean;
};
export type SiteOption = {
  id: "instalments";
  enabled: boolean;
  text_en: string;
  text_ar: string;
};

export type Collections = {
  pages: PageOverride[];
  listings: Listing[];
  holidays: Holiday[];
  options: SiteOption[];
  routes: FlightRoute[];
  packages: Package[];
  deals: Deal[];
  promotions: Promotion[];
  inquiries: Inquiry[];
  reviews: Review[];
  bookings: Booking[];
  leads: Lead[];
};
export type CollectionName = keyof Collections;
export const COLLECTIONS: CollectionName[] = [
  "pages",
  "listings",
  "holidays",
  "options",
  "routes",
  "packages",
  "deals",
  "promotions",
  "inquiries",
  "reviews",
  "bookings",
  "leads",
];

const days = (n: number) => new Date(Date.now() + n * 86_400_000).toISOString();

const PKG: Record<string, [number, number, string[]]> = {
  georgia: [
    5,
    1890,
    ["Tbilisi old town & sulphur baths", "Kazbegi mountain day trip", "Kakheti wine tasting"],
  ],
  azerbaijan: [
    5,
    2150,
    ["Baku city & Flame Towers", "Gobustan & mud volcanoes", "Gabala forest day trip"],
  ],
  armenia: [5, 2050, ["Yerevan city tour", "Garni temple & Geghard monastery", "Lake Sevan visit"]],
  turkey: [6, 2890, ["Istanbul Bosphorus cruise", "Cappadocia valleys", "Grand Bazaar"]],
  egypt: [6, 3150, ["Giza pyramids & Sphinx", "Nile cruise", "Egyptian Museum"]],
  maldives: [5, 5490, ["Overwater villa stay", "Snorkelling house reef", "Sunset dolphin cruise"]],
  "sri-lanka": [7, 3290, ["Kandy temple of the tooth", "Ella scenic train", "Yala safari"]],
  thailand: [6, 3190, ["Phi Phi island tour", "Bangkok temples", "Phuket old town"]],
  bali: [6, 3890, ["Ubud rice terraces", "Uluwatu temple sunset", "Private pool villa"]],
  malaysia: [5, 2990, ["Petronas Towers", "Genting Highlands", "Langkawi cable car"]],
  kenya: [
    6,
    5690,
    ["Maasai Mara game drives", "Amboseli views of Kilimanjaro", "Diani beach days"],
  ],
  switzerland: [
    6,
    6290,
    ["Lucerne & Mount Titlis", "Interlaken & Jungfraujoch", "Scenic rail journey"],
  ],
};

function seedPackages(): Package[] {
  return destinations.map((d) => {
    const [nights, priceFrom, highlights] = PKG[d.slug]!;
    return {
      id: `pkg-${d.slug}`,
      title: `${d.name} Holiday Package`,
      slug: `${d.slug}-holiday-package`,
      region: d.region,
      destination: d.slug,
      nights,
      priceFrom,
      images: [d.image],
      highlights,
      itinerary: Array.from({ length: nights + 1 }, (_, i) => ({
        day: i + 1,
        title:
          i === 0
            ? "Arrival & transfer"
            : i === nights
              ? "Departure"
              : `Day ${i + 1} exploring ${d.name}`,
        desc:
          i === 0
            ? "Arrive, meet your driver and transfer to your hotel."
            : i === nights
              ? "Breakfast, then transfer to the airport for your flight home."
              : `Guided sightseeing and free time. ${highlights[(i - 1) % highlights.length]}.`,
      })),
      inclusions: [
        "Return airport transfers",
        "Daily breakfast",
        "Hotel accommodation",
        "Guided sightseeing as per itinerary",
      ],
      exclusions: [
        "International flights (can be added)",
        "Visa fees",
        "Personal expenses",
        "Travel insurance",
      ],
      hotels: [
        { tier: "3-star", name: "Comfort hotel" },
        { tier: "4-star", name: "Superior hotel" },
        { tier: "5-star", name: "Luxury hotel" },
      ],
      terms:
        "Prices are per person on twin sharing and subject to availability. 30% deposit confirms the booking; balance due 14 days before departure. See our cancellation policy.",
      featured: true,
      status: "published",
      sample: true,
    };
  });
}

// Expected dates; the UI says "subject to moon sighting" unless expected is false.
const HOLIDAYS_2027: Holiday[] = [
  {
    id: "hol-new-year",
    name_en: "New Year",
    name_ar: "رأس السنة الميلادية",
    from: "2027-01-01",
    to: "2027-01-01",
    expected: true,
    visible: true,
  },
  {
    id: "hol-eid-fitr",
    name_en: "Eid Al Fitr",
    name_ar: "عيد الفطر",
    from: "2027-03-09",
    to: "2027-03-11",
    expected: true,
    visible: true,
  },
  {
    id: "hol-eid-adha",
    name_en: "Arafah and Eid Al Adha",
    name_ar: "عرفة وعيد الأضحى",
    from: "2027-05-15",
    to: "2027-05-18",
    expected: true,
    visible: true,
  },
  {
    id: "hol-hijri",
    name_en: "Hijri New Year",
    name_ar: "رأس السنة الهجرية",
    from: "2027-06-06",
    to: "2027-06-06",
    expected: true,
    visible: true,
  },
  {
    id: "hol-prophet",
    name_en: "Prophet's Birthday",
    name_ar: "المولد النبوي",
    from: "2027-08-14",
    to: "2027-08-14",
    expected: true,
    visible: true,
  },
  {
    id: "hol-etihad",
    name_en: "Eid Al Etihad",
    name_ar: "عيد الاتحاد",
    from: "2027-12-02",
    to: "2027-12-03",
    expected: false,
    visible: true,
  },
];

function seed(): Collections {
  const pk = seedPackages();
  const mk = (slug: string, i: number): Deal => {
    const p = pk.find((x) => x.destination === slug)!;
    return {
      id: `deal-${slug}`,
      type: "package",
      title: `${getDestination(slug)!.name} ${p.nights}N Holiday`,
      image: p.images[0]!,
      priceNow: p.priceFrom,
      priceWas: Math.round((p.priceFrom * 1.18) / 10) * 10,
      validUntil: days(21 + i * 3),
      packageSlug: p.slug,
      seatsLeft: 6 + i,
      active: true,
      sample: true,
    };
  };
  return {
    pages: [],
    listings: [],
    holidays: HOLIDAYS_2027,
    options: [
      {
        id: "instalments",
        enabled: false,
        text_en: "Ask us about instalment plans",
        text_ar: "اسألنا عن خطط التقسيط",
      },
    ],
    routes: routeSeeds.map((r, i) => ({
      id: `route-${r.code.toLowerCase()}`,
      ...r,
      order: i + 1,
      active: true,
      sample: true,
    })),
    packages: pk,
    deals: [
      mk("georgia", 0),
      mk("maldives", 1),
      mk("thailand", 2),
      mk("turkey", 3),
      {
        id: "deal-flight-tbs",
        type: "flight",
        title: "Abu Dhabi to Tbilisi",
        route: "AUH to TBS",
        image: getDestination("georgia")!.image,
        priceNow: 890,
        priceWas: 1100,
        validUntil: days(14),
        active: true,
        sample: true,
      },
      {
        id: "deal-visa-schengen",
        type: "visa",
        title: "Schengen visa assistance",
        image: getDestination("switzerland")!.image,
        priceNow: 299,
        priceWas: 399,
        validUntil: days(30),
        active: true,
        sample: true,
      },
    ],
    promotions: [
      {
        id: "promo-1",
        kind: "ticker",
        text_en: "Summer escapes: Georgia, Turkey & Maldives packages on offer",
        text_ar: "عروض الصيف: باقات جورجيا وتركيا والمالديف",
        link: "/deals",
        startsAt: days(-1),
        endsAt: days(45),
        active: true,
        order: 1,
        sample: true,
      },
      {
        id: "promo-2",
        kind: "ticker",
        text_en: "Free visa consultation for UAE residents",
        text_ar: "استشارة تأشيرة مجانية لمقيمي الإمارات",
        link: "/visa",
        startsAt: days(-1),
        endsAt: days(45),
        active: true,
        order: 2,
        sample: true,
      },
      {
        id: "promo-3",
        kind: "banner",
        text_en: "Limited-time holiday offers end soon",
        text_ar: "عروض العطلات المحدودة تنتهي قريباً",
        link: "/deals",
        startsAt: days(-1),
        endsAt: days(14),
        active: true,
        order: 1,
        sample: true,
      },
    ],
    inquiries: [],
    reviews: [],
    bookings: [],
    leads: [],
  };
}

// Photos that showed the wrong place; rewrite them in data persisted before the fix.
const PHOTO_FIXES: Record<string, string> = {
  "1512100356356-de1b84283e18": "1565008576549-57569a49371d",
  "1519681393784-d120267933ba": "1596306499398-8d88944a5ec4",
  "1500375592092-40eb2168fd21": "1600758208050-a22f17dc5bb9",
  "1548013146-72479768bada": "1566296314736-6eaac1ca0cb9",
  "1513326738677-b964603b136d": "1597148543182-830ef7bbb904",
  "1493246507139-91e8fad9978e": "1545161296-d9c2c241f2ad",
  "1506929562872-bb421503ef21": "1573843981267-be1999ff37cd",
  "1577875025339-f7d48cfe9afb": "1654673285869-0b8825ee3136",
};
function fixPhotos<T>(data: T): T {
  let json = JSON.stringify(data);
  for (const [from, to] of Object.entries(PHOTO_FIXES)) json = json.split(from).join(to);
  return JSON.parse(json) as T;
}

let cache: Collections | null = null;
let queue: Promise<unknown> = Promise.resolve();

let loading: Promise<Collections> | null = null;

// Single-flight: concurrent first requests share one load (and one seed write).
function load(): Promise<Collections> {
  if (cache) return Promise.resolve(cache);
  loading ??= doLoad().finally(() => {
    loading = null;
  });
  return loading;
}

async function doLoad(): Promise<Collections> {
  try {
    cache = fixPhotos({
      ...seed(),
      ...(JSON.parse(await fs.readFile(FILE, "utf8")) as Partial<Collections>),
    });
  } catch {
    cache = seed();
    await persist(cache);
  }
  return cache;
}

async function persist(data: Collections) {
  await fs.mkdir(dirname(FILE), { recursive: true });
  const tmp = `${FILE}.${process.pid}.${Math.random().toString(36).slice(2, 8)}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 2));
  await fs.rename(tmp, FILE);
}

export async function getAll<K extends CollectionName>(name: K): Promise<Collections[K]> {
  return (await load())[name];
}

// Serialised read-modify-write so concurrent requests don't clobber each other.
export function mutate<K extends CollectionName, R>(
  name: K,
  fn: (rows: Collections[K]) => R,
): Promise<R> {
  const run = queue.then(async () => {
    const data = await load();
    const out = fn(data[name]);
    await persist(data);
    return out;
  });
  queue = run.catch(() => undefined);
  return run;
}

export const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

// ---- Public read helpers (only published / active / in-date rows) ----
const inDate = (a: string, b: string, now = Date.now()) =>
  (!a || new Date(a).getTime() <= now) && (!b || new Date(b).getTime() >= now);

export async function publishedPackages() {
  return (await getAll("packages")).filter((p) => p.status === "published");
}
export async function getPackage(slug: string) {
  return (await publishedPackages()).find((p) => p.slug === slug);
}
export async function activeDeals(type?: Deal["type"]) {
  return (await getAll("deals")).filter(
    (d) => d.active && !d.sample && inDate("", d.validUntil) && (!type || d.type === type),
  );
}
export async function activePromotions(kind: Promotion["kind"]) {
  return (await getAll("promotions"))
    .filter((p) => p.kind === kind && p.active && !p.sample && inDate(p.startsAt, p.endsAt))
    .sort((a, b) => a.order - b.order);
}

export async function activeRoutes() {
  return (await getAll("routes")).filter((r) => r.active).sort((a, b) => a.order - b.order);
}

export async function publicListings(category: Listing["category"]) {
  return (await getAll("listings"))
    .filter((l) => l.visible && l.category === category)
    .sort((a, b) => a.order - b.order);
}
export async function publicHolidays() {
  return (await getAll("holidays"))
    .filter((h) => h.visible)
    .sort((a, b) => a.from.localeCompare(b.from));
}
export async function instalmentOption() {
  return (await getAll("options")).find((o) => o.id === "instalments");
}
