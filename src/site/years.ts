// Year labels in titles that update themselves (2026-12-11). A page whose
// rates are for a given year writes "{year}" in its title, description,
// heading or intro, and lists the years in sources.review.years. Adding a
// year's rates then updates all of them; the page address never changes.
// Two years at once ("2026 and 2027") during a changeover, then one again.
import type { ToolContent } from "./types";

const FIELDS = ["title", "ogTitle", "description", "schemaDescription", "h1", "intro"] as const;
export const YEAR_SLOT = "{year}";

/** "2026", "2026 and 2027", "2026/27". */
export const yearLabel = (years: readonly string[]) =>
  years.length > 1 ? `${years.slice(0, -1).join(", ")} and ${years[years.length - 1]}` : years[0] ?? "";

/** Fills "{year}" in a page's title, description, heading and intro from its rates data. */
export function withYears(content: ToolContent): ToolContent {
  const years = content.sources?.review.years ?? [];
  const out: ToolContent = { ...content };
  for (const f of FIELDS) {
    const v = out[f];
    if (typeof v !== "string" || !v.includes(YEAR_SLOT)) continue;
    if (!years.length) throw new Error(`${f} uses ${YEAR_SLOT} but sources.review.years is empty`);
    out[f] = v.split(YEAR_SLOT).join(yearLabel(years));
  }
  return out;
}
