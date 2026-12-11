// Figures for src/content/business/business-loan-calculator.ts.
// Run: node tools/figures/business-loan-calculator.mts
// Uses the calculator's own functions. Amounts, rates and fees are EXAMPLES.
import {
  businessLoan,
  businessLoanSchedule,
  FREQUENCIES,
  type BusinessLoanInput,
} from "../../src/formulas/business-loan.ts";
import { fmtNum } from "../../src/lib/format.ts";

const m = (x: number, s = "$") => (x < 0 ? "-" : "") + s + fmtNum(Math.abs(x), 2);
const base: BusinessLoanInput = { amount: 100000, ratePct: 9, years: 5, frequency: "monthly", fee: 0, feeType: "percent", feePaid: "upfront" };

const show = (label: string, i: BusinessLoanInput, s = "$") => {
  const r = businessLoan(i);
  console.log(
    `${label}: ${m(i.amount, s)} at ${i.ratePct}% for ${fmtNum(i.years, 2)} y, ${i.frequency}, fee ${i.fee}${i.feeType === "percent" ? "%" : ""} ${i.feePaid} -> n ${r.n} | payment ${m(r.payment, s)} | fee ${m(r.fee, s)} | principal ${m(r.principal, s)} | received ${m(r.received, s)} | interest ${m(r.interest, s)} | total paid ${m(r.totalPaid, s)} | TOTAL COST ${m(r.totalCost, s)} | cost of borrowing ${m(r.costOfBorrowing, s)} | effective ${fmtNum(r.effectiveRatePct, 2)}% | UK/EU ${fmtNum(r.effectiveAnnualPct, 2)}%`,
  );
  return r;
};

console.log("== Default");
show("default", base);
console.log("\n== Default schedule");
for (const y of businessLoanSchedule(base))
  console.log(`year ${y.year}: principal ${m(y.principalPaid)} | interest ${m(y.interestPaid)} | balance ${m(Math.max(0, y.balance))}`);

console.log("\n== Fee 3% paid upfront vs added to the loan");
show("3% upfront", { ...base, fee: 3 });
show("3% financed", { ...base, fee: 3, feePaid: "financed" });
show("3% upfront, 2 y", { ...base, fee: 3, years: 2 });
show("3% upfront, 10 y", { ...base, fee: 3, years: 10 });

console.log("\n== Payment frequency (same loan)");
for (const fq of Object.keys(FREQUENCIES) as (keyof typeof FREQUENCIES)[]) show(fq, { ...base, frequency: fq });

console.log("\n== Short-term: 50,000 over 18 months at 12%, weekly, 2% fee upfront");
show("short weekly", { ...base, amount: 50000, ratePct: 12, years: 1.5, frequency: "weekly", fee: 2 });
show("short monthly", { ...base, amount: 50000, ratePct: 12, years: 1.5, fee: 2 });

console.log("\n== Equipment: 250,000 over 10 years at 7.5%, fee 2,500 added to the loan");
show("equipment", { ...base, amount: 250000, ratePct: 7.5, years: 10, fee: 2500, feeType: "amount", feePaid: "financed" });

console.log("\n== UK example: GBP 75,000 over 4 years at 8%, 1.5% arrangement fee upfront");
show("uk", { ...base, amount: 75000, ratePct: 8, years: 4, fee: 1.5 }, "GBP ");
console.log("\n== EUR example: EUR 40,000 over 3 years at 6.5%, no fee");
show("eur", { ...base, amount: 40000, ratePct: 6.5, years: 3 }, "EUR ");

console.log("\n== Rate table: 100,000 over 5 years, monthly");
for (const rate of [6, 8, 10, 12, 15, 20]) show(`${rate}%`, { ...base, ratePct: rate });
console.log("\n== Term table: 100,000 at 9%, monthly");
for (const y of [1, 2, 3, 5, 7, 10]) show(`${y} y`, { ...base, years: y });
