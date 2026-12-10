// Freelance rate calculator, Rate to salary mode: the reverse formula checked
// against hand-worked values, the round trip back through freelanceRate, and
// render tests of the new tab and its share link. The Salary to rate mode is
// covered by tests/parity/business.test.tsx and tests/verify/business-health.test.tsx.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Freelance from "@/calculators/business/freelance-rate";
import { freelanceRate, freelanceSalary, freelanceSalaryProblem } from "@/formulas/business";
import { shareUrl } from "@/lib/share-inputs";

afterEach(() => window.history.replaceState({}, "", "/"));

describe("rate to salary formula", () => {
  it("article example: 550 a day x 180 days - 9,000 costs", () => {
    const r = freelanceSalary(550, "day", 180, 9000);
    expect(r.revenue).toBe(99000);
    expect(r.salary).toBe(90000);
    expect(r.monthly).toBe(7500);
    expect(r.billableHours).toBe(1440);
    expect(r.hourly).toBe(68.75);
    expect(r.daily).toBe(550);
  });

  it("hourly: 70 x 1,300 h - 6,000 costs", () => {
    const r = freelanceSalary(70, "hour", 1300, 6000);
    expect(r.revenue).toBe(91000);
    expect(r.salary).toBe(85000);
    expect(r.billableHours).toBe(1300);
    expect(r.daily).toBe(560);
  });

  it("round trip: rate to salary and back gives the same rate", () => {
    for (const [rate, unit, billable, costs] of [
      [550, "day", 180, 9000],
      [600, "day", 150, 6000],
      [70, "hour", 1300, 6000],
      [123.45, "hour", 987.5, 0],
      [0, "day", 200, 5000],
    ] as const) {
      const s = freelanceSalary(rate, unit, billable, costs);
      // Salary before tax is take-home at a 0% tax rate in the other mode.
      const back = freelanceRate(s.salary, costs, 0, s.billableHours, 1);
      expect(back.rate).toBeCloseTo(s.hourly, 9);
      expect(back.daily).toBeCloseTo(s.daily, 9);
      if (unit === "day") expect(back.daily).toBeCloseTo(rate, 9);
      else expect(back.rate).toBeCloseTo(rate, 9);
    }
    // And salary to rate to salary: the article's 75,000 + 12,000 over 1,150 h at 0% tax.
    const f = freelanceRate(75000, 12000, 0, 46, 25);
    expect(freelanceSalary(f.rate, "hour", f.billableHours, 12000).salary).toBeCloseTo(75000, 6);
  });

  it("negative inputs are a problem; zero is fine", () => {
    expect(freelanceSalaryProblem(0, 0, 0)).toBeNull();
    expect(freelanceSalaryProblem(-1, 100, 0)).not.toBeNull();
    expect(freelanceSalaryProblem(500, -1, 0)).not.toBeNull();
    expect(freelanceSalaryProblem(500, 100, -1)).not.toBeNull();
  });
});

describe("rate to salary tab", () => {
  function mount() {
    const { container } = render(<Freelance />);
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
    const val = (s: string) => (q(s) as HTMLInputElement).value;
    return { q, text, set, click, val };
  }

  it("opens on Salary to rate, unchanged", () => {
    const d = mount();
    expect(d.text("#rate")).toBe("$95.56/h");
    expect(d.q("#salary")).toBeNull();
    expect(shareUrl()).toBe(window.location.origin + "/");
  });

  it("default: 600 a day x 150 days - 6,000 = 84,000", () => {
    const d = mount();
    d.click('[data-mode="salary"]');
    expect(d.q("#rate")).toBeNull();
    expect(d.text("#salary")).toBe("$84,000.00");
    expect(d.text("#revenue")).toBe("$90,000.00");
    expect(d.text("#monthly")).toBe("$7,000.00");
    expect(d.text("#revHourly")).toBe("$75.00");
    expect(d.text("#revHours")).toBe("1200 hrs");
    expect(shareUrl()).toBe(window.location.origin + "/?mode=salary");
  });

  it("switching to hourly converts the rate and billable time", () => {
    const d = mount();
    d.click('[data-mode="salary"]');
    d.click('[data-mode="hour"]');
    expect(d.val("#revRate")).toBe("75");
    expect(d.val("#revBillable")).toBe("1200");
    expect(d.text("#salary")).toBe("$84,000.00");
    expect(d.text("#revDaily")).toBe("$600.00");
    d.click('[data-mode="day"]');
    expect(d.val("#revRate")).toBe("600");
    expect(d.val("#revBillable")).toBe("150");
  });

  it("a shared link opens the tab with its inputs", () => {
    window.history.replaceState({}, "", "/business/freelance-rate?mode=salary&per=hour&rate=70&billable=1300&costs=6000");
    const d = mount();
    expect(d.text("#salary")).toBe("$85,000.00");
    expect(d.text("#revenue")).toBe("$91,000.00");
    expect(d.text("#revDaily")).toBe("$560.00");
    expect(shareUrl()).toBe(window.location.origin + "/business/freelance-rate?mode=salary&per=hour&rate=70&billable=1300");
  });

  it("negative input shows the notice and dashes; costs above billings warn", () => {
    const d = mount();
    d.click('[data-mode="salary"]');
    d.set("#revRate", "-5");
    expect(d.q("#problem")).not.toBeNull();
    expect(d.text("#salary")).toBe("-");
    expect(d.text("#revHours")).toBe("-");
    d.set("#revRate", "30");
    // 30 x 150 = 4,500 billed, less 6,000 costs = -1,500.
    expect(d.q("#problem")).toBeNull();
    expect(d.q("#loss")).not.toBeNull();
    expect(d.text("#salary")).toBe("-$1,500.00");
  });
});
