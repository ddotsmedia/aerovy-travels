// Popular routes from the UAE. Fares come only from the admin "Routes" list; none are invented here.
export type RouteSeed = { code: string; city: string; country: string; image: string };

const U = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=70`;

export const HERO_IMAGE = `https://images.unsplash.com/photo-1549298385-f62e042575a8?auto=format&fit=crop&w=1920&q=70`;

export const routeSeeds: RouteSeed[] = [
  { code: "COK", city: "Kochi", country: "India", image: U("1590123732197-e7079d2ceb89") },
  {
    code: "TRV",
    city: "Thiruvananthapuram",
    country: "India",
    image: U("1772729315540-415f2db20d98"),
  },
  { code: "CCJ", city: "Kozhikode", country: "India", image: U("1577875025339-f7d48cfe9afb") },
  { code: "BOM", city: "Mumbai", country: "India", image: U("1598434192043-71111c1b3f41") },
  { code: "DEL", city: "Delhi", country: "India", image: U("1587474260584-136574528ed5") },
  { code: "KHI", city: "Karachi", country: "Pakistan", image: U("1606511490662-b2c5be7d95a1") },
  { code: "LHR", city: "London", country: "UK", image: U("1486299267070-83823f5448dd") },
  { code: "IST", city: "Istanbul", country: "Türkiye", image: U("1541432901042-2d8bd64b4a9b") },
  { code: "TBS", city: "Tbilisi", country: "Georgia", image: U("1565008576549-57569a49371d") },
  { code: "CAI", city: "Cairo", country: "Egypt", image: U("1539650116574-8efeb43e2750") },
  { code: "MNL", city: "Manila", country: "Philippines", image: U("1782555252604-0f546934dc3e") },
  { code: "DAC", city: "Dhaka", country: "Bangladesh", image: U("1564034503-e7c9edcb420c") },
];
