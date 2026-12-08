// UK take-home pay (2026/27) and UK property purchase taxes: hand-checkable
// formula cases plus render tests of the two components.
import { act, fireEvent, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";
import StampDutyCalculator from "@/calculators/financial/stamp-duty-calculator";
import UkTakeHomeCalculator from "@/calculators/financial/uk-take-home-pay-calculator";
import { bandRows, propertyTax, propertyTaxProblem, SDLT_STANDARD } from "@/formulas/property-tax-uk";
import {
  employeeNI,
  personalAllowance,
  postgradLoan,
  studentLoan,
  takeHomeProblem,
  taxByBand,
  ukTakeHome,
  type TakeHomeInput,
} from "@/formulas/uk-tax";

const close = (a: number, b: number) => expect(a).toBeCloseTo(b, 6);
const base: TakeHomeInput = { gross: 0, region: "ruk", pensionPct: 0, pensionMethod: "netpay", plan: "none", postgrad: false };
const run = (gross: number, o: Partial<TakeHomeInput> = {}) => ukTakeHome({ ...base, gross, ...o });
const tax = (gross: number, o: Partial<TakeHomeInput> = {}) => run(gross, o).incomeTax;

/* ------------------------------------------------------------ Income Tax */

describe("Income Tax 2026/27, England, Wales and NI", () => {
  it("nothing up to the Personal Allowance", () => {
    expect(tax(12570)).toBe(0);
    close(tax(12571), 0.2);
  });

  it("basic rate band ends at 50,270", () => {
    close(tax(50270), 37700 * 0.2); // 7,540
    close(tax(50271), 7540 + 0.4);
  });

  it("higher rate up to 100,000", () => {
    close(tax(100000), 7540 + (100000 - 50270) * 0.4); // 27,432
    close(tax(100000), 27432);
  });

  it("Personal Allowance taper", () => {
    expect(personalAllowance(100000)).toBe(12570);
    expect(personalAllowance(110000)).toBe(7570);
    expect(personalAllowance(125140)).toBe(0);
    expect(personalAllowance(200000)).toBe(0);
    close(tax(110000) - tax(100000), 6000); // 60% on the extra 10,000
    expect(run(110000).marginalTax).toBe(60);
    expect(run(110000).marginalTotal).toBe(62);
  });

  it("additional rate above 125,140", () => {
    close(tax(125140), 7540 + (125140 - 37700) * 0.4); // 42,516
    close(tax(130000), 42516 + 4860 * 0.45);
    expect(run(130000).marginalTax).toBe(45);
  });

  it("pension contributions reduce taxable pay and can restore the allowance", () => {
    const r = run(110000, { pensionPct: (10000 / 110000) * 100 });
    close(r.allowance, 12570);
    close(r.incomeTax, 27432);
  });
});

describe("Income Tax 2026/27, Scotland", () => {
  it("band by band at 45,000", () => {
    const b = taxByBand(45000 - 12570, "scotland");
    expect(b.map((x) => x.rate)).toEqual([19, 20, 21, 42, 45, 48]);
    close(b[0].tax, 3967 * 0.19);
    close(b[1].tax, (16956 - 3967) * 0.2);
    close(b[2].tax, (31092 - 16956) * 0.21);
    close(b[3].tax, (32430 - 31092) * 0.42);
    close(tax(45000, { region: "scotland" }), 6882.05);
  });

  it("starter rate makes low earners pay slightly less than rUK", () => {
    close(tax(20000, { region: "scotland" }), 3967 * 0.19 + (7430 - 3967) * 0.2);
    expect(tax(20000, { region: "scotland" })).toBeLessThan(tax(20000));
  });

  it("top rate and taper", () => {
    close(tax(125140, { region: "scotland" }) + 0.48, tax(125141, { region: "scotland" }));
    expect(run(110000, { region: "scotland" }).marginalTax).toBe(67.5);
  });
});

/* ------------------------------------------------------- NI and loans */

describe("National Insurance and student loans", () => {
  it("employee NI: 8% to the UEL, 2% above", () => {
    expect(employeeNI(12570)).toBe(0);
    close(employeeNI(50270), 37700 * 0.08); // 3,016
    close(employeeNI(60000), 3016 + 9730 * 0.02);
    close(employeeNI(35000), 1794.4);
  });

  it("each plan starts at its threshold", () => {
    expect(studentLoan(26900, "plan1")).toBe(0);
    close(studentLoan(27900, "plan1"), 90);
    expect(studentLoan(29385, "plan2")).toBe(0);
    close(studentLoan(30385, "plan2"), 90);
    expect(studentLoan(33795, "plan4")).toBe(0);
    close(studentLoan(34795, "plan4"), 90);
    expect(studentLoan(25000, "plan5")).toBe(0);
    close(studentLoan(26000, "plan5"), 90);
    expect(studentLoan(90000, "none")).toBe(0);
    expect(postgradLoan(21000)).toBe(0);
    close(postgradLoan(22000), 60);
  });

  it("salary sacrifice lowers NI and loans, net pay does not", () => {
    const ss = run(45000, { pensionPct: 5, pensionMethod: "sacrifice", plan: "plan2" });
    const np = run(45000, { pensionPct: 5, pensionMethod: "netpay", plan: "plan2" });
    close(ss.incomeTax, 6036);
    close(np.incomeTax, 6036);
    close(ss.ni, 2414.4);
    close(np.ni, 2594.4);
    close(ss.studentLoan, 1202.85);
    close(np.studentLoan, 1405.35);
    close(ss.takeHome, 33096.75);
    close(np.takeHome, 32714.25);
  });

  it("default case and rates", () => {
    const r = run(35000, { pensionPct: 5 });
    close(r.takeHome, 27319.6);
    expect(+r.effectiveRate.toFixed(1)).toBe(16.9);
    expect(r.marginalTotal).toBe(28);
    expect(run(12000).marginalTotal).toBe(0);
    expect(run(45000, { plan: "plan2", postgrad: true }).marginalTotal).toBe(20 + 8 + 9 + 6);
  });

  it("rejects invalid input", () => {
    expect(takeHomeProblem(35000, 5)).toBeNull();
    expect(takeHomeProblem(-1, 5)).toMatch(/salary/);
    expect(takeHomeProblem(35000, 101)).toMatch(/pension/);
    expect(run(0).effectiveRate).toBe(0);
  });
});

/* -------------------------------------------------------- Property tax */

describe("SDLT, England and Northern Ireland", () => {
  it("gov.uk examples", () => {
    expect(propertyTax(295000, "england", "standard").total).toBe(4750);
    expect(propertyTax(500000, "england", "first").total).toBe(10000);
  });

  it("standard band edges", () => {
    expect(propertyTax(125000, "england", "standard").total).toBe(0);
    expect(propertyTax(250000, "england", "standard").total).toBe(2500);
    expect(propertyTax(925000, "england", "standard").total).toBe(36250);
    expect(propertyTax(1500000, "england", "standard").total).toBe(93750);
    expect(propertyTax(2000000, "england", "standard").total).toBe(153750);
  });

  it("first-time buyer relief and its 500,000 cap", () => {
    expect(propertyTax(300000, "england", "first").total).toBe(0);
    expect(propertyTax(350000, "england", "first").total).toBe(2500);
    const over = propertyTax(500001, "england", "first");
    expect(over.firstTimeRelief).toBe(false);
    close(over.total, propertyTax(500001, "england", "standard").total);
    expect(over.notes.join(" ")).toMatch(/500,000/);
  });

  it("higher rates add 5% to every band, from 40,000", () => {
    expect(propertyTax(295000, "england", "additional").total).toBe(19500);
    expect(propertyTax(39999, "england", "additional").total).toBe(0);
    expect(propertyTax(40000, "england", "additional").total).toBe(2000);
  });

  it("non-resident surcharge stacks on all rates", () => {
    expect(propertyTax(295000, "england", "standard", true).total).toBe(10650);
    expect(propertyTax(295000, "england", "additional", true).total).toBe(25400);
    expect(propertyTax(400000, "england", "first", true).total).toBe(13000);
    expect(propertyTax(39999, "england", "standard", true).total).toBe(0);
    // Ignored outside England and NI.
    expect(propertyTax(295000, "wales", "standard", true).total).toBe(4200);
  });

  it("band rows sum to the total", () => {
    const rows = bandRows(1200000, SDLT_STANDARD);
    expect(rows.reduce((s, r) => s + r.amount, 0)).toBe(1200000);
    expect(rows.reduce((s, r) => s + r.tax, 0)).toBe(63750);
    expect(rows[rows.length - 1].to).toBeNull();
  });

  it("rejects invalid input", () => {
    expect(propertyTaxProblem(0)).toBeNull();
    expect(propertyTaxProblem(-5)).toMatch(/price/);
    expect(propertyTax(0, "england", "standard").effectiveRate).toBe(0);
  });
});

describe("LBTT (Scotland) and LTT (Wales)", () => {
  it("revenue.scot examples", () => {
    expect(propertyTax(235000, "scotland", "standard").total).toBe(1800);
    expect(propertyTax(875000, "scotland", "standard").total).toBe(63350);
  });

  it("first-time buyer relief saves up to 600, ADS is 8% of the price", () => {
    expect(propertyTax(400000, "scotland", "standard").total - propertyTax(400000, "scotland", "first").total).toBe(600);
    const a = propertyTax(295000, "scotland", "additional");
    expect(a.supplement).toBe(23600);
    expect(a.total).toBe(27950);
    expect(propertyTax(39999, "scotland", "additional").supplement).toBe(0);
  });

  it("Wales main and higher rates, no first-time buyer relief", () => {
    expect(propertyTax(225000, "wales", "standard").total).toBe(0);
    expect(propertyTax(295000, "wales", "standard").total).toBe(4200);
    expect(propertyTax(295000, "wales", "first").total).toBe(4200);
    expect(propertyTax(295000, "wales", "additional").total).toBe(19450);
    expect(propertyTax(180000, "wales", "additional").total).toBe(9000);
  });
});

/* ---------------------------------------------------------- Components */

function mount(C: ComponentType) {
  const { container } = render(<C />);
  const q = (s: string) => container.querySelector(s) as HTMLElement | null;
  const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
  const set = (s: string, value: string) =>
    act(() => {
      fireEvent.change(q(s)!, { target: { value } });
    });
  const click = (s: string) =>
    act(() => {
      fireEvent.click(q(s)!);
    });
  return { q, text, set, click };
}

describe("UkTakeHomeCalculator", () => {
  it("shows the default result in pounds", () => {
    const d = mount(UkTakeHomeCalculator);
    expect(d.text("#net-month")).toBe("£2,276.63");
    expect(d.text("#net-year")).toBe("£27,319.60");
    expect(d.text("#effective-rate")).toBe("16.9%");
    expect(d.text("#marginal-rate")).toBe("28%");
    expect(d.text("#row-net")).toContain("£27,319.60");
    expect(d.text("#row-tax")).toContain("£4,136.00");
    expect(d.q("#taper-note")).toBeNull();
  });

  it("Scotland, salary sacrifice, Plan 2 and a Postgraduate Loan", () => {
    const d = mount(UkTakeHomeCalculator);
    d.set("#salary", "45000");
    d.set("#pension", "0");
    d.set("#region", "scotland");
    expect(d.text("#row-tax")).toContain("£6,882.05");
    d.set("#region", "ruk");
    d.set("#pension", "5");
    d.set("#pension-method", "sacrifice");
    d.set("#plan", "plan2");
    expect(d.text("#row-ni")).toContain("£2,414.40");
    expect(d.text("#row-sl")).toContain("£1,202.85");
    expect(d.text("#row-net")).toContain("£33,096.75");
    d.click("#postgrad");
    expect(d.q("#row-pg")).not.toBeNull();
  });

  it("explains the taper and works from an hourly rate", () => {
    const d = mount(UkTakeHomeCalculator);
    d.set("#pension", "0");
    d.set("#salary", "110000");
    expect(d.q("#taper-note")).not.toBeNull();
    expect(d.text("#marginal-tax")).toBe("60%");
    d.click('[data-mode="hourly"]');
    d.set("#hourly", "15");
    d.set("#hours", "37.5");
    expect(d.text("#row-gross")).toContain("£29,250.00");
    expect(d.text("#row-net")).toContain("£24,579.60");
  });

  it("warns on an invalid pension", () => {
    const d = mount(UkTakeHomeCalculator);
    d.set("#pension", "150");
    expect(d.q("#problem")).not.toBeNull();
    expect(d.text("#net-month")).toBe("-");
  });
});

describe("StampDutyCalculator", () => {
  it("shows the default result", () => {
    const d = mount(StampDutyCalculator);
    expect(d.text("#total")).toBe("£4,750");
    expect(d.text("#effective-rate")).toBe("1.61%");
    expect(d.q("#bands")?.querySelectorAll("tbody tr").length).toBe(6);
  });

  it("first-time buyer, additional and non-resident", () => {
    const d = mount(StampDutyCalculator);
    d.set("#buyer", "first");
    expect(d.text("#total")).toBe("£0");
    d.set("#price", "505000");
    expect(d.text("#total")).toBe("£15,250");
    d.set("#price", "295000");
    d.set("#buyer", "additional");
    expect(d.text("#total")).toBe("£19,500");
    d.click("#non-resident");
    expect(d.text("#total")).toBe("£25,400");
  });

  it("switches to LBTT with ADS and to LTT", () => {
    const d = mount(StampDutyCalculator);
    d.set("#nation", "scotland");
    expect(d.q("#non-resident")).toBeNull();
    expect(d.text("#total")).toBe("£4,350");
    d.set("#buyer", "additional");
    expect(d.text("#supplement")).toBe("£23,600");
    expect(d.text("#total")).toBe("£27,950");
    d.set("#nation", "wales");
    expect(d.text("#total")).toBe("£19,450");
  });
});
