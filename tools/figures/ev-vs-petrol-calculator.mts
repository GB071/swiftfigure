// Figures for src/content/financial/ev-vs-petrol-calculator.ts.
// Run: node tools/figures/ev-vs-petrol-calculator.mts
// Uses the calculator's own functions. Every price is an EXAMPLE, not a
// market price: GBP 1.40 per liter and GBP 0.25 per kWh (UK), $3.50 per
// gallon and $0.17 per kWh (US), EUR 1.75 per liter and EUR 0.30 per kWh (EU).
import {
  costOverTime,
  evRunningCost,
  evToKWhPer100,
  fuelFromLPer100,
  fuelToLPer100,
  MILE_KM,
  pricePerLiter,
  UK_GALLON_L,
  US_GALLON_L,
  type EvInput,
} from "../../src/formulas/ev-running-cost.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, s: string) => (x < 0 ? "-" : "") + s + fmtNum(Math.abs(x), 2);
const show = (label: string, i: EvInput, s: string) => {
  const r = evRunningCost(i);
  const per = i.units === "metric" ? "km" : "mile";
  console.log(
    `${label}: fuel ${fmtNum(r.fuelVolume, 1)} ${i.units === "us" ? "gal" : "L"} (${fmtNum(r.fuelLiters, 1)} L) = ${m(r.fuelYear, s)}/yr ${m(r.fuelMonth, s)}/mo ${m(r.fuelPerDistance, s)}/${per} (${m(r.fuelPerDistance * 100, s)}/100) | car ${fmtNum(r.carKWh, 1)} kWh, bought ${fmtNum(r.boughtKWh, 1)} kWh (home ${fmtNum(r.homeKWh, 1)}, public ${fmtNum(r.publicKWh, 1)}) at avg ${m(r.blendedPrice, s)}/kWh (${fmtNum(r.blendedPrice, 4)}) = ${m(r.evYear, s)}/yr ${m(r.evMonth, s)}/mo ${m(r.evPerDistance, s)}/${per} (${m(r.evPerDistance * 100, s)}/100) | SAVING ${m(r.saving, s)}/yr ${m(r.savingMonth, s)}/mo`,
  );
  return r;
};

console.log("== Units");
console.log(`UK gallon ${UK_GALLON_L} L | US gallon ${US_GALLON_L} L | mile ${MILE_KM} km | UK/US gallon ratio ${fmtNum(UK_GALLON_L / US_GALLON_L, 4)}`);
console.log(`L/100 km = ${fmtNum((100 * UK_GALLON_L) / MILE_KM, 3)} / UK mpg = ${fmtNum((100 * US_GALLON_L) / MILE_KM, 3)} / US mpg`);
for (const mpg of [30, 40, 45, 50, 60]) {
  const l = fuelToLPer100(mpg, "uk");
  console.log(`${mpg} mpg UK = ${fmtNum(fuelFromLPer100(l, "us"), 1)} mpg US = ${fmtNum(l, 2)} L/100 km`);
}
for (const mpg of [25, 30, 35, 40]) console.log(`${mpg} mpg US = ${fmtNum(fuelToLPer100(mpg, "us"), 2)} L/100 km`);
for (const mk of [3, 3.5, 4, 4.5]) console.log(`${mk} miles/kWh = ${fmtNum(evToKWhPer100(mk, "uk"), 2)} kWh/100 km`);
console.log(`price: 1.40 per liter = ${fmtNum(1.4 * US_GALLON_L, 2)} per US gallon = ${fmtNum(1.4 * UK_GALLON_L, 2)} per UK gallon; $3.50 per US gallon = ${fmtNum(pricePerLiter(3.5, "us"), 3)} per liter`);

const uk: EvInput = { units: "uk", distance: 8000, fuelEfficiency: 45, fuelPrice: 1.4, evEfficiency: 3.5, homePrice: 0.25, homeShare: 100, publicPrice: 0.7, lossPercent: 10 };
const us: EvInput = { units: "us", distance: 12000, fuelEfficiency: 30, fuelPrice: 3.5, evEfficiency: 3.5, homePrice: 0.17, homeShare: 100, publicPrice: 0.5, lossPercent: 10 };
const eu: EvInput = { units: "metric", distance: 15000, fuelEfficiency: 6, fuelPrice: 1.75, evEfficiency: 17, homePrice: 0.3, homeShare: 100, publicPrice: 0.6, lossPercent: 10 };

console.log("\n== Default (UK units)");
const d = show("default", uk, "GBP ");
console.log(`UK gallons ${fmtNum(8000 / 45, 1)}; cost per mile check ${fmtNum(0.25 / 3.5 / 0.9, 4)}`);
console.log(`break-even electricity price (all charging) ${fmtNum(d.fuelYear / d.boughtKWh, 4)} per kWh`);
for (const row of costOverTime(d, 10)) console.log(`year ${row.year}: fuel ${m(row.fuel, "GBP ")} ev ${m(row.ev, "GBP ")} saving ${m(row.saving, "GBP ")}`);

console.log("\n== UK with public charging");
show("UK 70% home, public 0.70", { ...uk, homeShare: 70 }, "GBP ");
show("UK 50% home, public 0.70", { ...uk, homeShare: 50 }, "GBP ");
show("UK 0% home (all public 0.70)", { ...uk, homeShare: 0 }, "GBP ");

console.log("\n== Charging losses on the default");
for (const l of [0, 5, 10, 15, 20]) show(`loss ${l}%`, { ...uk, lossPercent: l }, "GBP ");

console.log("\n== Default at other home electricity prices");
for (const p of [0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4]) show(`home ${p}`, { ...uk, homePrice: p }, "GBP ");

console.log("\n== US example");
const u = show("US", us, "$");
console.log(`US break-even electricity price ${fmtNum(u.fuelYear / u.boughtKWh, 4)}`);
show("US 80% home, public $0.50", { ...us, homeShare: 80 }, "$");

console.log("\n== EU example");
const e = show("EU", eu, "EUR ");
console.log(`EU break-even electricity price ${fmtNum(e.fuelYear / e.boughtKWh, 4)}`);
show("EU 60% home, public 0.60", { ...eu, homeShare: 60 }, "EUR ");

console.log("\n== Mixing up UK and US mpg (45 mpg car, 1.40 per liter)");
const right = evRunningCost(uk);
const wrong = evRunningCost({ ...uk, units: "us", fuelPrice: 1.4 * US_GALLON_L });
console.log(`as UK mpg ${m(right.fuelYear, "GBP ")} | wrongly as US mpg ${m(wrong.fuelYear, "GBP ")} | understated by ${m(right.fuelYear - wrong.fuelYear, "GBP ")} (${fmtNum((1 - wrong.fuelYear / right.fuelYear) * 100, 1)}%)`);

console.log("\n== Same car in all three unit systems (converted exactly)");
show("uk", uk, "GBP ");
show("us", { ...uk, units: "us", distance: 8000, fuelEfficiency: fuelFromLPer100(fuelToLPer100(45, "uk"), "us"), fuelPrice: 1.4 * US_GALLON_L }, "GBP ");
show("metric", { ...uk, units: "metric", distance: 8000 * MILE_KM, fuelEfficiency: fuelToLPer100(45, "uk"), evEfficiency: evToKWhPer100(3.5, "uk") }, "GBP ");
