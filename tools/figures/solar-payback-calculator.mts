// Figures for src/content/financial/solar-payback-calculator.ts.
// Run: node tools/figures/solar-payback-calculator.mts
// Uses the calculator's own functions. Every price, cost and sun-hours value
// here is an EXAMPLE, not a market figure.
import { estimateGeneration, solarPayback, type SolarInput } from "../../src/formulas/solar.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, s = "$") => (x < 0 ? "-" : "") + s + fmtNum(Math.abs(x), 2);
const base: SolarInput = {
  systemCost: 12000,
  yearlyKwh: estimateGeneration(6, 4, 80),
  price: 0.25,
  selfUsePct: 50,
  exportPrice: 0.08,
  priceRisePct: 3,
  lossPct: 0.5,
  batteryCost: 0,
  batteryExtraPct: 0,
  grants: 0,
};

const show = (label: string, i: SolarInput, s = "$") => {
  const r = solarPayback(i);
  console.log(
    `${label}: cost ${m(i.systemCost, s)} + battery ${m(i.batteryCost, s)} - grants ${m(i.grants, s)} = net ${m(r.netCost, s)} | kWh ${fmtNum(i.yearlyKwh, 0)} | price ${i.price} | use ${i.selfUsePct}+${i.batteryExtraPct}% | export ${i.exportPrice} | rise ${i.priceRisePct}% | loss ${i.lossPct}%`,
  );
  console.log(
    `   first-year saving ${m(r.firstYearSaving, s)} | payback ${r.payback === null ? "over 25" : fmtNum(r.payback, 1)} years (year ${r.paybackYear}) | 25-yr savings ${m(r.totalSavings, s)} | gain ${m(r.profit, s)} | simple return ${r.simpleReturn === null ? "-" : fmtNum(r.simpleReturn, 1)}% (${r.yearlyReturn === null ? "-" : fmtNum(r.yearlyReturn, 1)}%/yr)`,
  );
  return r;
};

console.log("== Generation estimate");
console.log(`6 kW x 4 h x 365 x 80% = ${fmtNum(estimateGeneration(6, 4, 80), 0)} kWh`);
console.log(`4 kW x 3 h x 365 x 80% = ${fmtNum(estimateGeneration(4, 3, 80), 0)} kWh`);
console.log(`8 kW x 5 h x 365 x 80% = ${fmtNum(estimateGeneration(8, 5, 80), 0)} kWh`);

console.log("\n== Default");
const d = show("default", base);
const y1 = d.rows[0];
console.log(`   year 1: home ${m(y1.homeSaving)} (${fmtNum(y1.kwh * 0.5, 0)} kWh x 0.25) + export ${m(y1.exportIncome)} (${fmtNum(y1.kwh * 0.5, 0)} kWh x 0.08)`);
console.log("   year | kWh | price | saving | cumulative | net");
for (const r of d.rows.filter((r) => [1, 2, 5, 9, 10, 11, 15, 20, 25].includes(r.year)))
  console.log(`   ${r.year} | ${fmtNum(r.kwh, 0)} | ${fmtNum(r.price, 3)} | ${m(r.saving)} | ${m(r.cumulative)} | ${m(r.net)}`);

console.log("\n== Simple payback check (no price rise, no loss)");
show("flat", { ...base, priceRisePct: 0, lossPct: 0 });

console.log("\n== Share used at home");
for (const u of [30, 50, 70, 90]) show(`use ${u}%`, { ...base, selfUsePct: u });

console.log("\n== Price rise");
for (const p of [0, 3, 5]) show(`rise ${p}%`, { ...base, priceRisePct: p });

console.log("\n== Battery: +4,000 cost, +30 points home use");
show("battery", { ...base, batteryCost: 4000, batteryExtraPct: 30 });
show("battery 6000", { ...base, batteryCost: 6000, batteryExtraPct: 30 });

console.log("\n== Grant 2,000");
show("grant", { ...base, grants: 2000 });

console.log("\n== UK example: 4 kW, 2.7 h, GBP 7,000, 0.27/kWh, export 0.15, use 45%");
show("UK", { ...base, systemCost: 7000, yearlyKwh: estimateGeneration(4, 2.7, 80), price: 0.27, exportPrice: 0.15, selfUsePct: 45 }, "GBP ");
show("UK + battery GBP 3,500 +30", { ...base, systemCost: 7000, yearlyKwh: estimateGeneration(4, 2.7, 80), price: 0.27, exportPrice: 0.15, selfUsePct: 45, batteryCost: 3500, batteryExtraPct: 30 }, "GBP ");

console.log("\n== Euro example: 5 kW, 3.2 h, EUR 8,000, 0.30/kWh, export 0.07, use 40%");
show("EU", { ...base, systemCost: 8000, yearlyKwh: estimateGeneration(5, 3.2, 80), price: 0.3, exportPrice: 0.07, selfUsePct: 40 }, "EUR ");

console.log("\n== Never pays back in 25 years");
show("slow", { ...base, systemCost: 40000 });
