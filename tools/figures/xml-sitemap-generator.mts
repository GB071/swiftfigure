// Examples for src/content/seo/xml-sitemap-generator.ts.
// Run: node tools/figures/xml-sitemap-generator.mts
import { buildSitemap, normalizeUrl } from "../../src/formulas/sitemap.ts";

const list = "https://www.example.com/\nhttps://www.example.com/about\nhttps://www.example.com/shop?color=red&size=10\nhttps://www.example.com/about\nwww.example.com/contact";
const r = buildSitemap(list, { lastmod: "custom", date: "2026-11-30", changefreq: "", priority: "" }, "");
console.log("== Input\n" + list + "\n\n== Output");
console.log(r.xml);
console.log("urls", r.urls.length, "dupes", r.duplicates, "invalid", JSON.stringify(r.invalid), "bytes", r.bytes);
console.log("\n== Normalization");
for (const u of ["https://Example.com", "https://example.com/caf00e9", "https://example.com/a b", "example.com/page", "ftp://example.com/x", "/about"]) console.log(JSON.stringify(u), "->", normalizeUrl(u));
console.log("\n== With changefreq/priority");
console.log(buildSitemap("https://www.example.com/", { lastmod: "none", date: "", changefreq: "weekly", priority: "0.8" }, "").xml);
