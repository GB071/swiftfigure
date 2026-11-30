// Unit conversions for the length, weight, temperature and speed/distance/time
// tools. Exact ports of the static pages' factor tables and rounding
// (results go through toPrecision(8) and parseFloat).

/** Metres per unit. */
export const LENGTH_UNITS: Record<string, number> = {
  "Millimeter (mm)": 0.001,
  "Centimeter (cm)": 0.01,
  "Meter (m)": 1,
  "Kilometer (km)": 1000,
  "Inch (in)": 0.0254,
  "Foot (ft)": 0.3048,
  "Yard (yd)": 0.9144,
  "Mile (mi)": 1609.344,
  "Nautical mile": 1852,
};

/** Kilograms per unit. */
export const WEIGHT_UNITS: Record<string, number> = {
  "Milligram (mg)": 0.000001,
  "Gram (g)": 0.001,
  "Kilogram (kg)": 1,
  "Metric ton": 1000,
  "Ounce (oz)": 0.0283495,
  "Pound (lb)": 0.453592,
  "Stone (st)": 6.35029,
  "Short ton (US)": 907.185,
  "Long ton (UK)": 1016.05,
};

/** Length: value -> metres -> target, as the length page does it. */
export function convertLength(v: number, from: string, to: string): number {
  const base = v * LENGTH_UNITS[from];
  return parseFloat((base / LENGTH_UNITS[to]).toPrecision(8));
}

/** Weight: (v * from) / to, as the weight page does it (no intermediate). */
export function convertWeight(v: number, from: string, to: string): number {
  return parseFloat(((v * WEIGHT_UNITS[from]) / WEIGHT_UNITS[to]).toPrecision(8));
}

export type TempUnit = "C" | "F" | "K" | "R";

export function toCelsius(v: number, u: string): number {
  return u === "C" ? v : u === "F" ? ((v - 32) * 5) / 9 : u === "K" ? v - 273.15 : ((v - 491.67) * 5) / 9;
}

export function fromCelsius(c: number, u: string): number {
  return u === "C" ? c : u === "F" ? (c * 9) / 5 + 32 : u === "K" ? c + 273.15 : ((c + 273.15) * 9) / 5;
}

export function convertTemperature(v: number, from: string, to: string): number {
  return parseFloat(fromCelsius(toCelsius(v, from), to).toPrecision(8));
}

/* ------------------------------------------------- Speed, distance, time */

/** SI factors: metres, seconds, metres per second. */
export const DISTANCE_F: Record<string, number> = { km: 1000, mi: 1609.344, m: 1, ft: 0.3048 };
export const TIME_F: Record<string, number> = { h: 3600, min: 60, s: 1 };
export const SPEED_F: Record<string, number> = { kmh: 1 / 3.6, mph: 0.44704, ms: 1 };

export type SdtMode = "speed" | "distance" | "time";

/**
 * Result for the chosen mode in the chosen output unit, plus its label,
 * formatted as the static page did (2 decimals and unit name).
 */
export function speedDistanceTime(
  mode: SdtMode,
  distance: number,
  dUnit: string,
  time: number,
  tUnit: string,
  speed: number,
  sUnit: string,
): { label: string; text: string; value: number } {
  const d = distance * DISTANCE_F[dUnit];
  const t = time * TIME_F[tUnit];
  const s = speed * SPEED_F[sUnit];
  if (mode === "speed") {
    const value = (t ? d / t : 0) / SPEED_F[sUnit];
    return { label: "Speed", value, text: value.toFixed(2) + " " + sUnit.replace("kmh", "km/h").replace("mph", "mph").replace("ms", "m/s") };
  }
  if (mode === "distance") {
    const value = (s * t) / DISTANCE_F[dUnit];
    return { label: "Distance", value, text: value.toFixed(2) + " " + dUnit };
  }
  const value = (s ? d / s : 0) / TIME_F[tUnit];
  return { label: "Time", value, text: value.toFixed(2) + " " + tUnit };
}
