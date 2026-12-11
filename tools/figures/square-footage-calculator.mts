// Figures for src/content/construction/square-footage-calculator.ts.
// Run: node tools/figures/square-footage-calculator.mts
// Uses the calculator's own functions; areas to 2 decimals.
import { shapeArea, squareFootage, SQ_M_PER_SQ_FT, toSquareFeet, type AreaRow, type SquareFootageInput } from "../../src/formulas/square-footage.ts";
import { fmtNum } from "../../src/lib/format.ts";

const a = (x: number) => fmtNum(x, 2);
const run = (label: string, i: Partial<SquareFootageInput> & { rows: AreaRow[] }) => {
  const r = squareFootage({ unit: "ft", wastePct: 0, price: 0, priceUnit: "sqft", ...i });
  console.log(
    `${label}: rows ${r.rowSqFt.map(a).join(" + ")} = ${a(r.sqft)} sq ft | ${a(r.sqm)} sq m | ${a(r.sqyd)} sq yd | with waste ${a(r.withWasteSqFt)} sq ft (${a(r.withWasteSqm)} sq m) | cost ${fmtNum(r.cost, 2)}`,
  );
  return r;
};

console.log("== Units");
console.log(`1 sq ft = ${SQ_M_PER_SQ_FT} sq m | 1 sq m = ${fmtNum(1 / SQ_M_PER_SQ_FT, 4)} sq ft | 1 sq yd = 9 sq ft = ${fmtNum(9 * SQ_M_PER_SQ_FT, 4)} sq m`);
console.log(`1 acre = 43,560 sq ft = ${a(43560 * SQ_M_PER_SQ_FT)} sq m`);

console.log("\n== Default");
run("12 x 14 ft room", { rows: [{ shape: "rect", dims: [12, 14] }] });

console.log("\n== Shapes (feet)");
run("triangle base 10 height 6", { rows: [{ shape: "triangle", dims: [10, 6] }] });
run("circle diameter 8", { rows: [{ shape: "circle", dims: [8] }] });
run("trapezoid 4 and 6, height 3", { rows: [{ shape: "trapezoid", dims: [4, 6, 3] }] });

console.log("\n== Inches to feet: 12 ft 6 in = 12.5 ft");
run("12.5 x 10 ft", { rows: [{ shape: "rect", dims: [12.5, 10] }] });

console.log("\n== L-shaped room split into two rectangles: 20 x 12 and 10 x 8");
run("L-shape", { rows: [{ shape: "rect", dims: [20, 12] }, { shape: "rect", dims: [10, 8] }] });

console.log("\n== Whole floor: living 18 x 15, kitchen 12 x 11, bedroom 12 x 14, bath 8 x 6");
run("floor", {
  rows: [
    { shape: "rect", dims: [18, 15] },
    { shape: "rect", dims: [12, 11] },
    { shape: "rect", dims: [12, 14] },
    { shape: "rect", dims: [8, 6] },
  ],
});

console.log("\n== Flooring: 12 x 14 at $4.50 per sq ft, 0% and 10% waste");
run("no waste", { rows: [{ shape: "rect", dims: [12, 14] }], price: 4.5 });
run("10% waste", { rows: [{ shape: "rect", dims: [12, 14] }], price: 4.5, wastePct: 10 });

console.log("\n== Metric: 4 x 3.5 m room; carpet at GBP 25 per sq m with 10% waste");
run("4 x 3.5 m", { rows: [{ shape: "rect", dims: [4, 3.5] }], unit: "m" });
run("4 x 3.5 m carpet", { rows: [{ shape: "rect", dims: [4, 3.5] }], unit: "m", price: 25, priceUnit: "sqm", wastePct: 10 });

console.log("\n== Carpet priced per square yard: 12 x 14 ft at $30 per sq yd");
run("per sq yd", { rows: [{ shape: "rect", dims: [12, 14] }], price: 30, priceUnit: "sqyd" });

console.log("\n== Common room sizes (feet) in sq ft and sq m");
for (const [l, w] of [[10, 10], [10, 12], [12, 12], [12, 14], [14, 16], [15, 20], [20, 20]]) {
  const ft = shapeArea({ shape: "rect", dims: [l, w] });
  console.log(`${l} x ${w}: ${a(ft)} sq ft = ${a(ft * SQ_M_PER_SQ_FT)} sq m`);
}

console.log("\n== Inches input: 144 x 168 in");
console.log(a(toSquareFeet(shapeArea({ shape: "rect", dims: [144, 168] }), "in")), "sq ft");
console.log("150 x 120 in (12 ft 6 in x 10 ft):", a(toSquareFeet(shapeArea({ shape: "rect", dims: [150, 120] }), "in")), "sq ft");
