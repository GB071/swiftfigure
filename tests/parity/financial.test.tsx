import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { cleanup } from "@testing-library/react";
import { centsToWhole, expectParity, legacyDriver, reactDriver, type Case, type Step } from "./harness";
import LoanCalculator from "@/calculators/financial/loan-calculator";
import InvestmentCalculator from "@/calculators/financial/investment-calculator";
import CarLoanCalculator from "@/calculators/financial/car-loan-calculator";
import PersonalLoanCalculator from "@/calculators/financial/personal-loan-calculator";
import MortgageCalculator from "@/calculators/financial/mortgage-calculator";
import CdCalculator from "@/calculators/financial/cd-calculator";
import SavingsCalculator from "@/calculators/financial/savings-calculator";
import CompoundInterestCalculator from "@/calculators/financial/compound-interest-calculator";
import MutualFundCalculator from "@/calculators/financial/mutual-fund-calculator";
import RetirementCalculator from "@/calculators/financial/retirement-calculator";

const LUMPSUM = { click: '[data-mode="lumpsum"]' };
const MONTHLY = { click: '[data-mode="sip"]', react: '[data-mode="monthly"]' };

/**
 * Deliberate departures from an old page that shared a bug (fixed
 * 2026-12-01; see tests/verify/finance-math.test.tsx). For each case the old
 * page must still show the old output in `old` (documenting the bug), the
 * new component must show `fixed`, and every output in `same` must still
 * match the old page exactly.
 */
type ChangeCase = { name: string; steps: Step[]; old: Record<string, string>; fixed: Record<string, string> };
function expectDeliberateChange(opts: { legacy: string; Component: ComponentType; same: string[]; cases: ChangeCase[] }) {
  const run = (d: { set(s: string, v: string): void; click(s: string): void }, steps: Step[], react: boolean) => {
    for (const st of steps) {
      if ("set" in st) d.set(st.set, st.value);
      else d.click(react && st.react ? st.react : st.click);
    }
  };
  // The old pages wrote negative money as "$-50"; the new site writes "-$50".
  const sign = (t: string) => t.replace(/\$-(?=\d)/g, "-$");
  for (const c of opts.cases) {
    const old = legacyDriver(opts.legacy);
    run(old, c.steps, false);
    const oldSame = opts.same.map((o) => sign(old.text(o)));
    for (const [o, v] of Object.entries(c.old)) expect(sign(old.text(o)), `${c.name}: old ${o}`).toBe(v);
    old.window.close();
    const neu = reactDriver(opts.Component);
    run(neu, c.steps, true);
    expect(opts.same.map((o, i) => centsToWhole(neu.text(o), oldSame[i])), `${c.name}: unchanged outputs`).toEqual(oldSame);
    for (const [o, v] of Object.entries(c.fixed)) expect(neu.text(o), `${c.name}: new ${o}`).toBe(v);
  }
}

const DASHES = { emi: "-", interest: "-", total: "-" };

const loanCases = (amounts: string[], rates: string[], terms: string[]): Case[] =>
  amounts.flatMap((a) =>
    rates.flatMap((r) =>
      terms.map((t) => ({
        steps: [
          { set: "amount", value: a },
          { set: "rate", value: r },
          { set: "tenure", value: t },
        ],
      })),
    ),
  );

describe("financial parity", () => {
  it("loan calculator matches emi-calculator.html", () => {
    expectParity({
      legacy: "financial/emi-calculator.html",
      Component: LoanCalculator,
      outputs: ["emi-value", "principal-value", "interest-value", "total-value"],
      cases: [
        ...loanCases(["25000", "250000", "1234567"], ["0", "3.5", "7.25", "19.9"], ["1", "5", "30"]),
        // Edge cases set every input: the new defaults differ from the old ones.
        // "empty amount" and "empty term" are in the deliberate-change test below.
        { name: "empty rate", steps: [{ set: "amount", value: "50000" }, { set: "rate", value: "" }, { set: "tenure", value: "4" }] },
      ],
    });
  });

  // The old page showed a $0 payment for no amount, and a total interest of
  // minus the loan amount for no term. The new page shows dashes and a notice.
  it("loan calculator: no amount or no term shows dashes (old page bug)", () => {
    expectDeliberateChange({
      legacy: "financial/emi-calculator.html",
      Component: LoanCalculator,
      same: ["principal-value"],
      cases: [
        {
          name: "empty amount",
          steps: [{ set: "amount", value: "" }, { set: "rate", value: "5" }, { set: "tenure", value: "10" }],
          old: { "emi-value": "$0", "interest-value": "$0", "total-value": "$0" },
          fixed: { "emi-value": "-", "interest-value": "-", "total-value": "-" },
        },
        {
          name: "empty term",
          steps: [{ set: "amount", value: "50000" }, { set: "rate", value: "5" }, { set: "tenure", value: "" }],
          old: { "emi-value": "$0", "interest-value": "-$50,000", "total-value": "$0" },
          fixed: { "emi-value": "-", "interest-value": "-", "total-value": "-" },
        },
      ],
    });
  });

  it("investment calculator matches sip-calculator.html", () => {
    const outputs = ["fvLabel", "fv", "invested", "returns", "total"];
    const cases: Case[] = [];
    for (const amount of ["500", "2500", "10000"])
      for (const rate of ["0", "6", "12.5"])
        for (const years of ["1", "10", "40"])
          for (const stepup of ["0", "5", "10"])
            cases.push({
              steps: [MONTHLY, { set: "amount", value: amount }, { set: "rate", value: rate }, { set: "years", value: years }, { set: "stepup", value: stepup }],
            });
    for (const lump of ["0", "10000", "750000"])
      for (const rate of ["0", "7", "15"])
        for (const years of ["1", "25"])
          cases.push({ steps: [LUMPSUM, { set: "lump", value: lump }, { set: "rate", value: rate }, { set: "years", value: years }] });
    // Switching back keeps the monthly inputs.
    cases.push({
      name: "monthly -> lump -> monthly",
      steps: [MONTHLY, { set: "amount", value: "800" }, { set: "rate", value: "8" }, { set: "years", value: "20" }, { set: "stepup", value: "3" }, LUMPSUM, MONTHLY],
    });
    expectParity({ legacy: "financial/sip-calculator.html", Component: InvestmentCalculator, outputs, cases });
  });
});

/* ------------------------------------------------ ported group: loans */

const LOAN_OUTPUTS = ["emi", "principal", "interest", "total"];
// "empty amount" and "empty term" are in loanFixedEdges: the old pages showed
// a $0 payment and a negative interest there; the new pages show dashes.
const loanEdges: Case[] = [
  { name: "empty rate", steps: [{ set: "amount", value: "20000" }, { set: "rate", value: "" }, { set: "tenure", value: "4" }] },
  { name: "zero rate", steps: [{ set: "amount", value: "12345" }, { set: "rate", value: "0" }, { set: "tenure", value: "3" }] },
  { name: "fractional term", steps: [{ set: "amount", value: "18000" }, { set: "rate", value: "6.25" }, { set: "tenure", value: "2.5" }] },
  { name: "very large", steps: [{ set: "amount", value: "987654321" }, { set: "rate", value: "29.95" }, { set: "tenure", value: "40" }] },
];

const loanFixedEdges: ChangeCase[] = [
  {
    name: "empty amount",
    steps: [{ set: "amount", value: "" }, { set: "rate", value: "5" }, { set: "tenure", value: "4" }],
    old: { emi: "$0", interest: "$0", total: "$0" },
    fixed: DASHES,
  },
  {
    name: "empty term",
    steps: [{ set: "amount", value: "20000" }, { set: "rate", value: "5" }, { set: "tenure", value: "" }],
    old: { emi: "$0", interest: "-$20,000", total: "$0" },
    fixed: DASHES,
  },
];

describe("financial parity: loans", { timeout: 120_000 }, () => {
  it("car, personal and mortgage: no amount or no term shows dashes (old page bug)", () => {
    // Car: the amount financed also shows a dash (2026-12-10: it is computed from price, tax, fees and trade-in).
    expectDeliberateChange({ legacy: "financial/car-loan-calculator.html", Component: CarLoanCalculator, same: [], cases: loanFixedEdges });
    expectDeliberateChange({ legacy: "financial/personal-loan-calculator.html", Component: PersonalLoanCalculator, same: ["principal"], cases: loanFixedEdges });
    expectDeliberateChange({ legacy: "financial/home-loan-calculator.html", Component: MortgageCalculator, same: ["principal"], cases: loanFixedEdges });
  });

  it("car loan matches car-loan-calculator.html", () => {
    expectParity({
      legacy: "financial/car-loan-calculator.html",
      Component: CarLoanCalculator,
      outputs: LOAN_OUTPUTS,
      cases: [...loanCases(["5000", "25000", "61250.5"], ["1", "7", "9.45", "19.95"], ["1", "5", "8"]), ...loanEdges],
    });
  });

  it("personal loan matches personal-loan-calculator.html", () => {
    expectParity({
      legacy: "financial/personal-loan-calculator.html",
      Component: PersonalLoanCalculator,
      outputs: LOAN_OUTPUTS,
      cases: [...loanCases(["1000", "10000", "73500"], ["1", "12", "17.65", "30"], ["1", "3", "7"]), ...loanEdges],
    });
  });

  it("mortgage summary matches home-loan-calculator.html", () => {
    expectParity({
      legacy: "financial/home-loan-calculator.html",
      Component: MortgageCalculator,
      outputs: LOAN_OUTPUTS,
      cases: [...loanCases(["150000", "300000", "1250000"], ["2.75", "6.5", "8.05", "15"], ["10", "25", "30"]), ...loanEdges],
    });
  });

  // The static page's script fills `#schedule tbody`, but the page has no
  // such table (the script throws there, after writing the summary). To
  // compare the schedule, run the old script against a copy of the page with
  // an empty table injected.
  describe("mortgage schedule", () => {
    const FIXTURE = "financial/.home-loan-schedule.tmp.html"; // inside tests/legacy-site
    // The old static pages, kept only as parity-test fixtures.
const ROOT = path.resolve(import.meta.dirname, "../legacy-site");
    beforeAll(() => {
      const html = fs.readFileSync(path.join(ROOT, "financial/home-loan-calculator.html"), "utf8");
      const marker = '<div class="page-body">';
      if (!html.includes(marker)) throw new Error("home-loan page layout changed");
      fs.writeFileSync(path.join(ROOT, FIXTURE), html.replace(marker, '<table id="schedule"><tbody></tbody></table>' + marker));
    });
    afterAll(() => fs.rmSync(path.join(ROOT, FIXTURE), { force: true }));

    const scheduleRun = (years: number, amounts: string[], rates: string[]) => {
      const rows = Array.from({ length: Math.floor(years) }, (_, k) => `#schedule tbody tr:nth-child(${k + 1})`);
      // For a fractional term the old page stopped the table after the last
      // whole year with a balance still owing; the new table adds the partial
      // final year (checked separately). Compare the whole years only.
      // Rows are compared one by one (the whole tbody's text runs the cells
      // together, so cents and the next year number cannot be told apart);
      // a whole-year term must also have no extra row.
      expectParity({
        legacy: FIXTURE,
        Component: MortgageCalculator,
        outputs: [...LOAN_OUTPUTS, ...rows],
        cases: amounts.flatMap((a) =>
          rates.map((r) => ({ steps: [{ set: "amount", value: a }, { set: "rate", value: r }, { set: "tenure", value: String(years) }] })),
        ),
      });
      if (Number.isInteger(years)) {
        cleanup();
        const d = reactDriver(MortgageCalculator);
        d.set("amount", amounts[0]);
        d.set("rate", rates[0]);
        d.set("tenure", String(years));
        expect(document.querySelectorAll("#schedule tbody tr").length, `${years} years: rows`).toBe(years);
        cleanup();
      }
    };

    it("row by row, 1 to 30 years", () => {
      for (const years of [1, 5, 15, 25, 30]) scheduleRun(years, ["150000", "300000", "1250000"], ["0", "3.5", "6.5", "12.05"]);
    });

    it("fractional and empty terms", () => {
      scheduleRun(2.5, ["300000"], ["6.5"]);
      // The partial third year of a 2.5-year term: it ends at a zero balance.
      const d = reactDriver(MortgageCalculator);
      d.set("amount", "300000");
      d.set("rate", "6.5");
      d.set("tenure", "2.5");
      expect(d.text("#schedule tbody tr:nth-child(3) td:nth-child(1)")).toBe("3");
      expect(d.text("#schedule tbody tr:nth-child(3) td:nth-child(4)")).toBe("$0.00");
      expect(() => d.text("#schedule tbody tr:nth-child(4)")).toThrow();

      // No term or no amount: the old page showed $0 and a negative interest;
      // the new page shows dashes. The schedule is unchanged (empty for no term).
      expectDeliberateChange({
        legacy: FIXTURE,
        Component: MortgageCalculator,
        same: ["principal", "#schedule tbody"],
        cases: [
          {
            name: "zero term",
            steps: [{ set: "amount", value: "300000" }, { set: "rate", value: "6.5" }, { set: "tenure", value: "0" }],
            old: { emi: "$0", interest: "-$300,000", total: "$0" },
            fixed: DASHES,
          },
          {
            name: "empty term",
            steps: [{ set: "amount", value: "300000" }, { set: "rate", value: "6.5" }, { set: "tenure", value: "" }],
            old: { emi: "$0", interest: "-$300,000", total: "$0" },
            fixed: DASHES,
          },
        ],
      });
      // With no amount the schedule has rows of zeros; compare them row by row.
      expectDeliberateChange({
        legacy: FIXTURE,
        Component: MortgageCalculator,
        same: ["principal", ...[1, 2, 3].map((k) => `#schedule tbody tr:nth-child(${k})`)],
        cases: [
          {
            name: "empty amount",
            steps: [{ set: "amount", value: "" }, { set: "rate", value: "6.5" }, { set: "tenure", value: "3" }],
            old: { emi: "$0", interest: "$0", total: "$0" },
            fixed: DASHES,
          },
        ],
      });
      expectParity({
        legacy: FIXTURE,
        Component: MortgageCalculator,
        outputs: [...LOAN_OUTPUTS, ...[1, 2, 3].map((k) => `#schedule tbody tr:nth-child(${k})`)],
        cases: [{ name: "empty rate", steps: [{ set: "amount", value: "300000" }, { set: "rate", value: "" }, { set: "tenure", value: "3" }] }],
      });
    });
  });
});

/* ------------------------------------------- ported group: deposits */

describe("financial parity: deposits and growth", { timeout: 120_000 }, () => {
  it("CD calculator matches fd-calculator.html", () => {
    const cases: Case[] = [];
    for (const amount of ["1000", "10000", "250000.5"])
      for (const rate of ["1", "4.5", "7", "15"])
        for (const years of ["0.5", "1", "5", "10"])
          for (const freq of ["4", "12", "2", "1"])
            cases.push({ steps: [{ set: "amount", value: amount }, { set: "rate", value: rate }, { set: "years", value: years }, { set: "freq", value: freq }] });
    cases.push(
      { name: "empty amount", steps: [{ set: "amount", value: "" }, { set: "rate", value: "5" }, { set: "years", value: "3" }, { set: "freq", value: "12" }] },
      { name: "empty rate", steps: [{ set: "amount", value: "10000" }, { set: "rate", value: "" }, { set: "years", value: "3" }, { set: "freq", value: "12" }] },
      { name: "empty years", steps: [{ set: "amount", value: "10000" }, { set: "rate", value: "5" }, { set: "years", value: "" }, { set: "freq", value: "1" }] },
      { name: "very large", steps: [{ set: "amount", value: "999999999" }, { set: "rate", value: "40" }, { set: "years", value: "30" }, { set: "freq", value: "2" }] },
    );
    expectParity({ legacy: "financial/fd-calculator.html", Component: CdCalculator, outputs: ["fv", "invested", "returns", "total"], cases });
  });

  it("savings calculator matches rd-calculator.html", () => {
    const cases: Case[] = [];
    for (const amount of ["10", "200", "1500", "9999.99"])
      for (const rate of ["0", "1", "5.5", "7", "15"])
        for (const years of ["1", "3", "10"])
          cases.push({ steps: [{ set: "amount", value: amount }, { set: "rate", value: rate }, { set: "years", value: years }] });
    cases.push(
      { name: "empty amount", steps: [{ set: "amount", value: "" }, { set: "rate", value: "5" }, { set: "years", value: "3" }] },
      { name: "empty rate", steps: [{ set: "amount", value: "200" }, { set: "rate", value: "" }, { set: "years", value: "3" }] },
      { name: "empty years", steps: [{ set: "amount", value: "200" }, { set: "rate", value: "5" }, { set: "years", value: "" }] },
      // 2.5 years = 30 whole months, where old and new agree. A term that is
      // not whole months (2.55 years) differs on purpose: see the
      // deliberate-change test below.
      { name: "fractional years", steps: [{ set: "amount", value: "200" }, { set: "rate", value: "5" }, { set: "years", value: "2.5" }] },
      { name: "very large", steps: [{ set: "amount", value: "5000000" }, { set: "rate", value: "30" }, { set: "years", value: "40" }] },
    );
    expectParity({ legacy: "financial/rd-calculator.html", Component: SavingsCalculator, outputs: ["fv", "invested", "returns", "total"], cases });
  });

  // The old page made 30 deposits for 2.55 years but counted 30.6 as
  // deposited. The new page uses round(years x 12) = 31 deposits throughout.
  it("savings calculator: a term that is not whole months counts the deposits made (old page bug)", () => {
    expectDeliberateChange({
      legacy: "financial/rd-calculator.html",
      Component: SavingsCalculator,
      same: [],
      cases: [
        {
          name: "2.55 years",
          steps: [{ set: "amount", value: "200" }, { set: "rate", value: "5" }, { set: "years", value: "2.55" }],
          old: { invested: "$6,120" },
          fixed: { invested: "$6,200.00" },
        },
      ],
    });
  });

  it("compound interest calculator matches compound-interest-calculator.html", () => {
    const LUMP = { click: '[data-mode="lumpsum"]' };
    const BOTH = { click: '[data-mode="both"]' };
    const outputs = ["fv", "depLabel", "invested", "returns", "total"];
    const cases: Case[] = [];
    for (const amount of ["0", "10000", "125000.5"])
      for (const rate of ["0.1", "5", "8", "30"])
        for (const years of ["1", "10", "50"])
          for (const freq of ["1", "2", "4", "12", "365"])
            cases.push({ steps: [LUMP, { set: "amount", value: amount }, { set: "rate", value: rate }, { set: "years", value: years }, { set: "freq", value: freq }] });
    for (const amount of ["0", "10000"])
      for (const monthly of ["0", "200", "2500"])
        for (const rate of ["0", "4", "8.5"])
          for (const years of ["1", "10", "35"])
            for (const freq of ["1", "4", "12", "365"])
              cases.push({
                steps: [BOTH, { set: "amount", value: amount }, { set: "monthly", value: monthly }, { set: "rate", value: rate }, { set: "years", value: years }, { set: "freq", value: freq }],
              });
    const both = (name: string, amount: string, monthly: string, rate: string, years: string, freq: string, extra: Case["steps"] = []): Case => ({
      name,
      steps: [BOTH, { set: "amount", value: amount }, { set: "monthly", value: monthly }, { set: "rate", value: rate }, { set: "years", value: years }, { set: "freq", value: freq }, ...extra],
    });
    cases.push(
      both("empty rate (both)", "5000", "100", "", "5", "12"),
      both("empty years (both)", "5000", "100", "6", "", "12"),
      both("empty monthly (both)", "5000", "", "6", "5", "12"),
      both("fractional years (both)", "5000", "100", "6", "2.7", "2"),
      both("both -> lump leaves monthly out", "5000", "300", "7", "12", "4", [LUMP]),
      both("both -> lump -> both keeps monthly", "5000", "300", "7", "12", "4", [LUMP, BOTH]),
      { name: "empty amount (lump)", steps: [LUMP, { set: "amount", value: "" }, { set: "rate", value: "6" }, { set: "years", value: "5" }, { set: "freq", value: "4" }] },
    );
    expectParity({ legacy: "financial/compound-interest-calculator.html", Component: CompoundInterestCalculator, outputs, cases });
  });

  it("mutual fund calculator matches mutual-fund-calculator.html (with the fee set to 0)", () => {
    const outputs = ["fv", "invested", "returns", "total"];
    const cases: Case[] = [];
    // The fee (added 2026-12-05) defaults to 0.5%; the old page had none.
    const NOFEE = { set: "fee", value: "0", newOnly: true };
    for (const amount of ["0", "500", "2500", "10000"])
      for (const rate of ["0", "1", "7.5", "12", "30"])
        for (const years of ["1", "10", "40"])
          cases.push({ steps: [MONTHLY, { set: "amount", value: amount }, { set: "rate", value: rate }, { set: "years", value: years }] });
    for (const lump of ["0", "10000", "750000"])
      for (const rate of ["0", "7", "12.5", "30"])
        for (const years of ["1", "15", "40"])
          cases.push({ steps: [LUMPSUM, { set: "lump", value: lump }, { set: "rate", value: rate }, { set: "years", value: years }] });
    cases.push(
      { name: "empty amount", steps: [MONTHLY, { set: "amount", value: "" }, { set: "rate", value: "8" }, { set: "years", value: "10" }] },
      { name: "empty years", steps: [MONTHLY, { set: "amount", value: "500" }, { set: "rate", value: "8" }, { set: "years", value: "" }] },
      { name: "fractional years", steps: [MONTHLY, { set: "amount", value: "500" }, { set: "rate", value: "8" }, { set: "years", value: "7.5" }] },
      { name: "empty lump", steps: [LUMPSUM, { set: "lump", value: "" }, { set: "rate", value: "8" }, { set: "years", value: "10" }] },
      {
        name: "monthly -> lump -> monthly",
        steps: [MONTHLY, { set: "amount", value: "800" }, { set: "rate", value: "9" }, { set: "years", value: "20" }, LUMPSUM, { set: "lump", value: "20000" }, MONTHLY],
      },
    );
    for (const c of cases) c.steps.unshift(NOFEE);
    expectParity({ legacy: "financial/mutual-fund-calculator.html", Component: MutualFundCalculator, outputs, cases });
  });

  it("retirement calculator matches retirement-calculator.html", () => {
    // "sip" (the monthly amount) left out: since 2026-12-11 monthly saving
    // compounds at (1 + r)^(1/12) - 1, not r / 12 (deliberate-change test below).
    const outputs = ["corpus", "futureExp", "retYears", "toRet"];
    const base = { age: "30", rage: "60", life: "85", expense: "3000", savings: "0", infl: "6", prerate: "12", postrate: "7" };
    const steps = (v: typeof base) => (Object.keys(base) as (keyof typeof base)[]).map((id) => ({ set: id, value: v[id] }));
    const cases: Case[] = [];
    for (const age of ["25", "40", "55"])
      for (const rage of ["60", "67"])
        for (const expense of ["1500", "3000", "8000"])
          for (const savings of ["0", "50000", "750000"])
            for (const [infl, postrate] of [["2.5", "4"], ["3", "3"], ["6", "7"], ["0", "5"]])
              cases.push({ steps: steps({ ...base, age, rage, expense, savings, infl, postrate, prerate: "7" }) });
    const edge = (name: string, v: Partial<typeof base>) => cases.push({ name, steps: steps({ ...base, ...v }) });
    edge("defaults", {});
    edge("zero pre-retirement return", { prerate: "0" });
    // "already retired", "retire now" and "life below retirement" are in the
    // deliberate-change test below: the old page showed $0 there.
    edge("empty expense", { expense: "" });
    edge("empty age", { age: "" });
    edge("empty savings and rates", { savings: "", infl: "", prerate: "", postrate: "" });
    edge("savings cover it", { savings: "5000000" });
    edge("fractional ages", { age: "33.5", rage: "61.25", life: "88.75" });
    expectParity({ legacy: "financial/retirement-calculator.html", Component: RetirementCalculator, outputs, cases });
  });

  it("retirement calculator: monthly amount compounds at the rate equivalent to the yearly return (deliberate change 2026-12-11)", () => {
    // Old page: r / 12 for deposits (7% acted as 7.23%) but r for existing
    // savings. Now both grow at exactly r: the default needs 967.84, not 919.50.
    const d = reactDriver(RetirementCalculator);
    expect(d.text("sip")).toBe("$967.84");
    cleanup();
  });

  // The old page showed "$0" a month (or $0 needed) when there were no years
  // to save or no years in retirement. The new page shows a notice and dashes.
  it("retirement calculator: impossible ages show a notice, not $0 (old page bug)", () => {
    const base = { age: "30", rage: "60", life: "85", expense: "3000", savings: "0", infl: "6", prerate: "12", postrate: "7" };
    const steps = (v: Partial<typeof base>) => (Object.keys(base) as (keyof typeof base)[]).map((id) => ({ set: id, value: { ...base, ...v }[id] }));
    const fixed = { corpus: "-", futureExp: "-", retYears: "-", toRet: "-", sip: "-" };
    expectDeliberateChange({
      legacy: "financial/retirement-calculator.html",
      Component: RetirementCalculator,
      same: [],
      cases: [
        { name: "already retired", steps: steps({ age: "70", rage: "65" }), old: { sip: "$0", toRet: "0" }, fixed },
        { name: "retire now", steps: steps({ age: "60", rage: "60" }), old: { sip: "$0", toRet: "0" }, fixed },
        { name: "life below retirement", steps: steps({ life: "60", rage: "65" }), old: { corpus: "$0", retYears: "0" }, fixed },
      ],
    });
    const d = reactDriver(RetirementCalculator);
    d.set("age", "70");
    d.set("rage", "65");
    expect(d.text("#problem")).toContain("Retirement age must be later");
  });
});
