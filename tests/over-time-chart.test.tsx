// Shared over-time chart: axis maths and rendering.
import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Donut, OverTimeChart } from "@/components/charts";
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
    expect(container.querySelector("svg")!.getAttribute("aria-label")).toBe("Balance by year. Use the left and right arrow keys to read each value.");
    expect(container.querySelector("figcaption")!.textContent).toBe("PrincipalInterestBalance");
    expect(container.textContent).toContain("$1k"); // axis top for a 900 line
  });

  // Hover, tap and keyboard read-out (2026-12-11).
  const chart = () =>
    render(
      <OverTimeChart
        title="Balance by year"
        labels={["0", "1", "2"]}
        period="Year"
        bars={[
          { label: "Principal", color: "#111", values: [0, 1200, 1300] },
          { label: "Interest", color: "#222", values: [0, 400, 300] },
        ]}
        line={{ label: "Balance", color: "#333", values: [2500, 1300, 0] }}
        prefix="$"
      />,
    );
  const hit = (c: HTMLElement) => [...c.querySelectorAll("svg > rect")].filter((r) => r.getAttribute("fill") === "transparent");

  it("shows no read-out until a period is hovered or tapped", () => {
    const { container } = chart();
    expect(container.querySelector(".chart-tip")).toBeNull();
    expect(hit(container).length).toBe(3);
  });

  it("hover shows that period's values in a box", () => {
    const { container } = chart();
    fireEvent.pointerEnter(hit(container)[1]);
    const tip = container.querySelector(".chart-tip")!;
    expect(tip.querySelector(".chart-tip-title")!.textContent).toBe("Year 1");
    expect([...tip.querySelectorAll(".chart-tip-row")].map((r) => r.textContent)).toEqual(["Principal$1,200", "Interest$400", "Balance$1,300"]);
    expect(container.querySelectorAll('circle[r="5"]')).toHaveLength(1); // larger dot on the hovered point
    expect(container.querySelectorAll('circle[r="3.5"]')).toHaveLength(2); // the other points keep their small dots
  });

  it("a tap elsewhere on the page closes it", () => {
    const { container } = chart();
    fireEvent.pointerDown(hit(container)[2]);
    expect(container.querySelector(".chart-tip-title")!.textContent).toBe("Year 2");
    fireEvent.pointerDown(document.body);
    expect(container.querySelector(".chart-tip")).toBeNull();
  });

  it("arrow keys step through periods and announce them", () => {
    const { container } = chart();
    const svg = container.querySelector("svg")!;
    expect(svg.getAttribute("tabindex")).toBe("0");
    fireEvent.keyDown(svg, { key: "ArrowRight" });
    expect(container.querySelector(".chart-tip-title")!.textContent).toBe("Year 0");
    fireEvent.keyDown(svg, { key: "End" });
    expect(container.querySelector(".chart-tip-title")!.textContent).toBe("Year 2");
    expect(container.querySelector("[aria-live]")!.textContent).toBe("Year 2, Principal $1,300, Interest $300, Balance $0");
    fireEvent.keyDown(svg, { key: "ArrowLeft" });
    expect(container.querySelector(".chart-tip-title")!.textContent).toBe("Year 1");
  });
});

describe("OverTimeChart legend switches series on and off", () => {
  const draw = () =>
    render(
      <OverTimeChart
        title="Balance by year"
        labels={["1", "2"]}
        period="Year"
        bars={[
          { label: "Principal", color: "#111", values: [1200, 1300] },
          { label: "Interest", color: "#222", values: [400, 300] },
        ]}
        line={{ label: "Balance", color: "#333", values: [25000, 0] }}
        prefix="$"
      />,
    );
  const btn = (c: HTMLElement, name: string) => [...c.querySelectorAll("figcaption button")].find((b) => b.textContent === name)!;
  const barRects = (c: HTMLElement) => c.querySelectorAll("svg > g rect").length;

  it("legend items are buttons, all on at first", () => {
    const { container } = draw();
    expect([...container.querySelectorAll("figcaption button")].map((b) => b.getAttribute("aria-pressed"))).toEqual(["true", "true", "true"]);
    expect(barRects(container)).toBe(4);
  });

  it("hiding a series removes it from the chart and the read-out, and the axis rescales", () => {
    const { container } = draw();
    expect(container.textContent).toContain("$30k"); // the balance line (25,000) sets the axis
    fireEvent.click(btn(container, "Balance"));
    expect(btn(container, "Balance").getAttribute("aria-pressed")).toBe("false");
    expect(container.querySelector("polyline")).toBeNull();
    expect(container.textContent).not.toContain("$30k");
    expect(container.textContent).toContain("$2k"); // bars only: 1,600 rounds up to 2k
    fireEvent.click(btn(container, "Interest"));
    expect(barRects(container)).toBe(2);
    fireEvent.pointerEnter([...container.querySelectorAll("svg > rect")].filter((r) => r.getAttribute("fill") === "transparent")[0]);
    expect([...container.querySelectorAll(".chart-tip-row")].map((r) => r.textContent)).toEqual(["Principal$1,200"]);
    fireEvent.click(btn(container, "Interest"));
    expect(barRects(container)).toBe(4);
  });

  it("the last series still on cannot be switched off", () => {
    const { container } = draw();
    fireEvent.click(btn(container, "Balance"));
    fireEvent.click(btn(container, "Interest"));
    fireEvent.click(btn(container, "Principal"));
    expect(btn(container, "Principal").getAttribute("aria-pressed")).toBe("true");
    expect(barRects(container)).toBe(2);
  });
});

describe("line equal to the bar total", () => {
  it("is left out of the drawing and legend but kept in the read-out", () => {
    const bars = [
      { label: "Paid in", color: "#111", values: [100, 200] },
      { label: "Growth", color: "#222", values: [5, 20] },
    ];
    const { container } = render(<OverTimeChart title="t" labels={["1", "2"]} bars={bars} line={{ label: "Total value", color: "#333", values: [105, 220] }} prefix="$" />);
    expect(container.querySelector("polyline")).toBeNull();
    expect([...container.querySelectorAll("figcaption button")].map((b) => b.textContent)).toEqual(["Paid in", "Growth"]);
    fireEvent.pointerDown(container.querySelectorAll("svg > rect[fill=transparent]")[1]);
    expect([...container.querySelectorAll(".chart-tip-row")].map((r) => r.textContent)).toEqual(["Paid in$200", "Growth$20", "Total value$220"]);
  });
  it("a line with its own meaning (a balance) is still drawn", () => {
    const bars = [{ label: "Principal", color: "#111", values: [100, 100] }];
    const { container } = render(<OverTimeChart title="t" labels={["1", "2"]} bars={bars} line={{ label: "Balance", color: "#333", values: [900, 800] }} prefix="$" />);
    expect(container.querySelector("polyline")).not.toBeNull();
  });
});

describe("Donut read-out", () => {
  const segs = [
    { value: 300, color: "#111", label: "Fees" },
    { value: 100, color: "#222", label: "Tax" },
    { value: 0, color: "#333", label: "Other" },
  ];
  it("labelled segments show name, amount and share on hover", () => {
    const { container } = render(<Donut segments={segs} format={(n) => "$" + n} />);
    expect(container.querySelectorAll(".donut-slice").length).toBe(2); // zero skipped
    // Filled slices, not dashed circles (Android drew a wedge at a dash end).
    expect(container.querySelector("[stroke-dasharray]")).toBeNull();
    fireEvent.pointerEnter(container.querySelectorAll(".donut-slice")[1]);
    expect([...container.querySelectorAll("text")].map((t) => t.textContent)).toEqual(["Tax", "$100", "25.0%"]);
    fireEvent.pointerDown(document.body);
    expect(container.querySelectorAll("text").length).toBe(0);
  });
  it("a money symbol formats amounts as whole dollars", () => {
    const { container } = render(<Donut money="$" segments={[{ value: 1234.56, color: "#111", label: "Loan" }, { value: 400, color: "#222", label: "Interest" }]} />);
    fireEvent.pointerEnter(container.querySelectorAll(".donut-slice")[0]);
    expect([...container.querySelectorAll("text")].map((t) => t.textContent)).toEqual(["Loan", "$1,235", "75.5%"]);
  });
  it("without labels or a formatter it stays a plain picture", () => {
    const { container } = render(<Donut segments={segs.map(({ value, color }) => ({ value, color }))} centerLabel="Total" />);
    fireEvent.pointerEnter(container.querySelectorAll(".donut-slice")[0]);
    expect([...container.querySelectorAll("text")].map((t) => t.textContent)).toEqual(["Total"]);
  });
});
