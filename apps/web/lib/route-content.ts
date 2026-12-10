import { routes, routePath, type RouteInfo } from "@/content/flights/routes";
import { routeKeywords } from "@/content/seo/keywords";
import { distanceKm, flightTime, fmtKm } from "@/lib/route-calc";

export function routeFacts(r: RouteInfo) {
  const km = distanceKm(r.lat, r.lon);
  const t = flightTime(km);
  return { km, dist: fmtKm(km), time: t.label, mins: t.mins };
}

export function routeTitle(r: RouteInfo) {
  const full = `Abu Dhabi to ${r.city} Flights | Ticket Price Enquiry | Aerovy`;
  return full.length <= 60 ? full : `Abu Dhabi to ${r.city} Flights | Aerovy`;
}

export function routeDescription(r: RouteInfo) {
  const d = `Abu Dhabi to ${r.city} flights and ticket price enquiries. Send your dates on WhatsApp and our agents reply with the best fares within 30 minutes.`;
  return d.length <= 155
    ? d
    : `Abu Dhabi to ${r.city} flights: send your dates on WhatsApp and our agents reply with the best fares within 30 minutes.`;
}

export function quickAnswer(r: RouteInfo) {
  const f = routeFacts(r);
  return `Abu Dhabi to ${r.city} is about ${f.dist} (great-circle), roughly ${f.time} non-stop (approximate). You fly from Zayed International (AUH) to ${r.airportName} (${r.code}). Send your dates on WhatsApp and our agents reply with the best fares within 30 minutes.`;
}

export function routeFaqs(r: RouteInfo) {
  const f = routeFacts(r);
  return [
    {
      q: `How long is the flight from Abu Dhabi to ${r.city}?`,
      a: `About ${f.time} non-stop, based on a distance of roughly ${f.dist}. This is an approximate estimate, and real times vary with the route, winds and any stopovers.`,
    },
    {
      q: `How much is an Abu Dhabi to ${r.city} flight ticket?`,
      a: `Prices change daily with the season, airline and how early you book. Send your dates and our agents reply with the live best fares, usually within 30 minutes.`,
    },
    {
      q: `Is there a direct flight from Abu Dhabi to ${r.city}?`,
      a: `Message us your dates and we will check the current non-stop and one-stop options for you. Schedules change between seasons, so we confirm them at the time of booking.`,
    },
    {
      q: `Can I fly to ${r.city} from Dubai instead?`,
      a: `Yes. Tell us your dates and we can compare fares from Abu Dhabi (AUH) and Dubai (DXB) so you can choose the better option.`,
    },
    {
      q: `Can you book ${r.city} to Abu Dhabi return flights?`,
      a: `Yes. We book one-way, return and multi-city tickets, including ${r.city} to Abu Dhabi, and can keep the same agent for both legs of your trip.`,
    },
  ];
}

export function relatedRoutes(r: RouteInfo, n = 4) {
  const same = routes.filter((x) => x.code !== r.code && x.group === r.group);
  const rest = routes.filter((x) => x.code !== r.code && x.group !== r.group);
  return [...same, ...rest].slice(0, n).map((x) => ({
    href: routePath(x),
    label: `Abu Dhabi to ${x.city}`,
  }));
}

export const primaryKw = (r: RouteInfo) => routeKeywords[r.code]?.primary.kw;
