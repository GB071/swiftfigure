// Figures for src/content/security/random-string.ts.
// Run: node tools/figures/random-string.mts
// Uses the generator's own character sets (security.ts STRING_SETS).
import { STRING_SETS } from "../../src/formulas/security.ts";

const bits = (len: number, set: string) => len * Math.log2(set.length);

console.log("== Character sets offered by the tool");
for (const [k, v] of Object.entries(STRING_SETS)) console.log(`${k} | ${v.length} chars | ${Math.log2(v.length).toFixed(2)} bits per char`);

console.log("\n== Use-case table");
console.log("8 alphanumeric:", bits(8, STRING_SETS.alphanum).toFixed(1));
console.log("12 alphanumeric:", bits(12, STRING_SETS.alphanum).toFixed(1));
console.log("32 alphanumeric:", bits(32, STRING_SETS.alphanum).toFixed(1));
console.log("40 alphanumeric:", bits(40, STRING_SETS.alphanum).toFixed(1));
console.log("32 URL-safe:", bits(32, STRING_SETS.urlsafe).toFixed(1));
console.log("43 URL-safe (a 256-bit key needs ceil(256/6) chars):", Math.ceil(256 / 6), bits(43, STRING_SETS.urlsafe).toFixed(1));
console.log("Full printable ASCII without space:", 94, Math.log2(94).toFixed(2));
