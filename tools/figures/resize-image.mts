// Figures for src/content/image/resize-image.ts.
// Run: node tools/figures/resize-image.mts
// Uses the resizer's own functions (src/formulas/image.ts).
import { aspectRatio, heightForWidth, megapixels, resizeByPercent, resizeByPixels, sizeText, widthForHeight } from "../../src/formulas/image.ts";
import { fmtNum } from "../../src/lib/format.ts";

const d = (s: { width: number; height: number }) => `${fmtNum(s.width)} x ${fmtNum(s.height)}`;

console.log("== Lock aspect ratio: width typed, height follows");
for (const [w, h, nw] of [[4000, 3000, 1920], [4000, 3000, 1200], [6000, 4000, 1080], [1920, 1080, 1280], [3024, 4032, 1080], [1000, 667, 600]]) {
  const o = { width: w, height: h };
  console.log(`${d(o)} (${aspectRatio(o)}) -> width ${nw}: ${d(resizeByPixels(o, nw, 0, true, "width"))}`);
}
console.log("\n== Height typed");
console.log(`4000 x 3000 -> height 1080: width ${widthForHeight({ width: 4000, height: 3000 }, 1080)}`);
console.log(`check heightForWidth(1000x667, 600) = ${heightForWidth({ width: 1000, height: 667 }, 600)} (exact ${(600 * 667) / 1000})`);

console.log("\n== Percentage of 4000 x 3000 (12 MP)");
for (const p of [10, 25, 50, 75, 150, 200]) {
  const s = resizeByPercent({ width: 4000, height: 3000 }, p);
  console.log(`${p}%: ${d(s)}, ${fmtNum(megapixels(s), 2)} MP, pixel share ${fmtNum((megapixels(s) / 12) * 100, 2)}%`);
}
console.log("\n== Odd sizes round");
console.log(`1001 x 667 at 50%: ${d(resizeByPercent({ width: 1001, height: 667 }, 50))}`);
console.log(`3 x 3 at 10%: ${d(resizeByPercent({ width: 3, height: 3 }, 10))}`);

console.log("\n== Unlocked: stretch");
console.log(`4000 x 3000 -> 1080 x 1080 unlocked: ${d(resizeByPixels({ width: 4000, height: 3000 }, 1080, 1080, false))}`);

console.log("\n== Uncompressed memory (4 bytes per pixel)");
for (const s of [{ width: 4000, height: 3000 }, { width: 1920, height: 1440 }, { width: 6000, height: 4000 }])
  console.log(`${d(s)}: ${fmtNum(s.width * s.height * 4)} bytes = ${sizeText(s.width * s.height * 4)}`);
