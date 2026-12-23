import { costPerGlass, marginPerGlass, weeklyKg, paybackDays, foodCostPct } from "./calc.js";

// Public list prices (Rs). Model A is quoted at list so there is room to negotiate.
export const MACHINE_PRICE = { A: 75000, B: 60000 };
export const ORANGE_PRICE_PER_KG = 125;

const BLANK = { cost: null, margin: null, weeklyKg: null, payback: null, foodPct: null, weeklyOrangeSpend: null };

export function render({ glassesPerDay, glassPrice, model = "A", glassMl, yieldLPerKg }) {
  const finite = (x) => typeof x === "number" && Number.isFinite(x);
  if (!finite(glassesPerDay) || !finite(glassPrice) || glassesPerDay < 0 || glassPrice < 0) {
    return { valid: false, ...BLANK, warning: "Enter glasses per day and glass price as positive numbers." };
  }
  const opts = { glassMl, yieldLPerKg };
  Object.keys(opts).forEach((k) => opts[k] === undefined && delete opts[k]);
  let cost;
  try {
    cost = costPerGlass(opts);
  } catch {
    return { valid: false, ...BLANK, warning: "Juice yield per kg must be above zero." };
  }
  const margin = marginPerGlass({ glassPrice, ...opts });
  const kg = weeklyKg({ glassesPerDay, ...opts });
  const payback = paybackDays({ machinePrice: MACHINE_PRICE[model], glassesPerDay, glassPrice, ...opts });
  return {
    valid: true,
    cost,
    margin,
    weeklyKg: kg,
    payback,
    foodPct: foodCostPct({ glassPrice, ...opts }),
    weeklyOrangeSpend: Math.round(kg * ORANGE_PRICE_PER_KG),
    warning: margin <= 0 ? "At this glass price the oranges cost more than the glass earns. Raise the price." : null,
  };
}
