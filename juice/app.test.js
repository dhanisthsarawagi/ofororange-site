import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "./app.js";
import { waLink } from "./config.js";

test("model A payback at list price", () =>
  assert.equal(render({ glassesPerDay: 20, glassPrice: 199, model: "A" }).payback, 30));
test("model B payback", () =>
  assert.equal(render({ glassesPerDay: 20, glassPrice: 199, model: "B" }).payback, 25));
test("price below cost warns and has no payback", () => {
  const r = render({ glassesPerDay: 20, glassPrice: 40, model: "A" });
  assert.ok(r.warning && r.warning.length > 0);
  assert.equal(r.payback, null);
});
test("non-numeric glasses/day is invalid", () => {
  const r = render({ glassesPerDay: "x", glassPrice: 199, model: "A" });
  assert.equal(r.valid, false);
  assert.equal(r.payback, null);
});
test("zero glasses/day gives no payback and no NaN", () => {
  const r = render({ glassesPerDay: 0, glassPrice: 199, model: "A" });
  assert.equal(r.payback, null);
  assert.ok(!Object.values(r).some((v) => typeof v === "number" && Number.isNaN(v)));
});
test("negative input is invalid", () =>
  assert.equal(render({ glassesPerDay: -5, glassPrice: 199, model: "A" }).valid, false));
test("zero yield is rejected, not Infinity", () => {
  const r = render({ glassesPerDay: 20, glassPrice: 199, model: "A", yieldLPerKg: 0 });
  assert.equal(r.valid, false);
  assert.ok(r.warning);
});
test("waLink encodes the message", () =>
  assert.equal(waLink("hi there"), "https://wa.me/918490926644?text=hi%20there"));
