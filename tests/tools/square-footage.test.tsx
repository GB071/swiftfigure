// Square footage calculator: formula against hand-worked areas, share-link
// rows, and a render test.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import SquareFootageCalculator from "@/calculators/construction/square-footage-calculator";
import { decodeRows, encodeRows, shapeArea, squareFootage, squareFootageProblem, toSquareFeet } from "@/formulas/square-footage";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);
afterEach(() => window.history.replaceState({}, "", "/"));

describe("square footage formula", () => {
  it("shape areas", () => {
    close(shapeArea({ shape: "rect", dims: [12, 14] }), 168);
    close(shapeArea({ shape: "triangle", dims: [10, 6] }), 30);
    close(shapeArea({ shape: "circle", dims: [8] }), 16 * Math.PI); // pi r^2, r = 4
    close(shapeArea({ shape: "trapezoid", dims: [4, 6, 3] }), 15);
  });

  it("units are exact: 1 m = 1 / 0.3048 ft", () => {
    close(toSquareFeet(1, "m"), 1 / 0.3048 ** 2, 9); // 10.7639...
    close(toSquareFeet(144, "in"), 1);
    close(toSquareFeet(1, "yd"), 9);
    close(toSquareFeet(10000, "cm"), 1 / 0.3048 ** 2, 9);
  });

  it("several areas, waste and price", () => {
    const base = { unit: "ft" as const, wastePct: 10, price: 4.5, priceUnit: "sqft" as const };
    const r = squareFootage({ ...base, rows: [{ shape: "rect", dims: [20, 12] }, { shape: "rect", dims: [10, 8] }] });
    close(r.sqft, 320);
    close(r.withWasteSqFt, 352);
    close(r.cost, 352 * 4.5);
    close(r.sqyd, 320 / 9);
    // Priced per square yard: 168 sq ft = 18.666.. sq yd at $30.
    close(squareFootage({ ...base, wastePct: 0, price: 30, priceUnit: "sqyd", rows: [{ shape: "rect", dims: [12, 14] }] }).cost, 560);
    // Metric: 14 sq m at 25 per sq m with 10% extra = 385.
    close(squareFootage({ ...base, unit: "m", price: 25, priceUnit: "sqm", rows: [{ shape: "rect", dims: [4, 3.5] }] }).cost, 385, 6);
  });

  it("problems", () => {
    const base = { unit: "ft" as const, wastePct: 0, price: 0, priceUnit: "sqft" as const };
    expect(squareFootageProblem({ ...base, rows: [{ shape: "rect", dims: [12, 0] }] })).toMatch(/area 1/);
    expect(squareFootageProblem({ ...base, rows: [{ shape: "rect", dims: [12, 14] }, { shape: "circle", dims: [] }] })).toMatch(/area 2/);
    expect(squareFootageProblem({ ...base, rows: [{ shape: "rect", dims: [12, 14] }] })).toBeNull();
  });

  it("rows survive a share link and bad ones are refused", () => {
    const rows = [
      { shape: "rect" as const, dims: ["12.5", "10"] },
      { shape: "circle" as const, dims: ["8"] },
      { shape: "trapezoid" as const, dims: ["4", "6", "3"] },
    ];
    expect(encodeRows(rows)).toBe("r12.5x10_c8_z4x6x3");
    expect(decodeRows("r12.5x10_c8_z4x6x3")).toEqual(rows);
    expect(decodeRows("r12")).toBeNull(); // rectangle needs two
    expect(decodeRows("c8x2")).toBeNull(); // circle takes one
    expect(decodeRows("q1x2")).toBeNull();
    expect(decodeRows("r1x2;alert(1)")).toBeNull();
  });
});

describe("square footage component", () => {
  const mount = () => {
    const { container } = render(<SquareFootageCalculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) => act(() => void fireEvent.change(q(s)!, { target: { value } }));
    const click = (s: string) => act(() => void fireEvent.click(q(s)!));
    return { q, text, set, click };
  };

  it("default 12 x 14 ft room", () => {
    const d = mount();
    expect(d.text("#total-sqft")).toBe("168.00 sq ft");
    expect(d.text("#total-sqm")).toBe("15.61 m²");
    expect(d.text("#total-sqyd")).toBe("18.67 sq yd");
    expect(d.q("#cost")).toBeNull();
  });

  it("adding an area adds to the total", () => {
    const d = mount();
    d.click("#add-area");
    d.set("#dim-1-0", "8");
    d.set("#dim-1-1", "6");
    expect(d.text("#total-sqft")).toBe("216.00 sq ft");
    expect(d.text("#area-1")).toBe("48.00 sq ft");
  });

  it("waste and price from a shared link", () => {
    window.history.replaceState({}, "", "/construction/square-footage-calculator?areas=r12x14&waste=10&price=4.5");
    const d = mount();
    expect(d.text("#buy-sqft")).toBe("184.80 sq ft (17.17 m²)");
    expect(d.text("#cost")).toBe("$831.60");
  });

  it("an empty measurement shows a notice", () => {
    const d = mount();
    d.set("#dim-0-1", "");
    expect(d.text("#total-sqft")).toBe("-");
    expect(d.text("#problem")).toMatch(/area 1/);
  });
});
