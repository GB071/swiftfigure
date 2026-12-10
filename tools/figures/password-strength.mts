// Figures for src/content/security/password-strength.ts and the crack-time
// table in src/content/security/password-generator.ts.
// Run: node tools/figures/password-strength.mts
// Uses the same functions as the checker (zxcvbn-ts via password-check.ts)
// and the generator component.
import { fmtCrackTime, generatedStrength, passwordPool } from "../../src/formulas/security.ts";
import { guessesDisplay, loadPasswordChecker } from "../../src/formulas/password-check.ts";

// Generator and storage tables: an offline attack at 1e10 guesses per
// second, average case (half of the possibilities tried).
const RATE = 1e10;
const avgSeconds = (bits: number, rate = RATE) => 2 ** bits / 2 / rate;
const YEAR = 31536000;
const human = (sec: number) => {
  if (sec < 1) return "under a second";
  if (sec < 60) return Math.round(sec) + " seconds";
  if (sec < 3600) return Math.round(sec / 60) + " minutes";
  if (sec < 86400) return Math.round(sec / 3600) + " hours";
  if (sec < YEAR) return Math.round(sec / 86400) + " days";
  const y = sec / YEAR;
  if (y < 1e3) return (y < 10 ? y.toFixed(1) : Math.round(y)) + " years";
  if (y < 1e6) return Math.round(y / 1e3) + " thousand years";
  if (y < 1e9) return (y / 1e6).toFixed(1) + " million years";
  if (y < 1e12) return (y / 1e9).toFixed(1) + " billion years";
  return (y / 1e12).toFixed(1) + " trillion years";
};

console.log("== Checker (zxcvbn-ts): score bands and attack rates");
console.log("Score thresholds (guesses): <1e3 Very weak, <1e6 Weak, <1e8 Fair, <1e10 Strong, else Very strong");
console.log("Rates: online throttled 100/hour; leaked slow hash 1e4/s; leaked fast hash 1e10/s");
for (const g of [1e3, 1e6, 1e8, 1e10])
  console.log(`${g.toExponential(0)} guesses | online ${fmtCrackTime(g / (100 / 3600))} | slow ${fmtCrackTime(g / 1e4)} | fast ${fmtCrackTime(g / 1e10)}`);

console.log("\n== Example passwords: score, guesses, crack times, warning");
const check = await loadPasswordChecker();
for (const p of ["password", "Password1!", "p@ssw0rd", "Summer2026", "qwertyuiop", "aaaaaaaaaaaa", "JohnSmith1985", "MyNameIsJohn", "Tr0ub4dor&3", "x7#kPz$9Lq@2", "correct horse battery staple"]) {
  const r = check(p);
  const gd = guessesDisplay(r.guesses);
  console.log(`${p} | ${r.label} | ${"exact" in gd ? gd.exact : "10^" + gd.exp} | online ${fmtCrackTime(r.onlineThrottledSeconds)} | slow ${fmtCrackTime(r.offlineSlowSeconds)} | fast ${fmtCrackTime(r.offlineFastSeconds)} | ${r.warning ?? "-"}`);
}

console.log("\n== Average time to crack a 60-bit password by storage method");
for (const [name, rate] of [
  ["MD5", 1e11],
  ["SHA-256", 1e10],
  ["bcrypt (cost 12)", 2e4],
  ["Argon2id (tuned)", 2e3],
] as [string, number][])
  console.log(`${name} | ${rate} guesses/s | ${human(avgSeconds(60, rate))}`);

console.log("\n== Generator article: entropy and average crack time at 1e10/s");
const full = passwordPool({ length: 0, upper: true, lower: true, num: true, sym: true, amb: false, similar: false }).length;
console.log("Generator pool with all four sets:", full, "| bits per char", Math.log2(full).toFixed(2));
for (const L of [8, 12, 16]) {
  const bits = generatedStrength("x".repeat(L), full).entropy;
  console.log(`${L} random chars, all four sets | ${bits.toFixed(1)} bits | ${generatedStrength("x".repeat(L), full).label} | ${human(avgSeconds(bits))} | tool: ${fmtCrackTime(avgSeconds(bits))}`);
}
for (const w of [4, 5, 6, 7]) {
  const bits = w * Math.log2(7776);
  console.log(`${w} random words (7,776-word list) | ${bits.toFixed(1)} bits | ${human(avgSeconds(bits))}`);
}
console.log("\n== Generator article: bits per character table (16 characters)");
for (const [name, n] of [
  ["Digits only", 10],
  ["Lowercase only", 26],
  ["Upper + lower", 52],
  ["Upper + lower + digits", 62],
  ["All four sets (this generator)", full],
] as [string, number][])
  console.log(`${name} | ${n} | ${Math.log2(n).toFixed(2)} | ${Math.round(16 * Math.log2(n))} bits`);
console.log("20 lowercase:", (20 * Math.log2(26)).toFixed(1), "| 10 from 94 keyboard chars:", (10 * Math.log2(94)).toFixed(1), "| ratio 2^diff:", (2 ** (20 * Math.log2(26) - 10 * Math.log2(94)) / 1e6).toFixed(0), "million");
