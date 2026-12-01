// Tiny event bus so the bottom bar, header, hero and route cards can talk to each other.
export const openMenu = () => window.dispatchEvent(new Event("aerovy:menu"));
export const openSearch = () => window.dispatchEvent(new Event("aerovy:open-search"));

export type RecentSearch = {
  from: string;
  to: string;
  date: string;
  ret: string;
  trip: "return" | "oneway" | "multi";
  label: string;
};
const KEY = "aerovy:recent-searches-v1";
export function readRecent(): RecentSearch[] {
  try {
    const v = JSON.parse(window.localStorage.getItem(KEY) ?? "[]") as RecentSearch[];
    return Array.isArray(v) ? v.slice(0, 3) : [];
  } catch {
    return [];
  }
}
export function saveRecent(s: RecentSearch) {
  try {
    const next = [s, ...readRecent().filter((r) => r.label !== s.label)].slice(0, 3);
    window.localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event("aerovy:recent"));
  } catch {
    /* storage unavailable */
  }
}

const AKEY = "aerovy:recent-airports-v1";
export function readRecentAirports(): string[] {
  try {
    const v = JSON.parse(window.localStorage.getItem(AKEY) ?? "[]") as string[];
    return Array.isArray(v) ? v.slice(0, 4) : [];
  } catch {
    return [];
  }
}
export function saveRecentAirport(code: string) {
  try {
    const next = [code, ...readRecentAirports().filter((c) => c !== code)].slice(0, 4);
    window.localStorage.setItem(AKEY, JSON.stringify(next));
  } catch {
    /* storage unavailable */
  }
}
