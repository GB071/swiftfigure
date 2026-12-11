// Years in titles update themselves (2026-12-11). Pages with dated rates
// write "{year}" and list their tax years in sources.review.years; this test
// checks the years match the rates line, that no year is typed by hand into a
// title or description, and that nothing is left unfilled.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { ToolContent } from "@/site/types";
import { withYears, yearLabel, YEAR_SLOT } from "@/site/years";

const modules = import.meta.glob<{ default: ToolContent }>("../src/content/*/*.ts", { eager: true });
const YEAR = /\b20\d\d(?:[/-]\d\d)?\b/g;

describe("year labels", () => {
  it("joins one or more years", () => {
    expect(yearLabel(["2026"])).toBe("2026");
    expect(yearLabel(["2026", "2027"])).toBe("2026 and 2027");
    expect(yearLabel(["2026/27"])).toBe("2026/27");
  });

  it("fills every slot and refuses a slot without years", () => {
    const base = { title: `Paycheck Calculator ${YEAR_SLOT}`, description: `For ${YEAR_SLOT}.`, h1: "Paycheck", intro: "" } as ToolContent;
    const sources = { note: "", links: [], review: { checked: "2026-12-01", by: "2026-12-31", years: ["2026", "2027"] } };
    const filled = withYears({ ...base, sources });
    expect(filled.title).toBe("Paycheck Calculator 2026 and 2027");
    expect(filled.description).toBe("For 2026 and 2027.");
    expect(() => withYears(base)).toThrow(/years is empty/);
  });
});

describe("years in titles and descriptions", () => {
  for (const [file, mod] of Object.entries(modules)) {
    const c = mod.default;
    if (typeof c?.title !== "string") continue;
    const name = file.replace("../src/content/", "");
    const review = c.sources?.review;
    const years = review?.years ?? [];
    const shown = `${c.title} ${c.description ?? ""}`;

    if (years.length) {
      it(`${name}: years come from the rates data`, () => {
        for (const y of years) expect(review?.rates ?? "", `${y} is not in the rates line`).toContain(y);
        // Typed by hand, the year would go stale; it must be the {year} slot.
        const raw = readFileSync(file.replace("../", ""), "utf8");
        const field = (k: string) => raw.match(new RegExp(`\\n  "?${k}"?:\\s*\\n?\\s*(["\`])([\\s\\S]*?)\\1`))?.[2] ?? "";
        for (const k of ["title", "description"]) expect(field(k).match(YEAR), `${k} has a typed year`).toBeNull();
        expect(c.title).toContain(yearLabel(years));
      });
    } else if (review && YEAR.test(shown)) {
      YEAR.lastIndex = 0;
      it(`${name}: a year in the title needs sources.review.years`, () => {
        expect([...new Set(shown.match(YEAR))], "use {year} and list the years in sources.review.years").toEqual([]);
      });
    }
    YEAR.lastIndex = 0;

    it(`${name}: no unfilled year slot`, () => {
      expect(`${shown} ${c.h1 ?? ""} ${c.intro ?? ""}`).not.toContain(YEAR_SLOT);
    });
  }
});
