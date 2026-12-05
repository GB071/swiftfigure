// Figures for src/content/generators/spin-the-wheel.ts.
// Run: node tools/figures/spin-the-wheel.mts
// Uses the wheel's own functions (src/formulas/spin-the-wheel.ts).
import {
  MAX_ENTRIES,
  averageSpinsToWin,
  chanceAtLeastOnce,
  chancePerSpin,
  chanceWithCopies,
  chanceWithRemoval,
  randomIndex,
  spinDuration,
} from "../../src/formulas/spin-the-wheel.ts";
import { fmtNum } from "../../src/lib/format.ts";

const pct = (x: number, d = 1) => fmtNum(x * 100, d) + "%";

console.log(`== Limits: up to ${MAX_ENTRIES} entries; spin ${spinDuration(false) / 1000} s, reduced motion ${spinDuration(true) / 1000} s`);

console.log("\n== Chance per spin (1/N)");
for (const n of [2, 3, 4, 5, 6, 10, 12, 20, 25, 30, 50, 100]) console.log(`N=${n}: ${pct(chancePerSpin(n), 2)}`);

console.log("\n== Same winner twice in a row (any entry) = 1/N; a named entry twice = 1/N^2");
for (const n of [2, 3, 6, 30]) console.log(`N=${n}: any repeat ${pct(chancePerSpin(n), 1)} | named twice ${pct(chancePerSpin(n) ** 2, 2)}`);

console.log("\n== Copies: entry listed c times among N lines");
console.log(`c=2 of N=7: ${pct(chanceWithCopies(2, 7), 1)} vs others ${pct(chanceWithCopies(1, 7), 1)}`);
console.log(`c=2 of N=6 (5 names, one twice): ${pct(chanceWithCopies(2, 6), 1)} vs others ${pct(chanceWithCopies(1, 6), 1)}`);

console.log("\n== At least once in k spins, winners stay on: 1 - (1 - 1/N)^k");
const ks = [1, 5, 10, 20, 30];
console.log("N | " + ks.map((k) => `k=${k}`).join(" | "));
for (const n of [6, 10, 20, 30]) console.log(`${n} | ` + ks.map((k) => pct(chanceAtLeastOnce(n, k))).join(" | "));
console.log(`N=30, k=30 never picked: ${pct(1 - chanceAtLeastOnce(30, 30))}`);
console.log(`N=6, k=6 never picked: ${pct(1 - chanceAtLeastOnce(6, 6))}`);

console.log("\n== With 'remove the winner': picked within k spins = k/N");
for (const n of [6, 30]) console.log(`N=${n}: ` + [1, 5, 10, n].filter((k) => k <= n).map((k) => `k=${k} ${pct(chanceWithRemoval(n, k))}`).join(" | "));

console.log("\n== Average spins until a named entry wins (winners stay on) = N");
for (const n of [6, 30]) console.log(`N=${n}: ${averageSpinsToWin(n)}`);

console.log("\n== Simulation check (crypto picks), 600,000 spins on 6 entries; each should be near 16.67%");
const counts = new Array(6).fill(0);
for (let i = 0; i < 600000; i++) counts[randomIndex(6)]++;
console.log(counts.map((c) => pct(c / 600000, 2)).join(" | "));
