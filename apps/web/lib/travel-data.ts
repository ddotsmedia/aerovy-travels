// Static travel taxonomy: regions + destinations (copy, visa facts). Client-safe.
export type RegionSlug = "gcc-middle-east" | "asia" | "europe" | "africa" | "indian-ocean";

export const regions: { slug: RegionSlug; name: string; blurb: string }[] = [
  {
    slug: "gcc-middle-east",
    name: "GCC & Middle East",
    blurb: "Short flights from the UAE to ancient wonders and vibrant cities.",
  },
  {
    slug: "asia",
    name: "Asia",
    blurb: "Tropical islands, street food and temples, with easy flights from Abu Dhabi and Dubai.",
  },
  {
    slug: "europe",
    name: "Europe",
    blurb: "Alpine escapes, Caucasus mountains and old-world capitals.",
  },
  { slug: "africa", name: "Africa", blurb: "Safari, savannah and unforgettable wildlife." },
  {
    slug: "indian-ocean",
    name: "Indian Ocean",
    blurb: "Overwater villas, white sand and warm turquoise lagoons.",
  },
];

const U = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=70`;

export type Destination = {
  slug: string;
  name: string;
  country: string;
  region: RegionSlug;
  image: string;
  blurb: string;
  intro: string;
  visa: string;
  faqs: { q: string; a: string }[];
};

const faq = (c: string, a: string) => [
  { q: `Do UAE residents need a visa for ${c}?`, a },
  {
    q: `How do I apply for a ${c} visa from the UAE?`,
    a: "Send us your passport copy, Emirates ID and photo on WhatsApp. We prepare the application, submit it and keep you updated until approval.",
  },
];

export const destinations: Destination[] = [
  {
    slug: "georgia",
    name: "Georgia",
    country: "Georgia",
    region: "europe",
    image: U("1512100356356-de1b84283e18"),
    blurb: "Tbilisi, Kazbegi and wine country",
    visa: "Visa-free or e-visa for most UAE residents. We confirm for your nationality.",
    intro:
      "Georgia holiday packages from Abu Dhabi and Dubai: cool mountain air, Tbilisi's old town, cable cars and Kakheti wine valleys, just 3.5 hours from the UAE.",
    faqs: faq(
      "Georgia",
      "Many UAE residents can enter Georgia visa-free or with an e-visa depending on nationality. Message us for a quick check.",
    ),
  },
  {
    slug: "azerbaijan",
    name: "Azerbaijan",
    country: "Azerbaijan",
    region: "europe",
    image: U("1519681393784-d120267933ba"),
    blurb: "Baku skyline and Gabala mountains",
    visa: "E-visa available online for UAE residents in most cases.",
    intro:
      "Azerbaijan holiday packages from Abu Dhabi: modern Baku, the Flame Towers, Gabala forests and Gobustan heritage on a short direct flight.",
    faqs: faq(
      "Azerbaijan",
      "Most UAE residents can apply for an Azerbaijan e-visa online; we handle the paperwork for you.",
    ),
  },
  {
    slug: "armenia",
    name: "Armenia",
    country: "Armenia",
    region: "europe",
    image: U("1500375592092-40eb2168fd21"),
    blurb: "Yerevan, monasteries and Lake Sevan",
    visa: "Visa on arrival or e-visa for most UAE residents.",
    intro:
      "Armenia holiday packages from the UAE: Yerevan's pink-stone city, Lake Sevan, Garni temple and mountain monasteries.",
    faqs: faq(
      "Armenia",
      "Most UAE residents get Armenia entry on arrival or via e-visa; we confirm by nationality.",
    ),
  },
  {
    slug: "turkey",
    name: "Turkey",
    country: "Türkiye",
    region: "europe",
    image: U("1541432901042-2d8bd64b4a9b"),
    blurb: "Istanbul, Cappadocia and Antalya",
    visa: "E-visa or visa-free depending on nationality; UAE residence helps.",
    intro:
      "Turkey holiday packages from Abu Dhabi and Dubai: Istanbul bazaars, Cappadocia balloons and Mediterranean beaches.",
    faqs: faq(
      "Turkey",
      "Requirements depend on nationality; many UAE residents can apply for an e-visa online.",
    ),
  },
  {
    slug: "egypt",
    name: "Egypt",
    country: "Egypt",
    region: "gcc-middle-east",
    image: U("1539650116574-8efeb43e2750"),
    blurb: "Pyramids, Nile cruises and the Red Sea",
    visa: "Visa on arrival or e-visa for most UAE residents.",
    intro:
      "Egypt holiday packages from the UAE: Giza pyramids, Luxor temples, Nile cruises and Red Sea resorts.",
    faqs: faq(
      "Egypt",
      "Many UAE residents obtain an Egypt visa on arrival or via e-visa; we advise per nationality.",
    ),
  },
  {
    slug: "maldives",
    name: "Maldives",
    country: "Maldives",
    region: "indian-ocean",
    image: U("1506929562872-bb421503ef21"),
    blurb: "Overwater villas and coral lagoons",
    visa: "Free 30-day visa on arrival for all nationalities.",
    intro:
      "Maldives holiday packages from Abu Dhabi and Dubai: overwater villas, snorkelling and honeymoon escapes with speedboat or seaplane transfers.",
    faqs: faq(
      "Maldives",
      "The Maldives grants a free 30-day visa on arrival to all visitors with a valid passport and onward ticket.",
    ),
  },
  {
    slug: "sri-lanka",
    name: "Sri Lanka",
    country: "Sri Lanka",
    region: "indian-ocean",
    image: U("1548013146-72479768bada"),
    blurb: "Tea hills, beaches and wildlife",
    visa: "ETA required. We process it for you.",
    intro:
      "Sri Lanka holiday packages from the UAE: Kandy temples, Ella tea country, Yala safaris and southern beaches.",
    faqs: faq("Sri Lanka", "Sri Lanka requires an online ETA; we apply for you before travel."),
  },
  {
    slug: "thailand",
    name: "Thailand",
    country: "Thailand",
    region: "asia",
    image: U("1552465011-b4e21bf6e79a"),
    blurb: "Bangkok, Phuket and Phi Phi",
    visa: "Visa-free or e-visa depending on nationality.",
    intro:
      "Thailand holiday packages from Abu Dhabi and Dubai: Bangkok city breaks, Phuket beaches and island hopping.",
    faqs: faq(
      "Thailand",
      "Many UAE residents can enter Thailand visa-free for a limited stay; we confirm for your passport.",
    ),
  },
  {
    slug: "bali",
    name: "Bali",
    country: "Indonesia",
    region: "asia",
    image: U("1537996194471-e657df975ab4"),
    blurb: "Temples, rice terraces and beach clubs",
    visa: "Visa on arrival (e-VOA) for most UAE residents.",
    intro:
      "Bali holiday packages from the UAE: Ubud rice terraces, Uluwatu cliffs and private-pool villas.",
    faqs: faq(
      "Indonesia (Bali)",
      "Most UAE residents can get an e-VOA for Bali; we guide you through it.",
    ),
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    country: "Malaysia",
    region: "asia",
    image: U("1513326738677-b964603b136d"),
    blurb: "Kuala Lumpur, Langkawi and Penang",
    visa: "Visa-free or e-visa depending on nationality.",
    intro:
      "Malaysia holiday packages from Abu Dhabi and Dubai: Kuala Lumpur skyline, Genting highlands and Langkawi beaches.",
    faqs: faq(
      "Malaysia",
      "Entry depends on nationality; many UAE residents can apply for an eNTRI or e-visa.",
    ),
  },
  {
    slug: "kenya",
    name: "Kenya",
    country: "Kenya",
    region: "africa",
    image: U("1516426122078-c23e76319801"),
    blurb: "Maasai Mara safari and Diani Beach",
    visa: "eTA required for all visitors. We apply for you.",
    intro:
      "Kenya safari packages from the UAE: the Maasai Mara migration, Amboseli views of Kilimanjaro and Diani Beach.",
    faqs: faq("Kenya", "Kenya requires an online eTA for all visitors; we prepare and submit it."),
  },
  {
    slug: "switzerland",
    name: "Switzerland",
    country: "Switzerland",
    region: "europe",
    image: U("1493246507139-91e8fad9978e"),
    blurb: "Alpine lakes, trains and peaks",
    visa: "Schengen visa required for most UAE residents. We assist.",
    intro:
      "Switzerland holiday packages from Abu Dhabi and Dubai: Lucerne, Interlaken, Jungfrau and scenic rail journeys.",
    faqs: faq(
      "Switzerland",
      "Most UAE residents need a Schengen visa for Switzerland; we prepare the file and book your appointment.",
    ),
  },
];

export const getRegion = (slug: string) => regions.find((r) => r.slug === slug);
export const getDestination = (slug: string) => destinations.find((d) => d.slug === slug);
export const destinationsByRegion = (r: string) => destinations.filter((d) => d.region === r);
