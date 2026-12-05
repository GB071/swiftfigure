// Square footage: total floor area of one or more areas (rooms, parts of an
// L-shaped room, a round bay), with optional waste allowance and cost.
// Used by the Square Footage Calculator and its figure script
// (tools/figures/square-footage-calculator.mts).
//
// Length units are exact by definition: 1 ft = 0.3048 m, 1 in = 1/12 ft,
// 1 yd = 3 ft. So 1 sq ft = 0.09290304 sq m and 1 sq yd = 9 sq ft.

export type LengthUnit = "ft" | "in" | "yd" | "m" | "cm";
export const LENGTH_UNITS: Record<LengthUnit, { label: string; short: string; feet: number }> = {
  ft: { label: "Feet", short: "ft", feet: 1 },
  in: { label: "Inches", short: "in", feet: 1 / 12 },
  yd: { label: "Yards", short: "yd", feet: 3 },
  m: { label: "Meters", short: "m", feet: 1 / 0.3048 },
  cm: { label: "Centimeters", short: "cm", feet: 1 / 30.48 },
};

export const SQ_M_PER_SQ_FT = 0.09290304;

export type Shape = "rect" | "triangle" | "circle" | "trapezoid";
export const SHAPES: Record<Shape, { label: string; dims: string[] }> = {
  rect: { label: "Rectangle or square", dims: ["Length", "Width"] },
  triangle: { label: "Triangle", dims: ["Base", "Height"] },
  circle: { label: "Circle", dims: ["Diameter"] },
  trapezoid: { label: "Trapezoid", dims: ["Side a", "Side b", "Height"] },
};

export type AreaRow = { shape: Shape; dims: number[] };

/** Area of one shape in the square of the unit its dimensions are in. */
export function shapeArea(row: AreaRow): number {
  const [a = 0, b = 0, c = 0] = row.dims;
  switch (row.shape) {
    case "rect":
      return a * b;
    case "triangle":
      return (a * b) / 2;
    case "circle":
      return (Math.PI * a * a) / 4;
    case "trapezoid":
      return ((a + b) / 2) * c;
  }
}

/** Square feet from an area in (unit)². */
export const toSquareFeet = (area: number, unit: LengthUnit) => area * LENGTH_UNITS[unit].feet ** 2;

export type AreaUnit = "sqft" | "sqm" | "sqyd";
export const AREA_UNITS: Record<AreaUnit, { label: string; perSqFt: number }> = {
  sqft: { label: "sq ft", perSqFt: 1 },
  sqm: { label: "sq m", perSqFt: SQ_M_PER_SQ_FT },
  sqyd: { label: "sq yd", perSqFt: 1 / 9 },
};

export type SquareFootageInput = {
  rows: AreaRow[];
  unit: LengthUnit;
  /** Extra to buy for cuts and mistakes, %. */
  wastePct: number;
  /** Price per priceUnit; 0 for none. */
  price: number;
  priceUnit: AreaUnit;
};

export function squareFootage(i: SquareFootageInput) {
  const rowSqFt = i.rows.map((r) => toSquareFeet(shapeArea(r), i.unit));
  const sqft = rowSqFt.reduce((s, x) => s + x, 0);
  const withWasteSqFt = sqft * (1 + i.wastePct / 100);
  const priced = withWasteSqFt * AREA_UNITS[i.priceUnit].perSqFt;
  return {
    rowSqFt,
    sqft,
    sqm: sqft * SQ_M_PER_SQ_FT,
    sqyd: sqft / 9,
    withWasteSqFt,
    withWasteSqm: withWasteSqFt * SQ_M_PER_SQ_FT,
    cost: i.price > 0 ? priced * i.price : 0,
  };
}

/** Reason the inputs cannot be used, or null. */
export function squareFootageProblem(i: SquareFootageInput): string | null {
  for (const [n, r] of i.rows.entries()) {
    const need = SHAPES[r.shape].dims.length;
    for (let k = 0; k < need; k++) if (!(r.dims[k] > 0)) return `Enter every measurement for area ${n + 1} above zero.`;
  }
  if (i.wastePct < 0) return "The waste allowance cannot be negative.";
  return null;
}

// Rows in a shared link: "r12x14_c8_t10x6_z4x6x3".
const CODE: Record<Shape, string> = { rect: "r", triangle: "t", circle: "c", trapezoid: "z" };
const SHAPE_OF: Record<string, Shape> = { r: "rect", t: "triangle", c: "circle", z: "trapezoid" };
const NUM = "\\d{1,7}(?:\\.\\d{1,4})?";
export const ROWS_PATTERN = new RegExp(`^[rtcz]${NUM}(?:x${NUM}){0,2}(?:_[rtcz]${NUM}(?:x${NUM}){0,2}){0,19}$`);

export const encodeRows = (rows: { shape: Shape; dims: string[] }[]) =>
  rows.map((r) => CODE[r.shape] + r.dims.slice(0, SHAPES[r.shape].dims.length).map((d) => d || "0").join("x")).join("_");

/** Rows from a shared link, or null if any part does not fit its shape. */
export function decodeRows(s: string): { shape: Shape; dims: string[] }[] | null {
  if (!ROWS_PATTERN.test(s)) return null;
  const out: { shape: Shape; dims: string[] }[] = [];
  for (const part of s.split("_")) {
    const shape = SHAPE_OF[part[0]];
    const dims = part.slice(1).split("x");
    if (dims.length !== SHAPES[shape].dims.length) return null;
    out.push({ shape, dims });
  }
  return out;
}
