// Pricing maths for the O for Orange juice kit. Pure functions, no DOM.
// Owner-set yield: 300-400 ml of juice per kg, midpoint 0.35 L/kg. Replace with the measured pilot value.
const DEFAULTS = { glassMl: 200, yieldLPerKg: 0.35, pricePerKg: 125 };

const round2 = (x) => Math.round(x * 100) / 100;
const isNum = (x) => typeof x === "number" && Number.isFinite(x);

function rawCost(o = {}) {
  const { glassMl, yieldLPerKg, pricePerKg } = { ...DEFAULTS, ...o };
  if (!(yieldLPerKg > 0)) throw new RangeError("yieldLPerKg must be > 0");
  return (glassMl / 1000 / yieldLPerKg) * pricePerKg;
}

export const costPerGlass = (o) => round2(rawCost(o));

export const marginPerGlass = (o) => round2(o.glassPrice - rawCost(o));

export function weeklyKg({ glassesPerDay, glassMl = DEFAULTS.glassMl, yieldLPerKg = DEFAULTS.yieldLPerKg }) {
  if (!(yieldLPerKg > 0)) throw new RangeError("yieldLPerKg must be > 0");
  return round2((glassesPerDay * 7 * glassMl) / 1000 / yieldLPerKg);
}

export function paybackDays(o) {
  const { machinePrice, glassesPerDay, glassPrice } = o;
  if (![machinePrice, glassesPerDay, glassPrice].every(isNum)) return null;
  if (machinePrice <= 0 || glassesPerDay <= 0) return null;
  let margin;
  try {
    margin = glassPrice - rawCost(o);
  } catch {
    return null;
  }
  if (margin <= 0) return null;
  return Math.ceil(machinePrice / (margin * glassesPerDay));
}

export function foodCostPct(o) {
  if (!isNum(o.glassPrice) || o.glassPrice <= 0) return null;
  return Math.round((rawCost(o) / o.glassPrice) * 1000) / 10;
}
