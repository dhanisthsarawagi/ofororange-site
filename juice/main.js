import { render } from "./app.js";
import { waLink } from "./config.js";

const $ = (id) => document.getElementById(id);
const num = (v) => (String(v).trim() === "" ? NaN : Number(String(v).replace(/[,₹\s]/g, "")));
const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
let last = null;

function update() {
  const model = document.querySelector('input[name="model"]:checked').value;
  const inputs = { glassesPerDay: num($("gpd").value), glassPrice: num($("gp").value), model };
  const r = render(inputs);
  const warn = $("warn");
  if (r.valid) {
    last = r;
    $("o-cost").textContent = inr(r.cost);
    $("o-margin").textContent = r.margin >= 0 ? inr(r.margin) : "Below cost";
    $("o-pct").textContent = r.foodPct + "%";
    $("o-kg").textContent = r.weeklyKg + " kg";
    $("o-pay").textContent = r.payback === null ? "n/a" : r.payback + " days";
    const plan = model === "A" ? "Plan A" : "Plan B";
    $("calc-wa").href = waLink(
      `Hi, I ran the O for Orange juice calculator: ${inputs.glassesPerDay} glasses/day at ${inr(inputs.glassPrice)}, ${plan}. Payback about ${r.payback ?? "n/a"} days. I'd like a demo.`
    );
  }
  warn.hidden = !r.warning;
  warn.textContent = r.warning || "";
}

document.querySelectorAll("[data-wa]").forEach((a) => (a.href = waLink(a.dataset.wa)));
["gpd", "gp"].forEach((id) => $(id).addEventListener("input", update));
document.querySelectorAll('input[name="model"]').forEach((r) => r.addEventListener("change", update));
update();
