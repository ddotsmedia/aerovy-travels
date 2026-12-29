// Site pages: defaults, merge with stored overrides, hide matching. No server-only imports (testable).

export type SitePage = {
  id: string;
  path: string;
  title_en: string;
  title_ar: string;
  intro_en: string;
  intro_ar: string;
  body: string;
  visible: boolean;
  inMenu: boolean;
  order: number;
};
/** Stored admin edits. The path is fixed by PAGE_DEFAULTS. */
export type PageOverride = Omit<SitePage, "path">;

const base = { intro_en: "", intro_ar: "", body: "" };

export const NEW_PAGE_IDS = [
  "eid-breaks",
  "honeymoon",
  "staycations",
  "visa-checker",
  "visit-visa-uae",
  "umrah",
  "departures",
];

// Existing pages: hideable only. Titles are shown in the admin and the "More" menu.
const EXISTING: [string, string][] = [
  ["flights", "/flights"],
  ["hotels", "/hotels"],
  ["visa", "/visa"],
  ["holidays", "/holidays"],
  ["deals", "/deals"],
  ["cruises", "/cruises"],
  ["transfers", "/transfers"],
  ["insurance", "/insurance"],
  ["corporate", "/corporate"],
  ["groups", "/groups"],
  ["events", "/events"],
  ["experiences", "/experiences"],
  ["blog", "/blog"],
  ["gift-cards", "/gift-cards"],
  ["rewards", "/rewards"],
  ["careers", "/careers"],
  ["press", "/press"],
  ["partners", "/partners"],
];

export const PAGE_DEFAULTS: SitePage[] = [
  {
    ...base,
    id: "eid-breaks",
    path: "/eid-breaks",
    title_en: "Eid breaks",
    title_ar: "عطلات العيد",
    intro_en:
      "Short getaways planned around Eid holidays. Dates depend on moon sighting, so we confirm each departure with you before you book.",
    intro_ar:
      "رحلات قصيرة مخططة حول إجازات العيد. تعتمد التواريخ على رؤية الهلال، لذلك نؤكد كل رحلة معك قبل الحجز.",
    visible: true,
    inMenu: true,
    order: 1,
  },
  {
    ...base,
    id: "honeymoon",
    path: "/honeymoon",
    title_en: "Honeymoon packages",
    title_ar: "باقات شهر العسل",
    intro_en:
      "Romantic escapes with private transfers, handpicked stays and time to slow down. Tell us your dates and budget and we will send options.",
    intro_ar:
      "رحلات رومانسية مع تنقلات خاصة وإقامة مختارة ووقت للاسترخاء. أخبرنا بتواريخك وميزانيتك وسنرسل لك الخيارات.",
    visible: true,
    inMenu: true,
    order: 2,
  },
  {
    ...base,
    id: "staycations",
    path: "/staycations",
    title_en: "Staycations",
    title_ar: "الإقامات السياحية",
    intro_en:
      "Short stays in the UAE for residents who want a break close to home. Tell us your dates and we send hotel options.",
    intro_ar:
      "إقامات قصيرة في الإمارات لمن يريد استراحة قريبة من المنزل. أخبرنا بتواريخك وسنرسل لك خيارات الفنادق.",
    visible: true,
    inMenu: true,
    order: 3,
  },
  {
    ...base,
    id: "visa-checker",
    path: "/visa/checker",
    title_en: "Visa checker",
    title_ar: "فاحص التأشيرة",
    intro_en:
      "Choose your destination to see the requirement we have verified. For your passport, we confirm on WhatsApp.",
    intro_ar: "اختر وجهتك لمعرفة الشرط الذي تحققنا منه. لجواز سفرك، نؤكد لك عبر واتساب.",
    visible: true,
    inMenu: true,
    order: 4,
  },
  {
    ...base,
    id: "visit-visa-uae",
    path: "/visit-visa-uae",
    title_en: "UAE visit visa",
    title_ar: "تأشيرة زيارة الإمارات",
    intro_en:
      "We help UAE residents and visitors apply for a UAE visit visa. Send us your passport details and travel dates.",
    intro_ar:
      "نساعد المقيمين والزوار في التقدم بطلب تأشيرة زيارة للإمارات. أرسل لنا بيانات جواز سفرك وتواريخ السفر.",
    body: "Our team reviews your documents and confirms the current requirements before you apply. The UAE authority makes the final decision.",
    visible: true,
    inMenu: true,
    order: 5,
  },
  {
    ...base,
    id: "umrah",
    path: "/umrah",
    title_en: "Umrah packages",
    title_ar: "باقات العمرة",
    intro_en:
      "Umrah travel planning with flights, hotels and transfers. Tell us your travel dates and we will send options.",
    intro_ar:
      "تخطيط رحلة العمرة مع الطيران والفنادق والتنقلات. أخبرنا بتواريخ سفرك وسنرسل لك الخيارات.",
    visible: false,
    inMenu: false,
    order: 6,
  },
  {
    ...base,
    id: "departures",
    path: "/group-departures",
    title_en: "Group departures",
    title_ar: "مواعيد المجموعات",
    intro_en:
      "Fixed group departure dates, with seats shown as they become available. Tell us your dates if none suit you.",
    intro_ar:
      "مواعيد انطلاق ثابتة للمجموعات، مع عرض المقاعد المتاحة. أخبرنا بتواريخك إن لم يناسبك أي موعد.",
    visible: false,
    inMenu: false,
    order: 7,
  },
  ...EXISTING.map(([id, path], i) => ({
    ...base,
    id,
    path,
    title_en: id.charAt(0).toUpperCase() + id.slice(1).replace("-", " "),
    title_ar: "",
    visible: true,
    inMenu: false,
    order: 100 + i,
  })),
];

const PATH_BY_ID = new Map(PAGE_DEFAULTS.map((p) => [p.id, p.path]));
export const isKnownPageId = (id: string) => PATH_BY_ID.has(id);

/** Defaults merged with stored edits by id. Unknown stored ids are ignored. */
export function mergePages(stored: Partial<PageOverride>[] = []): SitePage[] {
  return PAGE_DEFAULTS.map((d) => {
    const s = stored.find((x) => x.id === d.id);
    return s ? { ...d, ...s, id: d.id, path: d.path } : d;
  }).sort((a, b) => a.order - b.order);
}

export const hiddenPaths = (pages: SitePage[]) =>
  pages.filter((p) => !p.visible).map((p) => p.path);

/** True when href is a hidden path or inside one (hiding /visa hides /visa/*). */
export function isHidden(href: string, hidden: string[]): boolean {
  const path = href.split(/[?#]/)[0]!.replace(/\/+$/, "") || "/";
  return hidden.some((h) => path === h || path.startsWith(`${h}/`));
}

/** "2027-03-09" -> "9 Mar 2027" (UTC, so it does not shift by timezone). */
export const fmtDay = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
