// VAT, inflation, savings goal and credit card payoff calculators: direct
// formula tests (hand-checkable cases and edge cases) plus render tests.
import { act, fireEvent, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";
import VatCalculator from "@/calculators/business/vat-calculator";
import InflationCalculator from "@/calculators/financial/inflation-calculator";
import SavingsGoalCalculator from "@/calculators/financial/savings-goal-calculator";
import CreditCardCalculator from "@/calculators/financial/credit-card-payoff-calculator";
import { addVat, removeVat, vatFractionOfGross, vatProblem } from "@/formulas/vat";
import {
  cumulativeInflationPct,
  futureCost,
  inflationProblem,
  inflationSchedule,
  purchasingPower,
  purchasingPowerLostPct,
  yearsToDouble,
} from "@/formulas/inflation";
import { savingsGoal, savingsGoalProblem, savingsGoalSchedule } from "@/formulas/savings-goal";
import {
  cardProblem,
  monthlyInterest,
  payoffFixed,
  payoffMinimum,
  requiredPayment,
  yearlySummary,
} from "@/formulas/credit-card";

const close = (a: number, b: number, digits = 9) => expect(a).toBeCloseTo(b, digits);

/* ------------------------------------------------------------ Formulas */

describe("VAT formula", () => {
  it("adds VAT to a net price", () => {
    const r = addVat(100, 20);
    close(r.vat, 20);
    close(r.gross, 120);
    close(r.net, 100);
  });

  it("removes VAT by dividing, not by subtracting the rate", () => {
    const r = removeVat(120, 20);
    close(r.net, 100);
    close(r.vat, 20);
    expect(120 * 0.8).not.toBeCloseTo(r.net, 2);
    close(removeVat(105, 5).net, 100);
    close(removeVat(121, 21).net, 100);
  });

  it("add and remove are inverses", () => {
    for (const rate of [0, 5, 17, 20, 25.5]) close(removeVat(addVat(373.21, rate).gross, rate).net, 373.21);
  });

  it("0% changes nothing", () => {
    close(addVat(80, 0).gross, 80);
    close(removeVat(80, 0).vat, 0);
  });

  it("VAT share of gross is rate / (100 + rate)", () => {
    close(vatFractionOfGross(20), 1 / 6);
    close(vatFractionOfGross(5), 1 / 21);
    close(vatFractionOfGross(25), 1 / 5);
  });

  it("rejects invalid input", () => {
    expect(vatProblem(100, 20)).toBeNull();
    expect(vatProblem(-1, 20)).not.toBeNull();
    expect(vatProblem(100, -1)).not.toBeNull();
    expect(vatProblem(100, 101)).not.toBeNull();
  });
});

describe("inflation formula", () => {
  it("compounds the rate each year", () => {
    close(futureCost(100, 10, 2), 121);
    close(purchasingPower(121, 10, 2), 100);
    close(cumulativeInflationPct(10, 2), 21);
    close(purchasingPowerLostPct(25, 1), 20);
  });

  it("zero rate and zero years leave the amount unchanged", () => {
    close(futureCost(1000, 0, 10), 1000);
    close(purchasingPower(1000, 0, 10), 1000);
    close(futureCost(1000, 3, 0), 1000);
    expect(inflationSchedule(1000, 3, 0)).toEqual([]);
  });

  it("deflation lowers future cost and raises purchasing power", () => {
    expect(futureCost(1000, -1, 10)).toBeLessThan(1000);
    expect(purchasingPower(1000, -1, 10)).toBeGreaterThan(1000);
  });

  it("schedule has one row per year ending at the headline figures", () => {
    const rows = inflationSchedule(1000, 3, 10);
    expect(rows).toHaveLength(10);
    close(rows[0].futureCost, 1030);
    close(rows[9].futureCost, futureCost(1000, 3, 10));
    close(rows[9].purchasingPower, purchasingPower(1000, 3, 10));
  });

  it("doubling time", () => {
    close(futureCost(1, 3, yearsToDouble(3)), 2);
    expect(yearsToDouble(0)).toBe(Infinity);
  });

  it("rejects invalid input", () => {
    expect(inflationProblem(1000, 3, 10)).toBeNull();
    expect(inflationProblem(1000, -100, 10)).not.toBeNull();
    expect(inflationProblem(1000, 3, 2.5)).not.toBeNull();
    expect(inflationProblem(-5, 3, 10)).not.toBeNull();
  });
});

describe("savings goal formula", () => {
  it("0% is the gap divided by the months", () => {
    const r = savingsGoal({ target: 20000, current: 2000, annualRatePct: 0, months: 36 });
    close(r.monthly, 500);
    close(r.deposited, 18000);
    close(r.interest, 0);
  });

  it("one month at 12%: current savings earn 1%, deposit at month end earns nothing", () => {
    const r = savingsGoal({ target: 1110, current: 1000, annualRatePct: 12, months: 1 });
    close(r.currentGrown, 1010);
    close(r.monthly, 100);
  });

  it("the schedule using the monthly amount ends exactly at the target", () => {
    const x = { target: 20000, current: 2000, annualRatePct: 4, months: 36 };
    const r = savingsGoal(x);
    const rows = savingsGoalSchedule(x.current, r.monthly, x.annualRatePct, x.months);
    expect(rows.map((row) => row.month)).toEqual([12, 24, 36]);
    close(rows[2].balance, 20000, 6);
    close(rows[2].deposited, r.deposited, 6);
    close(rows[2].interest, r.interest, 6);
    close(r.deposited + r.interest + x.current, x.target, 6);
  });

  it("partial final year adds a row at the last month", () => {
    const rows = savingsGoalSchedule(0, 100, 0, 15);
    expect(rows.map((row) => row.month)).toEqual([12, 15]);
    close(rows[1].balance, 1500);
  });

  it("already on track needs no deposits", () => {
    const r = savingsGoal({ target: 5000, current: 4500, annualRatePct: 5, months: 36 });
    expect(r.onTrack).toBe(true);
    expect(r.monthly).toBe(0);
    expect(r.finalBalance).toBeGreaterThan(5000);
  });

  it("rejects invalid input", () => {
    const ok = { target: 1000, current: 0, annualRatePct: 4, months: 12 };
    expect(savingsGoalProblem(ok)).toBeNull();
    expect(savingsGoalProblem({ ...ok, months: 0 })).not.toBeNull();
    expect(savingsGoalProblem({ ...ok, target: 0 })).not.toBeNull();
    expect(savingsGoalProblem({ ...ok, current: -1 })).not.toBeNull();
    expect(savingsGoalProblem({ ...ok, annualRatePct: -1 })).not.toBeNull();
  });
});

describe("credit card formula", () => {
  it("monthly interest is APR / 12 on the balance", () => {
    close(monthlyInterest(1200, 12), 12);
  });

  it("0% APR: balance / payment months, no interest", () => {
    const r = payoffFixed(1000, 0, 250);
    expect(r.paysOff).toBe(true);
    expect(r.months).toBe(4);
    close(r.totalInterest, 0);
    close(r.totalPaid, 1000);
    const odd = payoffFixed(1000, 0, 300);
    expect(odd.months).toBe(4);
    close(odd.lastPayment, 100);
  });

  it("hand-checked two-month case at 12% APR", () => {
    // Month 1: 1000 + 10 interest - 600 = 410. Month 2: 410 + 4.10 = 414.10, paid in full.
    const r = payoffFixed(1000, 12, 600);
    expect(r.months).toBe(2);
    close(r.totalInterest, 14.1);
    close(r.lastPayment, 414.1);
  });

  it("a payment at or below the interest never pays off", () => {
    expect(payoffFixed(5000, 24, 100).paysOff).toBe(false);
    expect(payoffFixed(5000, 24, 50).paysOff).toBe(false);
    expect(payoffFixed(5000, 24, 0).paysOff).toBe(false);
    expect(payoffFixed(5000, 24, 100.01).paysOff).toBe(true);
  });

  it("required payment clears the balance in exactly the months asked", () => {
    for (const n of [1, 12, 24, 60]) {
      const p = requiredPayment(5000, 22, n);
      expect(payoffFixed(5000, 22, p).months).toBe(n);
    }
    close(requiredPayment(1200, 0, 12), 100);
  });

  it("minimum payments: percentage with a floor; a too-small minimum never pays off", () => {
    const r = payoffMinimum(5000, 22, 3, 25);
    expect(r.paysOff).toBe(true);
    close(r.rows[0].payment, 5000 * (1 + 0.22 / 12) * 0.03);
    expect(r.rows[r.rows.length - 2].payment).toBeCloseTo(25, 9);
    expect(r.months).toBeGreaterThan(payoffFixed(5000, 22, 200).months);
    expect(payoffMinimum(5000, 22, 1, 25).paysOff).toBe(false);
  });

  it("yearly summary adds up to the totals", () => {
    const r = payoffFixed(5000, 22, 200);
    const years = yearlySummary(r.rows);
    expect(years).toHaveLength(Math.ceil(r.months / 12));
    close(years.reduce((s, y) => s + y.interest, 0), r.totalInterest, 6);
    close(years.reduce((s, y) => s + y.paid, 0), r.totalPaid, 6);
  });

  it("rejects invalid input", () => {
    expect(cardProblem(5000, 22)).toBeNull();
    expect(cardProblem(0, 22)).not.toBeNull();
    expect(cardProblem(5000, -1)).not.toBeNull();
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

describe("VatCalculator", () => {
  it("adds 20% by default and removes VAT in the other mode", () => {
    const d = mount(VatCalculator);
    expect(d.text("#headline")).toBe("$120.00");
    expect(d.text("#vat-value")).toBe("$20.00");
    d.click('[data-mode="remove"]');
    d.set("#amount", "120");
    expect(d.text("#headline")).toBe("$100.00");
    expect(d.text("#net-value")).toBe("$100.00");
    expect(d.text("#vat-value")).toBe("$20.00");
  });

  it("presets set the rate and invalid rates show a notice", () => {
    const d = mount(VatCalculator);
    d.click('[data-rate="5"]');
    expect((d.q("#rate") as HTMLInputElement).value).toBe("5");
    expect(d.text("#gross-value")).toBe("$105.00");
    d.set("#rate", "150");
    expect(d.q("#problem")).not.toBeNull();
    expect(d.text("#headline")).toBe("-");
  });
});

describe("InflationCalculator", () => {
  it("shows the default future cost, purchasing power and table", () => {
    const d = mount(InflationCalculator);
    expect(d.text("#headline")).toBe("$1,343.92");
    expect(d.text("#power-value")).toBe("$744.09");
    expect(d.text("#rise-value")).toBe("34.39%");
    expect(d.q("#schedule")!.querySelectorAll("tbody tr")).toHaveLength(10);
    d.click('[data-mode="power"]');
    expect(d.text("#headline")).toBe("$744.09");
  });

  it("reacts to input and flags fractional years", () => {
    const d = mount(InflationCalculator);
    d.set("#years", "2");
    d.set("#rate", "10");
    d.set("#amount", "100");
    expect(d.text("#headline")).toBe("$121.00");
    d.set("#years", "2.5");
    expect(d.q("#problem")).not.toBeNull();
    expect(d.q("#schedule")).toBeNull();
  });
});

describe("SavingsGoalCalculator", () => {
  it("shows the default monthly saving and progress table", () => {
    const d = mount(SavingsGoalCalculator);
    expect(d.text("#monthly-value")).toBe("$464.77");
    expect(d.text("#final-value")).toBe("$20,000.00");
    expect(d.q("#schedule")!.querySelectorAll("tbody tr")).toHaveLength(3);
  });

  // Chart added 2026-12-11: one point per table row plus the start, and its
  // read-out matches the table (balance = starting savings + deposits + interest).
  it("draws the progress chart from the same rows as the table", () => {
    const d = mount(SavingsGoalCalculator);
    const fig = d.q("figure.over-time-chart")!;
    expect([...fig.querySelectorAll("figcaption button")].map((b) => b.textContent)).toEqual(["Starting savings", "Deposited", "Interest"]); // Balance = the bar total: in the read-out, not drawn
    expect(fig.querySelector("polyline")).toBeNull();
    const cols = [...fig.querySelectorAll("svg > rect")].filter((r) => r.getAttribute("fill") === "transparent");
    expect(cols).toHaveLength(4); // start + 3 years
    act(() => {
      fireEvent.pointerEnter(cols[3]);
    });
    const tip = [...fig.querySelectorAll(".chart-tip-row")].map((r) => r.textContent);
    const last = d.q("#schedule")!.querySelectorAll("tbody tr")[2].querySelectorAll("td");
    expect(fig.querySelector(".chart-tip-title")!.textContent).toBe("Year 3");
    // The chart shows whole dollars, rounded from the table's cents.
    const whole = (td: Element) => "$" + Math.round(Number(td.textContent!.replace(/[$,]/g, ""))).toLocaleString("en-US");
    expect(tip).toEqual(["Starting savings$2,000", "Deposited" + whole(last[1]), "Interest" + whole(last[2]), "Balance$20,000"]);
  });

  it("counts in months when the plan does not end on a whole year, and drops empty starting savings", () => {
    const d = mount(SavingsGoalCalculator);
    d.set("#months", "6");
    d.set("#current", "0");
    const fig = d.q("figure.over-time-chart")!;
    expect([...fig.querySelectorAll("figcaption button")].map((b) => b.textContent)).toEqual(["Deposited", "Interest"]);
    const cols = [...fig.querySelectorAll("svg > rect")].filter((r) => r.getAttribute("fill") === "transparent");
    act(() => {
      fireEvent.pointerEnter(cols[cols.length - 1]);
    });
    expect(fig.querySelector(".chart-tip-title")!.textContent).toBe("Month 42");
  });

  it("reacts to input, shows on-track and invalid notices", () => {
    const d = mount(SavingsGoalCalculator);
    d.set("#rate", "0");
    expect(d.text("#monthly-value")).toBe("$500.00");
    d.set("#current", "25000");
    expect(d.q("#on-track")).not.toBeNull();
    expect(d.text("#monthly-value")).toBe("$0.00");
    d.set("#years", "0");
    expect(d.q("#problem")).not.toBeNull();
    d.set("#months", "6");
    expect(d.q("#problem")).toBeNull();
  });
});

describe("CreditCardCalculator", () => {
  it("shows the default payoff and minimum-payment comparison", () => {
    const d = mount(CreditCardCalculator);
    expect(d.text("#headline")).toBe("2 years 10 months");
    expect(d.text("#interest-value")).toBe("$1,749.88");
    expect(d.text("#months-value")).toBe("34");
    expect(d.text("#min-time")).toBe("16 years 6 months");
    expect(d.text("#saved-value")).toBe("$4,968.43");
    expect(d.q("#schedule")!.querySelectorAll("tbody tr")).toHaveLength(3);
    d.click("#show-monthly");
    expect(d.q("#schedule")!.querySelectorAll("tbody tr")).toHaveLength(34);
  });

  it("shows a notice when the payment does not cover the interest", () => {
    const d = mount(CreditCardCalculator);
    d.set("#payment", "90");
    expect(d.q("#never")).not.toBeNull();
    expect(d.text("#never")).toContain("$91.67");
    expect(d.text("#headline")).toBe("-");
    expect(d.q("#schedule")).toBeNull();
  });

  it("pay-off-by-a-date mode finds the payment", () => {
    const d = mount(CreditCardCalculator);
    d.click('[data-mode="months"]');
    d.set("#months", "12");
    expect(d.text("#headline")).toBe("$467.97");
    expect(d.text("#interest-value")).toBe("$615.66");
    expect(d.text("#months-value")).toBe("12");
  });
});
