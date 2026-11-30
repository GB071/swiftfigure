// Examples for src/content/seo/open-graph-preview.ts.
// Run: node tools/figures/open-graph-preview.mts
// (Tag parsing needs a browser DOMParser and is covered by the tests.)
import { LIMITS, ogTags, ogWarnings, truncate, EMPTY_OG } from "../../src/formulas/open-graph.ts";

const title = "Trail Running Shoes for Wet Weather: What Actually Matters on Muddy Winter Trails";
const desc = "Grip, drainage and fit tested on muddy trails over a winter of running. Here is what made a difference and what was marketing.";
console.log("title length", title.length, "desc length", desc.length);
for (const [k, v] of Object.entries(LIMITS)) {
  console.log(`== ${k} (title ${v.title}, desc ${v.description})`);
  console.log("  title:", truncate(title, v.title));
  console.log("  desc: ", truncate(desc, v.description));
}
const f = { ...EMPTY_OG, title: "Wet-Weather Trail Shoes: What Matters", description: "Grip, drainage and fit tested over a winter of muddy runs.", image: "https://www.example.com/img/trail-shoes.jpg", imageAlt: "Muddy trail shoes on a rock", siteName: "Example Outdoors", url: "https://www.example.com/guides/wet-weather-trail-shoes" };
console.log("\n== Tags\n" + ogTags(f, "summary_large_image"));
console.log("== Warnings for the long title and no image");
console.log(ogWarnings({ ...EMPTY_OG, title, description: desc, url: f.url }).map((w) => w.tone + ": " + w.text).join("\n"));
