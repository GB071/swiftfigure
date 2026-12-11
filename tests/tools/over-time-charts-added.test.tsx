// Over-time charts added on 2026-12-11 to tools that had a year-by-year table
// but no chart. Each chart must read from the same rows as its table: hover the
// last period and the box must show the table's last-row figures (whole units,
// rounded from the table's cents).
import { act, fireEvent, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";
import Mortgage from "@/calculators/financial/mortgage-calculator";
import K401 from "@/calculators/financial/401k-calculator";
import CreditCard from "@/calculators/financial/credit-card-payoff-calculator";
import MutualFund from "@/calculators/financial/mutual-fund-calculator";
import Inflation from "@/calculators/financial/inflation-calculator";
import Cagr from "@/calculators/financial/cagr-calculator";
import SavingsGoal from "@/calculators/financial/savings-goal-calculator";

const whole = (cell: string) => "$" + Math.round(Number(cell.replace(/[$,]/g, ""))).toLocaleString("en-US");

function lastPeriod(C: ComponentType, table: string) {
  const { container } = render(<C />);
  const fig = container.querySelector("figure.over-time-chart");
  expect(fig, "chart is drawn").not.toBeNull();
  const cols = [...fig!.querySelectorAll("svg > rect")].filter((r) => r.getAttribute("fill") === "transparent");
  act(() => {
    fireEvent.pointerEnter(cols[cols.length - 1]);
  });
  const tip = Object.fromEntries(
    [...fig!.querySelectorAll(".chart-tip-row")].map((r) => [r.querySelector("span:nth-child(2)")!.textContent!, r.querySelector("strong")!.textContent!]),
  );
  const rows = container.querySelectorAll(`${table} tbody tr`);
  const cells = [...rows[rows.length - 1].querySelectorAll("td")].map((td) => td.textContent!);
  return { title: fig!.querySelector(".chart-tip-title")!.textContent, tip, cells };
}

describe("over-time charts match their tables", () => {
  it("Mortgage: last year's principal, interest and balance", () => {
    const { title, tip, cells } = lastPeriod(Mortgage, "#schedule");
    expect(title).toBe("Year " + cells[0]);
    expect(tip).toEqual({ "Principal paid": whole(cells[1]), "Interest paid": whole(cells[2]), Balance: whole(cells[3]) });
  });

  it("401(k): running totals add up to the end balance", () => {
    const { title, tip, cells } = lastPeriod(K401, "#schedule");
    expect(title).toBe("Year " + cells[0]);
    expect(tip.Balance).toBe(whole(cells[6]));
    const parts = ["Starting balance", "You paid in", "Employer paid in", "Growth"].map((k) => Number((tip[k] ?? "$0").replace(/[$,]/g, "")));
    // Each part is rounded on its own, so allow a dollar or two of rounding.
    expect(Math.abs(parts.reduce((a, b) => a + b, 0) - Number(tip.Balance.replace(/[$,]/g, "")))).toBeLessThanOrEqual(2);
  });

  it("Credit card payoff: last period's paid and interest, balance cleared", () => {
    const { tip, cells } = lastPeriod(CreditCard, "#schedule");
    const paid = Number(cells[1].replace(/[$,]/g, "")), interest = Number(cells[2].replace(/[$,]/g, ""));
    expect(tip["Interest paid"]).toBe(whole(cells[2]));
    expect(tip["Principal paid"]).toBe("$" + Math.round(paid - interest).toLocaleString("en-US"));
    expect(tip["Balance left"]).toBe("$0");
  });

  it("Mutual fund: value after fees and what fees have cost", () => {
    const { tip, cells } = lastPeriod(MutualFund, "#fee-table");
    expect(tip).toEqual({ "Value after fees": whole(cells[1]), "Fees have cost": whole(cells[3]) });
  });

  it("Inflation: future cost and purchasing power", () => {
    const { title, tip, cells } = lastPeriod(Inflation, "#schedule");
    expect(title).toBe("Year " + cells[0]);
    expect(tip).toEqual({ "Future cost": whole(cells[1]), "Purchasing power": whole(cells[2]) });
  });

  it("CAGR: value in the last year", () => {
    const { tip, cells } = lastPeriod(Cagr, "#year-table");
    expect(tip).toEqual({ Value: whole(cells[1]) });
  });

  it("Savings goal: balance in the last year", () => {
    const { tip, cells } = lastPeriod(SavingsGoal, "#schedule");
    expect(tip.Balance).toBe(whole(cells[3]));
  });
});
