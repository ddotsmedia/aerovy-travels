export const savingPct = (d: { priceWas: number; priceNow: number }) =>
  d.priceWas > d.priceNow ? Math.round((1 - d.priceNow / d.priceWas) * 100) : 0;
