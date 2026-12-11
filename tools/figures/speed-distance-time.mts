// Figures for src/content/physics/speed-distance-time.ts.
// Run: node tools/figures/speed-distance-time.mts
import { speedDistanceTime } from "../../src/formulas/units.ts";

const hms = (sec: number) => {
  const s = Math.round(sec); // nearest second, halves up
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  const p = (n: number) => String(n).padStart(2, "0");
  return h ? `${h}:${p(m)}:${p(r)}` : `${m}:${p(r)}`;
};
console.log("== Pace table (pace min/km | km/h | 5 km | 10 km | marathon 42.195 km)");
for (const pace of [4, 5, 6, 7, 8]) {
  const kmh = 60 / pace;
  // Exact seconds in integer arithmetic (pace x 60 s x 42195 m / 1000), so a
  // half second rounds up consistently (5:00/km = 12658.5 s -> 3:30:59).
  const exact = (km1000: number) => (pace * 60 * km1000) / 1000;
  // Cross-check with the calculator's formula (time in seconds).
  const calc = speedDistanceTime("time", 42.195, "km", 0, "s", kmh, "kmh").value;
  if (Math.abs(calc - exact(42195)) > 1e-6) throw new Error("formula mismatch " + calc);
  console.log(`${pace}:00 | ${kmh.toFixed(1)} | ${hms(exact(5000))} | ${hms(exact(10000))} | ${hms(exact(42195))} (exact ${exact(42195)} s)`);
}
console.log("== Worked examples");
console.log("240 km in 3 h:", speedDistanceTime("speed", 240, "km", 3, "h", 0, "kmh").text);
console.log("25 km/h for 90 min:", speedDistanceTime("distance", 0, "km", 90, "min", 25, "kmh").text);
console.log("450 km at 90 km/h:", speedDistanceTime("time", 450, "km", 0, "h", 90, "kmh").text);
console.log("120 km in 1.5 h:", speedDistanceTime("speed", 120, "km", 1.5, "h", 0, "kmh").text);
console.log("== Unit conversions");
console.log("90 km/h in m/s:", speedDistanceTime("speed", 90, "km", 1, "h", 0, "ms").text);
console.log("100 km/h in mph:", speedDistanceTime("speed", 100, "km", 1, "h", 0, "mph").text);
console.log("60 mph in km/h:", speedDistanceTime("speed", 60, "mi", 1, "h", 0, "kmh").text);
console.log("60 mph in m/s:", speedDistanceTime("speed", 60, "mi", 1, "h", 0, "ms").text);
console.log("108 km/h in m/s:", speedDistanceTime("speed", 108, "km", 1, "h", 0, "ms").text);
console.log("20 kn (1.852 km/h each) in km/h:", (20 * 1.852).toFixed(1));
console.log("1.30 h vs 1.5 h error:", ((1 - 1.3 / 1.5) * 100).toFixed(1), "%");
