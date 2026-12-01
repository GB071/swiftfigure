// Unit conversions for the length, weight, temperature and speed/distance/time
// tools. Ported from the static pages' factor tables and rounding (results
// go through toPrecision(8) and parseFloat). Fixed 2026-12-01: exact weight
// factors, temperatures below absolute zero rejected, and speed/distance/time
// rejects negative inputs and divisions by zero instead of showing 0.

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

/** Kilograms per unit. Exact (1959 international pound = 0.45359237 kg; oz = lb/16, st = 14 lb, short ton = 2000 lb, long ton = 2240 lb). The old page used 6-figure approximations, which showed wrong 7th-8th digits (1 short ton = 2000.0022 lb). */
export const WEIGHT_UNITS: Record<string, number> = {
  "Milligram (mg)": 0.000001,
  "Gram (g)": 0.001,
  "Kilogram (kg)": 1,
  "Metric ton": 1000,
  "Ounce (oz)": 0.028349523125,
  "Pound (lb)": 0.45359237,
  "Stone (st)": 6.35029318,
  "Short ton (US)": 907.18474,
  "Long ton (UK)": 1016.0469088,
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

/** Absolute zero in Celsius (0 K). */
export const ABSOLUTE_ZERO_C = -273.15;

/** True when `v` in unit `u` is colder than absolute zero (allowing float noise). */
export function belowAbsoluteZero(v: number, u: string): boolean {
  return toCelsius(v, u) < ABSOLUTE_ZERO_C - 1e-9;
}

/** Notice for an impossible temperature, or null. */
export function temperatureProblem(v: number, u: string): string | null {
  if (!belowAbsoluteZero(v, u)) return null;
  const limit = parseFloat(fromCelsius(ABSOLUTE_ZERO_C, u).toPrecision(8));
  const unit = u === "K" ? " K" : u === "R" ? " °R" : " °" + u;
  return `That is colder than absolute zero (${limit}${unit}), the lowest possible temperature. Enter ${limit}${unit} or more.`;
}

/** Converted temperature; NaN below absolute zero, which does not exist. */
export function convertTemperature(v: number, from: string, to: string): number {
  if (belowAbsoluteZero(v, from)) return NaN;
  return parseFloat(fromCelsius(toCelsius(v, from), to).toPrecision(8));
}

/* ------------------------------------------------- Speed, distance, time */

/** SI factors: metres, seconds, metres per second. */
export const DISTANCE_F: Record<string, number> = { km: 1000, mi: 1609.344, m: 1, ft: 0.3048 };
export const TIME_F: Record<string, number> = { h: 3600, min: 60, s: 1 };
export const SPEED_F: Record<string, number> = { kmh: 1 / 3.6, mph: 0.44704, ms: 1 };

export type SdtMode = "speed" | "distance" | "time";

/**
 * Why the inputs used by `mode` give no answer, or null: a negative input, or
 * a division by zero (no time for a speed, no speed for a time).
 */
export function sdtProblem(mode: SdtMode, distance: number, time: number, speed: number): string | null {
  const used = mode === "speed" ? [distance, time] : mode === "distance" ? [speed, time] : [distance, speed];
  if (used.some((v) => v < 0)) return "Distance, time and speed cannot be negative. Enter 0 or more.";
  if (mode === "speed" && time === 0) return "Enter a time of more than 0 to work out a speed.";
  if (mode === "time" && speed === 0) return "Enter a speed of more than 0 to work out a time. At zero speed the distance is never covered.";
  return null;
}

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
  if (sdtProblem(mode, distance, time, speed)) return { label: mode === "speed" ? "Speed" : mode === "distance" ? "Distance" : "Time", value: NaN, text: "-" };
  const d = distance * DISTANCE_F[dUnit];
  const t = time * TIME_F[tUnit];
  const s = speed * SPEED_F[sUnit];
  if (mode === "speed") {
    const value = d / t / SPEED_F[sUnit];
    return { label: "Speed", value, text: value.toFixed(2) + " " + sUnit.replace("kmh", "km/h").replace("mph", "mph").replace("ms", "m/s") };
  }
  if (mode === "distance") {
    const value = (s * t) / DISTANCE_F[dUnit];
    return { label: "Distance", value, text: value.toFixed(2) + " " + dUnit };
  }
  const value = d / s / TIME_F[tUnit];
  return { label: "Time", value, text: value.toFixed(2) + " " + tUnit };
}
