// Figures for src/content/financial/heat-pump-calculator.ts.
// Run: node tools/figures/heat-pump-calculator.mts
// Uses the calculator's own functions. Prices are the Ofgem price cap
// averages (sourced in src/formulas/heat-pump.ts); gas use, boiler
// efficiency, SCOP and installation cost are EXAMPLES.
import { BUS_GRANT, heatPump, heatPumpOverTime, OFGEM_CAP, OFGEM_CAP_PREVIOUS, type HeatPumpInput } from "../../src/formulas/heat-pump.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, s = "GBP ") => (x < 0 ? "-" : "") + s + fmtNum(Math.abs(x), 2);
const base: HeatPumpInput = {
  gasKwh: 12000,
  gasPrice: OFGEM_CAP.gasPerKwh,
  electricityPrice: OFGEM_CAP.electricityPerKwh,
  boilerEfficiency: 85,
  scop: 3,
  disconnectGas: false,
  gasStandingPerDay: OFGEM_CAP.gasStandingPerDay,
  installCost: 0,
  grant: 0,
};
const show = (label: string, i: HeatPumpInput, s = "GBP ") => {
  const r = heatPump(i);
  console.log(
    `${label}: gas ${fmtNum(i.gasKwh)} kWh @ ${i.gasPrice} | elec ${i.electricityPrice} | eff ${i.boilerEfficiency}% | SCOP ${i.scop} | disconnect ${i.disconnectGas} | install ${i.installCost} grant ${i.grant}`,
  );
  console.log(
    `   heat ${fmtNum(r.heatKwh)} kWh | HP elec ${fmtNum(r.heatPumpKwh, 1)} kWh | gas units ${m(r.gasUnitCost, s)} | standing saved ${m(r.standingSaved, s)} | NOW ${m(r.costNow, s)} | HP ${m(r.costHeatPump, s)} | SAVING ${m(r.saving, s)} | net install ${m(r.netInstall, s)} | payback ${r.payback === null ? "none" : fmtNum(r.payback, 1) + " yrs"} | break-even elec ${s}${fmtNum(r.breakEvenElectricity, 4)}/kWh`,
  );
  return r;
};

console.log("== Prices");
console.log(`Ofgem ${OFGEM_CAP.period}: elec ${OFGEM_CAP.electricityPerKwh}, gas ${OFGEM_CAP.gasPerKwh}, gas standing ${OFGEM_CAP.gasStandingPerDay}/day = ${m(OFGEM_CAP.gasStandingPerDay * 365)}/yr; ratio ${fmtNum(OFGEM_CAP.electricityPerKwh / OFGEM_CAP.gasPerKwh, 2)}`);
console.log(`Ofgem ${OFGEM_CAP_PREVIOUS.period}: elec ${OFGEM_CAP_PREVIOUS.electricityPerKwh}, gas ${OFGEM_CAP_PREVIOUS.gasPerKwh}; ratio ${fmtNum(OFGEM_CAP_PREVIOUS.electricityPerKwh / OFGEM_CAP_PREVIOUS.gasPerKwh, 2)}`);
console.log(`BUS: ${JSON.stringify(BUS_GRANT)}`);
console.log(`Break-even ratio SCOP / efficiency: 3/0.85 = ${fmtNum(3 / 0.85, 2)} | 2.5/0.85 = ${fmtNum(2.5 / 0.85, 2)} | 3.5/0.85 = ${fmtNum(3.5 / 0.85, 2)} | 3/0.9 = ${fmtNum(3 / 0.9, 2)}`);

console.log("\n== Default");
show("default", base);

console.log("\n== Gas disconnected");
show("disconnect", { ...base, disconnectGas: true });

console.log("\n== SCOP table (default otherwise; and disconnected)");
for (const scop of [2, 2.5, 3, 3.5, 4]) {
  const a = heatPump({ ...base, scop });
  const b = heatPump({ ...base, scop, disconnectGas: true });
  console.log(`SCOP ${scop}: HP kWh ${fmtNum(a.heatPumpKwh)} | HP cost ${m(a.costHeatPump)} | saving keep gas ${m(a.saving)} | saving disconnected ${m(b.saving)}`);
}

console.log("\n== Boiler efficiency (SCOP 3)");
for (const eff of [70, 80, 85, 90]) show(`eff ${eff}`, { ...base, boilerEfficiency: eff });

console.log("\n== Previous cap period");
show("Oct-Dec 2026 prices", { ...base, gasPrice: OFGEM_CAP_PREVIOUS.gasPerKwh, electricityPrice: OFGEM_CAP_PREVIOUS.electricityPerKwh });
show("Oct-Dec 2026 prices disconnected", { ...base, gasPrice: OFGEM_CAP_PREVIOUS.gasPerKwh, electricityPrice: OFGEM_CAP_PREVIOUS.electricityPerKwh, disconnectGas: true, gasStandingPerDay: OFGEM_CAP_PREVIOUS.gasStandingPerDay });

console.log("\n== Payback example: example quote GBP 13,000 less BUS 7,500, SCOP 3.5, disconnected");
const pb: HeatPumpInput = { ...base, scop: 3.5, disconnectGas: true, installCost: 13000, grant: BUS_GRANT.airOrGroundSource };
show("payback", pb);
for (const row of heatPumpOverTime(pb)) console.log(`  year ${row.year}: boiler ${m(row.boiler)} | HP ${m(row.heatPump)} | diff ${m(row.difference)}`);
show("payback keep gas", { ...pb, disconnectGas: false });

console.log("\n== Larger home: 18,000 kWh, SCOP 3.5, disconnected");
show("large", { ...base, gasKwh: 18000, scop: 3.5, disconnectGas: true });

console.log("\n== Default over time (no install cost)");
for (const row of heatPumpOverTime(base).filter((r) => [0, 1, 5, 10, 15].includes(r.year))) console.log(`  year ${row.year}: boiler ${m(row.boiler)} | HP ${m(row.heatPump)} | diff ${m(row.difference)}`);

console.log("\n== Euro example (EXAMPLE prices EUR 0.12 gas, EUR 0.30 elec), SCOP 3, eff 85");
show("euro", { ...base, gasPrice: 0.12, electricityPrice: 0.3 }, "EUR ");
