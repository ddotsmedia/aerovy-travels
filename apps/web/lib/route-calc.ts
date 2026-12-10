// Great-circle distance (haversine) and an approximate non-stop flight time.
const AUH = { lat: 24.433, lon: 54.6511 };

export function distanceKm(lat: number, lon: number) {
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(lat - AUH.lat);
  const dLon = rad(lon - AUH.lon);
  const a =
    Math.sin(dLat / 2) ** 2 + Math.cos(rad(AUH.lat)) * Math.cos(rad(lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(a));
}

// Cruise ~830 km/h plus 30 minutes for take-off and landing; rounded to 5 minutes.
export function flightTime(km: number) {
  const mins = Math.round(((km / 830) * 60 + 30) / 5) * 5;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return { mins, label: m ? `${h} hours ${m} minutes` : `${h} hours`, short: `${h} h ${m} min` };
}

export const roundKm = (km: number) => Math.round(km / 10) * 10;
export const fmtKm = (km: number) => `${roundKm(km).toLocaleString("en-US")} km`;
