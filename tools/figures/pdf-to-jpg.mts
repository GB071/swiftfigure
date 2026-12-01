// Figures for src/content/image/pdf-to-jpg.ts.
// Run: node tools/figures/pdf-to-jpg.mts
// Uses the converter's own functions (src/formulas/image.ts).
import { DPI_OPTIONS, megapixels, pdfPagePixels, pdfScale, safeDpi, sizeText } from "../../src/formulas/image.ts";
import { fmtNum } from "../../src/lib/format.ts";

const PAGES = { "US Letter": [612, 792], A4: [595.28, 841.89], "US Legal": [612, 1008], A3: [841.89, 1190.55] } as const;
const d = (s: { width: number; height: number }) => `${fmtNum(s.width)} x ${fmtNum(s.height)}`;

console.log("== DPI -> scale (DPI / 72)");
for (const dpi of DPI_OPTIONS) console.log(`${dpi} DPI: scale ${fmtNum(pdfScale(dpi), 3)}`);

for (const [name, [w, h]] of Object.entries(PAGES)) {
  console.log(`\n== ${name} (${w} x ${h} pt, ${fmtNum(w / 72, 2)} x ${fmtNum(h / 72, 2)} in)`);
  for (const dpi of DPI_OPTIONS) {
    const s = pdfPagePixels(w, h, dpi);
    console.log(`${dpi} DPI: ${d(s)} px, ${fmtNum(megapixels(s), 2)} MP, raw ${sizeText(s.width * s.height * 4)}`);
  }
}
console.log("\n== Ratio 300 vs 150 DPI pixels:", (pdfPagePixels(612, 792, 300).width * pdfPagePixels(612, 792, 300).height) / (pdfPagePixels(612, 792, 150).width * pdfPagePixels(612, 792, 150).height));
console.log("== Safe DPI for a 200 x 200 inch poster (14400 pt) at 300:", safeDpi(14400, 14400, 300));
