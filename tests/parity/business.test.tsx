import { cleanup } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { expectParity, reactDriver, type Case } from "./harness";
import FreelanceRate from "@/calculators/business/freelance-rate";
import ProfitMargin from "@/calculators/business/profit-margin";
import RoiCalculator from "@/calculators/business/roi-calculator";
import SalaryCalculator from "@/calculators/financial/salary-calculator";
import TipCalculator from "@/calculators/everyday/tip-calculator";

/** One case setting every listed input, in order. */
const setAll = (values: Record<string, string>, name?: string): Case => ({
  name,
  steps: Object.entries(values).map(([id, value]) => ({ set: id, value })),
});

describe("business parity", { timeout: 120_000 }, () => {
  it("freelance rate matches freelance-rate.html", () => {
    const cases: Case[] = [];
    for (const target of ["0", "50000", "80000", "250000.5"])
      // Expenses 0 only: with expenses the formula changed on purpose (see the
      // next test), so the old page is no longer the reference.
      for (const expenses of ["0"])
        for (const taxPct of ["0", "25", "42.5"])
          for (const [weeks, hours] of [["48", "25"], ["52", "40"], ["30", "12"]])
            cases.push(setAll({ target, expenses, taxPct, weeks, hours }));
    const base = { target: "80000", expenses: "0", taxPct: "25", weeks: "48", hours: "25" };
    cases.push(
      setAll({ ...base, target: "" }, "empty target"),
      setAll({ ...base, expenses: "" }, "empty expenses"),
      setAll({ ...base, taxPct: "" }, "empty tax"),
      setAll({ ...base, weeks: "" }, "empty weeks"),
      setAll({ ...base, hours: "" }, "empty hours"),
      setAll({ ...base, weeks: "0", hours: "0" }, "zero weeks and hours"),
      setAll({ ...base, hours: "37.5" }, "fractional hours"),
    );
    expectParity({ legacy: "business/freelance-rate.html", Component: FreelanceRate, outputs: ["rate", "gross", "bh", "daily", "proj"], cases });
  });

  it("freelance rate rejects tax rates outside 0 to below 100%", () => {
    // Deliberate change: the old page divided by zero at 100% ($0) and gave negative rates above it.
    const read = (taxPct: string) => {
      const d = reactDriver(FreelanceRate);
      for (const [id, v] of Object.entries({ target: "80000", expenses: "6000", taxPct, weeks: "48", hours: "25" })) d.set(id, v);
      const notice = document.querySelector("#problem .notice-body")?.textContent ?? null;
      const out = ["rate", "gross", "bh", "daily", "proj"].map((id) => d.text(id));
      cleanup();
      return { notice, out };
    };
    const MSG = "Tax rate must be at least 0% and below 100%.";
    for (const t of ["100", "120", "-5"]) expect(read(t), t).toEqual({ notice: MSG, out: ["-", "-", "1200 hrs", "-", "-"] });
    // Just below 100% is allowed: 80000 / 0.01 + 6000 = 8,006,000 gross, / 1200 h = 6,671.67/h.
    expect(read("99")).toEqual({ notice: null, out: ["$6,671.67/h", "$8,006,000.00", "1200 hrs", "$53,373.33", "$266,866.67"] });
    expect(read("25").notice).toBeNull();
  });

  it("freelance rate taxes profit, not expenses (deliberate change 2026-12-11)", () => {
    // The old page grossed tax up on expenses too: (80,000 + 6,000) / 0.75 = 114,666.67.
    // Tax is charged on profit after expenses: 80,000 / 0.75 + 6,000 = 112,666.67.
    const d = reactDriver(FreelanceRate);
    for (const [id, v] of Object.entries({ target: "80000", expenses: "6000", taxPct: "25", weeks: "48", hours: "25" })) d.set(id, v);
    expect(["rate", "gross", "daily", "proj"].map((id) => d.text(id))).toEqual(["$93.89/h", "$112,666.67", "$751.11", "$3,755.56"]);
    cleanup();
  });

  it("profit margin matches profit-margin.html", () => {
    const cases: Case[] = [];
    for (const cost of ["0", "1", "100", "49.99", "12500"])
      for (const price of ["0", "0.5", "150", "99.95", "12500", "1000000"]) cases.push(setAll({ cost, price }));
    cases.push(setAll({ cost: "", price: "150" }, "empty cost"), setAll({ cost: "100", price: "" }, "empty price"), setAll({ cost: "", price: "" }, "both empty"));
    expectParity({ legacy: "business/profit-margin.html", Component: ProfitMargin, outputs: ["marginV", "profit", "markup", "costR"], cases });
  });

  it("ROI calculator matches roi-calculator.html", () => {
    const cases: Case[] = [];
    for (const cost of ["0", "1000", "10000", "2500.5"])
      for (const final of ["0", "800", "15000", "1000000"])
        for (const years of ["0.1", "1", "3", "12.5"])
          // A total loss (positive cost, final 0) deliberately differs: CAGR -100%, not 0%. See below.
          if (!(final === "0" && cost !== "0")) cases.push(setAll({ cost, final, years }));
    cases.push(
      setAll({ cost: "", final: "15000", years: "3" }, "empty cost"),
      setAll({ cost: "-500", final: "1000", years: "2" }, "negative cost"),
    );
    // Empty or zero years and a total loss (empty final value counts as 0)
    // deliberately differ in the CAGR; see below. They still match the old page
    // for ROI, gain and multiplier:
    expectParity({
      legacy: "business/roi-calculator.html",
      Component: RoiCalculator,
      outputs: ["roi", "gain", "mult"],
      cases: [setAll({ cost: "10000", final: "15000", years: "" }, "empty years"), setAll({ cost: "10000", final: "15000", years: "0" }, "zero years"), setAll({ cost: "10000", final: "0", years: "3" }, "total loss"), setAll({ cost: "10000", final: "", years: "3" }, "empty final")],
    });
    expectParity({ legacy: "business/roi-calculator.html", Component: RoiCalculator, outputs: ["roi", "gain", "cagr", "mult"], cases });
  });

  it("ROI: deliberate changes from the old page (2026-12-01 audit)", () => {
    const read = (values: Record<string, string>) => {
      const d = reactDriver(RoiCalculator);
      for (const [id, v] of Object.entries(values)) d.set(id, v);
      const notice = document.querySelector("#years-notice .notice-body")?.textContent ?? null;
      const out = ["roi", "cagr", "mult"].map((id) => d.text(id));
      cleanup();
      return { notice, out };
    };
    // Total loss: the old page showed CAGR 0.00%; (0 / cost)^(1/n) - 1 = -100%.
    expect(read({ cost: "10000", final: "0", years: "3" })).toEqual({ notice: null, out: ["-100.00%", "-100.00%", "0.00×"] });
    // Empty, zero or negative years: the old page silently used 1 year (or gave a CAGR for negative years).
    expect(read({ cost: "10000", final: "15000", years: "" })).toEqual({ notice: "Enter a holding period to see the annualized return.", out: ["50.00%", "-", "1.50×"] });
    for (const y of ["0", "-1"])
      expect(read({ cost: "10000", final: "15000", years: y }), y).toEqual({ notice: "The holding period must be more than 0 years.", out: ["50.00%", "-", "1.50×"] });
  });

  it("salary calculator matches salary-calculator.html", () => {
    const cases: Case[] = [];
    for (const period of ["hour", "day", "week", "month", "year"])
      for (const amount of ["0", "25.5", "1200", "60000"])
        for (const [hours, weeks] of [["40", "52"], ["37.5", "48"], ["20", "30"]]) cases.push(setAll({ amount, period, hours, weeks }));
    for (const period of ["hour", "day", "year"])
      cases.push(
        setAll({ amount: "", period, hours: "40", weeks: "52" }, `empty amount (${period})`),
        setAll({ amount: "30", period, hours: "", weeks: "52" }, `empty hours (${period})`),
        setAll({ amount: "30", period, hours: "40", weeks: "" }, `empty weeks (${period})`),
      );
    expectParity({
      legacy: "business/salary-calculator.html",
      Component: SalaryCalculator,
      // pday left out: fixed 2026-12-10 to 1/5 of the week (was hourly x 8); tests/verify covers it.
      outputs: ["annual", "phour", "pweek", "pmonth"],
      cases,
    });
  });

  it("tip calculator matches tip-calculator.html", () => {
    const outputs = ["perPerson", "billR", "tip", "total", ".tool-action-btn.active"];
    const cases: Case[] = [];
    for (const bill of ["0", "50", "87.45", "1234.56"])
      for (const tipPct of ["0", "12.5", "15", "20", "100"])
        for (const people of ["1", "2", "3", "7"]) cases.push(setAll({ bill, tipPct, people }));
    for (const preset of ["10", "15", "18", "20", "25"])
      cases.push({
        name: `preset ${preset}`,
        steps: [{ set: "bill", value: "64.2" }, { set: "people", value: "3" }, { click: `[data-tip="${preset}"]` }],
      });
    cases.push(
      { name: "preset then typed tip", steps: [{ set: "bill", value: "80" }, { set: "people", value: "2" }, { click: '[data-tip="25"]' }, { set: "tipPct", value: "17" }] },
      { name: "typed tip then preset", steps: [{ set: "bill", value: "80" }, { set: "people", value: "2" }, { set: "tipPct", value: "17" }, { click: '[data-tip="10"]' }] },
      setAll({ bill: "", tipPct: "15", people: "2" }, "empty bill"),
      setAll({ bill: "50", tipPct: "", people: "2" }, "empty tip"),
      setAll({ bill: "50", tipPct: "15", people: "" }, "empty people"),
      setAll({ bill: "50", tipPct: "15", people: "0" }, "zero people"),
    );
    expectParity({ legacy: "business/tip-calculator.html", Component: TipCalculator, outputs, cases });
  });
});
