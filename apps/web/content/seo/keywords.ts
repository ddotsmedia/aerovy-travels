// Keyword map. Source: Semrush, database ae (Google UAE), Dec 2026. Format: keyword, monthly volume, KD.
export type Kw = { kw: string; vol: number; kd?: number };

export const homeKeywords: Kw[] = [
  { kw: "travel agency in abu dhabi", vol: 2400, kd: 26 },
  { kw: "best travel agency in abu dhabi", vol: 590, kd: 36 },
  { kw: "top travel agency in abu dhabi", vol: 30, kd: 11 },
  { kw: "cheap flights abu dhabi", vol: 3600, kd: 45 },
  { kw: "abu dhabi flight ticket", vol: 4400, kd: 44 },
  { kw: "flight ticket abu dhabi", vol: 2900, kd: 33 },
];

export const flightsHubKeywords: Kw[] = [
  { kw: "cheapest flight abu dhabi", vol: 5400, kd: 44 },
  { kw: "abu dhabi flight ticket", vol: 4400, kd: 44 },
  { kw: "cheap flights abu dhabi", vol: 3600, kd: 45 },
];

// Route keywords by destination IATA code. `primary` is the page's main query; `secondary` are used in
// the meta description / FAQ wording. Unlisted international routes carry no Semrush numbers.
export const routeKeywords: Record<string, { primary: Kw; secondary: Kw[] }> = {
  DEL: {
    primary: { kw: "abu dhabi to delhi flight", vol: 8100, kd: 26 },
    secondary: [{ kw: "abu dhabi to delhi flight ticket price", vol: 2900 }],
  },
  BOM: {
    primary: { kw: "abu dhabi to mumbai flight", vol: 5400, kd: 43 },
    secondary: [{ kw: "abu dhabi to mumbai flight ticket price", vol: 1600 }],
  },
  COK: {
    primary: { kw: "abu dhabi to kochi", vol: 5400, kd: 23 },
    secondary: [
      { kw: "abu dhabi to kochi flight", vol: 4400 },
      { kw: "abu dhabi to kochi flight ticket price", vol: 590 },
      { kw: "abu dhabi to kochi flight ticket rate", vol: 590 },
      { kw: "abu dhabi to kochi flight fare", vol: 320 },
      { kw: "cheap flights from abu dhabi to kochi", vol: 320 },
    ],
  },
  MAA: {
    primary: { kw: "abu dhabi to chennai flight", vol: 4400, kd: 32 },
    secondary: [{ kw: "abu dhabi to chennai flight ticket prices", vol: 1600 }],
  },
  HYD: {
    primary: { kw: "abu dhabi to hyderabad flight", vol: 3600, kd: 23 },
    secondary: [
      { kw: "abu dhabi to hyderabad flights", vol: 1900 },
      { kw: "abu dhabi to hyderabad flight ticket price", vol: 1300 },
    ],
  },
  CCU: {
    primary: { kw: "abu dhabi to kolkata flight", vol: 3600, kd: 23 },
    secondary: [{ kw: "abu dhabi to kolkata flight ticket price", vol: 2400 }],
  },
  TRV: {
    primary: { kw: "abu dhabi to thiruvananthapuram flights", vol: 2900, kd: 23 },
    secondary: [],
  },
  PAT: {
    primary: { kw: "abu dhabi to patna flight", vol: 2400, kd: 20 },
    secondary: [{ kw: "abu dhabi to patna flight ticket price", vol: 2400 }],
  },
  TRZ: { primary: { kw: "abu dhabi to trichy flight", vol: 2400, kd: 20 }, secondary: [] },
  CCJ: { primary: { kw: "abu dhabi to kozhikode flight", vol: 1900, kd: 23 }, secondary: [] },
  LKO: {
    primary: { kw: "abu dhabi to lucknow flight", vol: 1900, kd: 21 },
    secondary: [{ kw: "abu dhabi to lucknow flight ticket price", vol: 1900 }],
  },
  IXE: { primary: { kw: "abu dhabi to mangalore flight", vol: 1900, kd: 22 }, secondary: [] },
  AMD: { primary: { kw: "abu dhabi to ahmedabad flight", vol: 1600, kd: 22 }, secondary: [] },
  BLR: { primary: { kw: "abu dhabi to bangalore flight", vol: 1600, kd: 42 }, secondary: [] },
  IXC: { primary: { kw: "abu dhabi to chandigarh flight", vol: 1600, kd: 23 }, secondary: [] },
  GOP: {
    primary: { kw: "abu dhabi to gorakhpur flight", vol: 1300, kd: 19 },
    secondary: [{ kw: "abu dhabi to gorakhpur flight ticket price", vol: 1600 }],
  },
  JAI: { primary: { kw: "abu dhabi to jaipur flight", vol: 1300, kd: 24 }, secondary: [] },
  CNN: { primary: { kw: "abu dhabi to kannur flight", vol: 1300, kd: 24 }, secondary: [] },
};

// Visa keywords by country slug.
export const visaKeywords: Record<string, { primary: Kw; secondary: Kw[] }> = {
  oman: {
    primary: { kw: "oman visa for uae residents", vol: 3600, kd: 9 },
    secondary: [
      { kw: "oman e visa for uae residents", vol: 590 },
      { kw: "oman visa on arrival for uae residents", vol: 590 },
    ],
  },
  saudi: {
    primary: { kw: "saudi visa for uae residents", vol: 2900, kd: 13 },
    secondary: [
      { kw: "saudi multiple entry visa for uae residents", vol: 1600, kd: 3 },
      { kw: "ksa visa for uae residents", vol: 720 },
    ],
  },
  japan: { primary: { kw: "japan visa for uae residents", vol: 2400, kd: 22 }, secondary: [] },
  turkey: { primary: { kw: "turkey visa for uae residents", vol: 2400, kd: 16 }, secondary: [] },
  montenegro: {
    primary: { kw: "montenegro visa for uae residents", vol: 1600, kd: 17 },
    secondary: [],
  },
  albania: { primary: { kw: "albania visa for uae residents", vol: 1300, kd: 16 }, secondary: [] },
  georgia: { primary: { kw: "georgia visa for uae residents", vol: 1300, kd: 11 }, secondary: [] },
  qatar: { primary: { kw: "qatar visa for uae residents", vol: 1300, kd: 25 }, secondary: [] },
  thailand: {
    primary: { kw: "thailand visa for uae residents", vol: 1300, kd: 33 },
    secondary: [],
  },
  armenia: { primary: { kw: "armenia visa for uae residents", vol: 1000, kd: 18 }, secondary: [] },
  azerbaijan: {
    primary: { kw: "azerbaijan visa for uae residents", vol: 1000, kd: 12 },
    secondary: [],
  },
  egypt: { primary: { kw: "egypt visa for uae residents", vol: 1000, kd: 22 }, secondary: [] },
  bahrain: { primary: { kw: "bahrain visa for uae residents", vol: 880, kd: 22 }, secondary: [] },
  kuwait: {
    primary: { kw: "kuwait visa for uae residents", vol: 880, kd: 13 },
    secondary: [{ kw: "kuwait visit visa for uae residents", vol: 880 }],
  },
  singapore: {
    primary: { kw: "singapore visa for uae residents", vol: 880, kd: 20 },
    secondary: [],
  },
  uzbekistan: {
    primary: { kw: "uzbekistan visa for uae residents", vol: 880, kd: 12 },
    secondary: [],
  },
  kazakhstan: {
    primary: { kw: "kazakhstan visa for uae residents", vol: 720, kd: 10 },
    secondary: [],
  },
  serbia: { primary: { kw: "serbia visa for uae residents", vol: 720, kd: 22 }, secondary: [] },
  uk: { primary: { kw: "uk visa for uae residents", vol: 720, kd: 22 }, secondary: [] },
  vietnam: { primary: { kw: "vietnam visa for uae residents", vol: 720, kd: 16 }, secondary: [] },
  china: { primary: { kw: "china visa for uae residents", vol: 590, kd: 6 }, secondary: [] },
};

export const visaHubKeywords = {
  visaFree: { kw: "visa free countries for uae residents", vol: 2900, kd: 16 },
  onArrival: { kw: "visa on arrival countries for uae residents", vol: 1900, kd: 16 },
  onArrivalAlt: { kw: "visa on arrival for uae residents", vol: 1300 },
};

// Page-level keyword groups (Semrush, ae). Used for copy and FAQs only; never rendered as a keyword list.
export const pageKeywords: Record<string, Kw[]> = {
  home: [
    { kw: "travel agency in abu dhabi", vol: 2400, kd: 26 },
    { kw: "best travel agency in abu dhabi", vol: 590, kd: 36 },
    { kw: "travel agency abu dhabi near me", vol: 140, kd: 29 },
  ],
  holidays: [
    { kw: "winter holiday packages from dubai", vol: 1000, kd: 23 },
    { kw: "abu dhabi holiday packages", vol: 720, kd: 29 },
    { kw: "europe holiday packages from dubai", vol: 590, kd: 9 },
    { kw: "europe tour packages from uae", vol: 590, kd: 9 },
    { kw: "georgia tour package from uae", vol: 590, kd: 12 },
    { kw: "holiday packages from uae", vol: 390, kd: 37 },
    { kw: "cheap tour packages from uae", vol: 210, kd: 21 },
  ],
  honeymoon: [
    { kw: "honeymoon packages", vol: 390, kd: 24 },
    { kw: "maldives honeymoon package", vol: 170, kd: 26 },
    { kw: "bali honeymoon package", vol: 140, kd: 19 },
  ],
  staycations: [
    { kw: "staycation abu dhabi", vol: 880, kd: 12 },
    { kw: "abu dhabi staycation deals", vol: 170, kd: 19 },
  ],
  eidBreaks: [
    { kw: "eid holiday packages", vol: 320, kd: 15 },
    { kw: "eid holiday travel packages", vol: 320, kd: 19 },
  ],
  visitVisa: [
    { kw: "uae visit visa", vol: 8100, kd: 53 },
    { kw: "uae visit visa extension", vol: 2400, kd: 21 },
    { kw: "uae visit visa validity check", vol: 1900, kd: 28 },
    { kw: "uae 3 months visit visa price", vol: 1600, kd: 27 },
    { kw: "60 days visit visa for uae price", vol: 1000, kd: 19 },
  ],
};
