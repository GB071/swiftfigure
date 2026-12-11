// The page adds its own "Sources" (#sources) and FAQ (#faq) sections after the
// article, and the sources badge links to #sources. An article section using
// either id makes a duplicate id and can send that link to the wrong place
// (found on the water and inflation pages, 2026-12-11).
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = path.join(__dirname, "..", "src", "content");
const files = (fs.readdirSync(ROOT, { recursive: true }) as string[]).filter((p) => p.endsWith(".ts"));

describe("article section ids", () => {
  it("never use the ids the page reserves", () => {
    const bad = files.filter((p) => /["']?id["']?\s*:\s*["'](sources|faq)["']/.test(fs.readFileSync(path.join(ROOT, p), "utf8")));
    expect(bad).toEqual([]);
  });
});
