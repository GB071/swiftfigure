// Every page with a Sources section carries review dates (src/site/types.ts).
// This test fails once a page's figures are past their review date, so
// stale tax rates, price caps or limits cannot sit on the site unnoticed.
// tools/dev/rates-due.mjs (run by npm run check) lists the reviews due in the
// next 30 days. Refresh steps and the calendar of when each set of rates
// changes: docs/project/rate-calendar.md.
//
// Only `npm test` / `npm run check` run this; the Cloudflare build does not,
// so an overdue review never blocks an unrelated deploy.

import { describe, expect, it } from "vitest";
import type { ToolContent } from "@/site/types";

const MODULES = import.meta.glob<{ default?: ToolContent }>("../src/content/**/*.ts", { eager: true });
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const today = new Date().toISOString().slice(0, 10);

const pages = Object.entries(MODULES)
  .filter(([, m]) => m.default?.sources)
  .map(([path, m]) => ({ id: path.replace("../src/content/", "").replace(/\.ts$/, ""), content: m.default! }));

describe("rate review dates", () => {
  it("finds the pages with sources", () => {
    expect(pages.length).toBeGreaterThan(20);
  });

  for (const { id, content } of pages) {
    it(`${id}: review dates are valid and not overdue`, () => {
      const r = content.sources!.review;
      expect(r, "sources.review missing").toBeDefined();
      expect(r.checked).toMatch(ISO);
      expect(r.by).toMatch(ISO);
      expect(r.checked <= today, "checked date is in the future").toBe(true);
      expect(r.by > r.checked, "review date must be after the check date").toBe(true);
      expect(
        today <= r.by,
        `${id}: figures were due for review on ${r.by}. Re-check the official sources, update src/formulas/ and the figure script, then move review.checked and review.by`,
      ).toBe(true);
    });
  }
});
