// Figures for src/content/text/title-case.ts.
// Run: node tools/figures/title-case.mts
// Uses the same function as the tool component.
import { titleCase } from "../../src/formulas/text.ts";

const STYLES = ["apa", "chicago", "mla", "ap"] as const;
const titles = [
  "a study of the effects between groups and their outcomes",
  "a room with a view",
  "what are you waiting for",
  "the self-report study: a new method",
  "an anti-intellectual guide to self-help",
  "life with a view from above",
  "what if it works as planned",
  "how NASA tests the iPhone",
  "what is title case",
  "how to write a headline",
  "a study of outcomes: evidence from three schools",
  "a well-known and up-to-date self-report guide",
  "much ado about nothing",
  "set up your account",
];
for (const t of titles) {
  console.log("== " + JSON.stringify(t));
  for (const s of STYLES) console.log(`  ${s.padEnd(8)} ${titleCase(t, s)}`);
}
