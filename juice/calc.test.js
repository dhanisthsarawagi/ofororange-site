import { test } from "node:test";
import assert from "node:assert/strict";
import { costPerGlass, marginPerGlass, weeklyKg, paybackDays, foodCostPct } from "./calc.js";

test("cost per glass at defaults", () => assert.equal(costPerGlass({}), 55.56));
test("margin per glass at 199", () => assert.equal(marginPerGlass({ glassPrice: 199 }), 143.44));
test("weekly kg for 20 glasses/day", () => assert.equal(weeklyKg({ glassesPerDay: 20 }), 62.22));
test("payback days", () =>
  assert.equal(paybackDays({ machinePrice: 70000, glassesPerDay: 20, glassPrice: 199 }), 25));
test("payback null when no sales", () =>
  assert.equal(paybackDays({ machinePrice: 70000, glassesPerDay: 0, glassPrice: 199 }), null));
test("payback null when price below cost", () =>
  assert.equal(paybackDays({ machinePrice: 70000, glassesPerDay: 20, glassPrice: 40 }), null));
test("zero yield throws", () => assert.throws(() => costPerGlass({ yieldLPerKg: 0 }), RangeError));
test("food cost pct", () => assert.equal(foodCostPct({ glassPrice: 199 }), 27.9));
test("food cost null for zero price", () => assert.equal(foodCostPct({ glassPrice: 0 }), null));
test("payback null for non-numeric input", () =>
  assert.equal(paybackDays({ machinePrice: "abc", glassesPerDay: 20, glassPrice: 199 }), null));
test("payback null for zero yield", () =>
  assert.equal(paybackDays({ machinePrice: 70000, glassesPerDay: 20, glassPrice: 199, yieldLPerKg: 0 }), null));
