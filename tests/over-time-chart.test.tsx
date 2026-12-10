// Shared over-time chart: axis maths and rendering.
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { OverTimeChart } from "@/components/charts";
import { compactNumber, labelEvery, niceScale } from "@/lib/charts";

describe("axis helpers", () => {
  it("nice scale rounds up to 1/2/2.5/5 steps", () => {
    expect(niceScale(87)).toEqual({ max: 100, step: 25 });
    expect(niceScale(100)).toEqual({ max: 100, step: 25 });
    expect(niceScale(18000)).toEqual({ max: 20000, step: 5000 });
    expect(niceScale(3.2)).toEqual({ max: 4, step: 1 });
    expect(niceScale(0)).toEqual({ max: 1, step: 0.25 });
  });
  it("labels thin out but keep first and last", () => {
    expect(labelEvery(10, 12)).toBe(1);
    expect(labelEvery(30, 12)).toBe(3); // 29 gaps / 11 = 2.6 -> 3
  });
  it("compact numbers", () => {
    expect(compactNumber(950)).toBe("950");
    expect(compactNumber(12500)).toBe("13k");
    expect(compactNumber(2500)).toBe("2.5k");
    expect(compactNumber(1200000)).toBe("1.2M");
    expect(compactNumber(-5000)).toBe("-5k");
  });
});

describe("OverTimeChart", () => {
  it("draws one stacked bar per period, a line and a legend", () => {
    const { container } = render(
      <OverTimeChart
        title="Balance by year"
        labels={["1", "2", "3"]}
        bars={[
          { label: "Principal", color: "#111", values: [100, 200, 300] },
          { label: "Interest", color: "#222", values: [50, 40, 0] },
        ]}
        line={{ label: "Balance", color: "#333", values: [900, 700, 400] }}
        prefix="$"
      />,
    );
    expect(container.querySelectorAll("svg > g rect").length).toBe(5); // the zero interest bar is skipped
    expect(container.querySelector("polyline")).not.toBeNull();
    expect(container.querySelector("svg")!.getAttribute("aria-label")).toBe("Balance by year");
    expect(container.querySelector("figcaption")!.textContent).toBe("PrincipalInterestBalance");
    expect(container.textContent).toContain("$1k"); // axis top for a 900 line
  });
});
