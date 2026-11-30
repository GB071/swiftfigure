// Examples for src/content/seo/robots-txt-generator.ts.
// Run: node tools/figures/robots-txt-generator.mts
import { buildRobots, type RobotsGroup } from "../../src/formulas/robots.ts";

const G = (p: Partial<RobotsGroup>): RobotsGroup => ({ agent: "*", policy: "allow", allow: "", disallow: "", crawlDelay: "", ...p });
const show = (title: string, groups: RobotsGroup[], sitemaps = "") => {
  const r = buildRobots({ groups, sitemaps });
  console.log(`== ${title}\n${r.text}errors: ${JSON.stringify(r.errors)}\nnotes: ${JSON.stringify(r.notes)}\n`);
};
show("Allow all", [G({})]);
show("Block all", [G({ policy: "disallow" })]);
show("Typical shop", [G({ policy: "custom", disallow: "/cart/\n/checkout/\n/account/\n/*?sort=", allow: "/account/help/" })], "https://www.example.com/sitemap.xml");
show("Block one bot, slow another", [G({}), G({ agent: "GPTBot", policy: "disallow" }), G({ agent: "Bingbot", crawlDelay: "10" })]);
show("Invalid", [G({ policy: "custom", disallow: "private/" })], "sitemap.xml");
