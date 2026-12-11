// Every donut answers hover and tap with the slice's name, amount and share
// (2026-12-11). That needs a label on each segment and a money or format prop,
// so a new donut without them fails here instead of silently staying a picture.
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = path.join(__dirname, "..", "src", "calculators");
const files = (fs.readdirSync(ROOT, { recursive: true }) as string[]).filter((p) => p.endsWith(".tsx"));

function donutBlocks(src: string): string[] {
  const out: string[] = [];
  let at = src.indexOf("<Donut");
  while (at >= 0) {
    const end = src.slice(at).search(/\n\s*\/>/);
    out.push(src.slice(at, at + end));
    at = src.indexOf("<Donut", at + 1);
  }
  return out;
}

describe("donuts have a hover read-out", () => {
  const withDonut = files.filter((p) => fs.readFileSync(path.join(ROOT, p), "utf8").includes("<Donut"));

  it("finds the donuts", () => {
    expect(withDonut.length).toBeGreaterThanOrEqual(25);
  });

  for (const p of withDonut) {
    it(p.replace(/\\/g, "/"), () => {
      for (const block of donutBlocks(fs.readFileSync(path.join(ROOT, p), "utf8"))) {
        expect(/\bmoney\b|format=/.test(block), "needs money or format").toBe(true);
        const segments = block.match(/\{ value: /g)?.length ?? 0;
        const labels = block.match(/label: /g)?.length ?? 0;
        // Closing Costs builds its segments with map(); one label covers them all.
        if (segments > 0) expect(labels, "every segment needs a label").toBe(segments);
        else expect(block).toMatch(/label:/);
      }
    });
  }
});
