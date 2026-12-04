// Figures for src/content/financial/paycheck-calculator.ts.
// Run: node tools/figures/paycheck-calculator.mts
// Uses the calculator's own functions (src/formulas/us-tax.ts); money is
// rounded to cents as the page shows it.
import {
  BRACKETS,
  STANDARD_DEDUCTION,
  SOCIAL_SECURITY_WAGE_BASE,
  SOCIAL_SECURITY_RATE,
  TAX_YEAR,
  annualFromHourly,
  federalIncomeTax,
  paycheck,
  socialSecurityTax,
  medicareTax,
  type FilingStatus,
  type PayFrequency,
  type PaycheckInput,
} from "../../src/formulas/us-tax.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, d = 2) => "$" + fmtNum(x, d);
const pct = (x: number) => `${+x.toFixed(2)}%`;
const show = (label: string, i: Partial<PaycheckInput> & { annualGross: number }) => {
  const full: PaycheckInput = { frequency: "biweekly", status: "single", retirementPct: 0, otherPreTaxPerPeriod: 0, stateRatePct: 0, ...i };
  const r = paycheck(full);
  const line = (k: string, a: typeof r.annual) =>
    `${k}: gross ${m(a.gross)} | 401k ${m(a.retirement)} | other ${m(a.otherPreTax)} | fed ${m(a.federal)} | SS ${m(a.socialSecurity)} | Medicare ${m(a.medicare)} (addl ${m(a.additionalMedicare)}) | state ${m(a.state)} | net ${m(a.net)}`;
  console.log(`-- ${label} [${full.status}, ${full.frequency}, 401k ${full.retirementPct}%, other/period ${full.otherPreTaxPerPeriod}, state ${full.stateRatePct}%]`);
  console.log("  " + line("year", r.annual));
  if (r.periods > 1) console.log("  " + line("period", r.perPeriod));
  console.log(
    `  incomeTaxWages ${m(r.incomeTaxWages)} ficaWages ${m(r.ficaWages)} stdDed ${m(r.standardDeduction, 0)} taxable ${m(r.taxableIncome)} | effective ${pct(r.effectiveRatePct)} fedEffective ${pct(r.effectiveFederalPct)} | marginal fed ${pct(r.marginalFederalPct)} combined ${pct(r.marginalCombinedPct)}${r.retirementCapped ? ` | 401k CAPPED at ${m(r.retirementLimit, 0)} (asked ${m(r.retirementRequested)})` : ""}`,
  );
  return r;
};

console.log("== Defaults: $75,000 salary, biweekly, single, 5% 401(k), $0 other, 4% state");
show("default", { annualGross: 75000, retirementPct: 5, stateRatePct: 4 });

console.log(`\n== Brackets and standard deductions (${TAX_YEAR})`);
for (const s of ["single", "mfj", "hoh"] as FilingStatus[]) {
  console.log(`${s}: std ded ${m(STANDARD_DEDUCTION[s], 0)}`);
  const b = BRACKETS[s];
  b.forEach((br, i) => {
    const top = b[i + 1]?.from;
    console.log(`  ${br.rate * 100}%: ${m(br.from, 0)} - ${top ? m(top, 0) : "and up"}  | tax at top ${top ? m(federalIncomeTax(top, s)) : "-"}`);
  });
}

console.log("\n== Worked example: $60,000, single, biweekly, 6% 401(k), $100/paycheck health, 5% state");
show("worked", { annualGross: 60000, retirementPct: 6, otherPreTaxPerPeriod: 100, stateRatePct: 5 });

console.log("\n== Salary table, single and MFJ, biweekly, no 401(k), no state");
for (const g of [30000, 50000, 75000, 100000, 150000, 200000, 300000]) {
  for (const s of ["single", "mfj"] as FilingStatus[]) show(`${g} ${s}`, { annualGross: g, status: s });
}

console.log("\n== Same $90,000 salary, three filing statuses, monthly, nothing else");
for (const s of ["single", "mfj", "hoh"] as FilingStatus[]) show(`90000 ${s}`, { annualGross: 90000, status: s, frequency: "monthly" });

console.log("\n== Frequencies for the default");
for (const fq of ["weekly", "biweekly", "semimonthly", "monthly", "annual"] as PayFrequency[])
  show(`default ${fq}`, { annualGross: 75000, retirementPct: 5, stateRatePct: 4, frequency: fq });

console.log("\n== Hourly: $22/hr x 40 hrs");
console.log(`annual ${m(annualFromHourly(22, 40))}`);
show("hourly 22x40 weekly", { annualGross: annualFromHourly(22, 40), frequency: "weekly" });

console.log("\n== 401(k) effect: $75,000 single, 0% vs 10%, no state");
const k0 = show("0%", { annualGross: 75000 });
const k10 = show("10%", { annualGross: 75000, retirementPct: 10 });
console.log(`net drop per year ${m(k0.annual.net - k10.annual.net)} for ${m(k10.annual.retirement)} saved; fed saving ${m(k0.annual.federal - k10.annual.federal)}; FICA change ${m(k0.annual.socialSecurity + k0.annual.medicare - k10.annual.socialSecurity - k10.annual.medicare)}`);

console.log("\n== Section 125 vs after-tax: $75,000 single, $200/paycheck biweekly");
const h0 = show("no deduction", { annualGross: 75000 });
const h1 = show("$200 pre-tax", { annualGross: 75000, otherPreTaxPerPeriod: 200 });
console.log(`premiums/yr ${m(h1.annual.otherPreTax)}; net drop ${m(h0.annual.net - h1.annual.net)}; tax saved ${m(h1.annual.otherPreTax - (h0.annual.net - h1.annual.net))} (fed ${m(h0.annual.federal - h1.annual.federal)}, FICA ${m(h0.annual.socialSecurity + h0.annual.medicare - h1.annual.socialSecurity - h1.annual.medicare)})`);

console.log("\n== Social Security wage base and Additional Medicare Tax");
console.log(`wage base ${m(SOCIAL_SECURITY_WAGE_BASE, 0)}; max SS ${m(socialSecurityTax(1e9))} (= base x ${SOCIAL_SECURITY_RATE})`);
for (const w of [SOCIAL_SECURITY_WAGE_BASE, 200000, 250000, 400000]) {
  const md = medicareTax(w);
  console.log(`wages ${m(w, 0)}: SS ${m(socialSecurityTax(w))} Medicare ${m(md.base)} + addl ${m(md.additional)} = ${m(md.base + md.additional)}`);
}
show("250k single", { annualGross: 250000 });
show("250k mfj", { annualGross: 250000, status: "mfj" });

console.log("\n== Below the standard deduction");
show("15000 single", { annualGross: 15000 });

console.log("\n== 401(k) cap");
show("200k 15% under 50", { annualGross: 200000, retirementPct: 15 });
show("200k 15% 50+", { annualGross: 200000, retirementPct: 15, catchUp: "50plus" });
show("200k 20% 60-63", { annualGross: 200000, retirementPct: 20, catchUp: "60to63" });

console.log("\n== Figures quoted in prose");
const t = federalIncomeTax(58900, "single");
{
  const [b1, b2, b3] = BRACKETS.single;
  const p1 = b2.from, p2 = b3.from - b2.from, p3 = 58900 - b3.from;
  console.log(`taxable $58,900 single: 10% x ${m(p1, 0)} = ${m(0.1 * p1)}, 12% x ${m(p2, 0)} = ${m(0.12 * p2)}, 22% x ${m(p3, 0)} = ${m(0.22 * p3)}; total ${m(t)}; average ${pct((t / 58900) * 100)} of taxable`);
  void b1;
}
for (const w of [SOCIAL_SECURITY_WAGE_BASE, 200000, 250000, 400000]) {
  const md = medicareTax(w);
  console.log(`FICA total at ${m(w, 0)}: ${m(socialSecurityTax(w) + md.base + md.additional)}`);
}
const wk = paycheck({ annualGross: 60000, frequency: "biweekly", status: "single", retirementPct: 6, otherPreTaxPerPeriod: 100, stateRatePct: 5 });
console.log(`worked: 12% band amount ${m(wk.taxableIncome - BRACKETS.single[1].from)}; state base ${m(wk.incomeTaxWages)}`);
console.log(`15% of $200,000 = ${m(0.15 * 200000)}`);
