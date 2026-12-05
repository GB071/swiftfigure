#!/usr/bin/env node
/**
 * SEO audit of the static build (out/), beyond what validate-out.mjs fails on.
 * Reports problems; exits 1 if any "error" is found ("warn" lines do not fail).
 *
 *   npm run build && node tools/seo-audit.mjs [-v]
 *
 * Checks: title/description pixel width, unique titles/descriptions/h1s, title vs h1 keyword match, Open Graph
 * and Twitter tags, lang/viewport/robots meta, image alt and size attributes,
 * heading order, JSON-LD required fields, sitemap and robots.txt coverage,
 * pages nothing links to, thin pages, vague link text.
 */
import fs from "node:fs";
import path from "node:path";
import { DESC_MAX_PX, TITLE_MAX_PX, textWidth } from "../src/site/text-width.ts";

const OUT = path.resolve(import.meta.dirname, "../out");
const VERBOSE = process.argv.includes("-v");

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name.startsWith("_") || e.name.startsWith("__next")) return [];
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return walk(p);
    return e.name.endsWith(".html") ? [p] : [];
  });
}

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&nbsp;/g, " ");
const meta = (html, attr, key) => {
  const re = new RegExp(`<meta[^>]*${attr}="${key}"[^>]*>`, "i");
  const tag = (html.match(re) || [])[0];
  return tag ? decode((tag.match(/content="([^"]*)"/) || [])[1] || "") : null;
};
const words = (s) => s.toLowerCase().match(/[a-z0-9()]+/g) || [];

const problems = []; // { level, page, msg }
const add = (level, page, msg) => problems.push({ level, page, msg });

const files = walk(OUT).sort();
const pages = [];
for (const file of files) {
  const rel = path.relative(OUT, file).replace(/\\/g, "/");
  const url = "/" + rel.replace(/(^|\/)index\.html$/, "").replace(/\.html$/, "");
  const html = fs.readFileSync(file, "utf8");
  const noScript = html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "");
  const body = noScript.replace(/^[\s\S]*?<body[^>]*>/i, "").replace(/<\/body>[\s\S]*$/i, "");
  const text = decode(body.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");
  const robotsMeta = (html.match(/<meta[^>]*name="robots"[^>]*content="([^"]*)"/) || [])[1] || "";
  // noindex pages (404, app screens like Saved) are deliberately out of search and the sitemap.
  pages.push({ rel, url, html, body, text, is404: rel === "404.html", noindex: /noindex/.test(robotsMeta) });
}

const byTitle = new Map(), byDesc = new Map(), byH1 = new Map();
const inbound = new Map();
for (const p of pages) {
  const { rel, url, html, body, text, is404 } = p;
  const title = decode((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "");
  const desc = meta(html, "name", "description") || "";
  const h1 = decode(((body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || "").replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, "")).trim();
  p.title = title;
  // Duplicates only matter among pages in search: an embed page (noindex)
  // repeats its tool page title and description on purpose.
  if (!is404 && !p.noindex) {
    (byTitle.get(title) || byTitle.set(title, []).get(title)).push(rel);
    (byDesc.get(desc) || byDesc.set(desc, []).get(desc)).push(rel);
    (byH1.get(h1) || byH1.set(h1, []).get(h1)).push(rel);
  }

  // Google truncates by pixel width (titles 20px Arial, descriptions 14px).
  if (!is404 && !p.noindex) {
    const tw = Math.round(textWidth(title));
    if (tw > TITLE_MAX_PX) add("error", rel, `title ${tw}px wide (max ${TITLE_MAX_PX}): ${title}`);
    const dw = Math.round(textWidth(desc, 14));
    if (dw > DESC_MAX_PX) add("error", rel, `description ${dw}px wide (max ${DESC_MAX_PX})`);
  }

  // Document basics.
  if (!/<html[^>]*\blang="en/.test(html)) add("error", rel, "missing <html lang>");
  if (!/<meta[^>]*name="viewport"/.test(html)) add("error", rel, "missing viewport meta");
  if (!/<meta[^>]*charSet="utf-8"|<meta[^>]*charset="utf-8"/i.test(html)) add("warn", rel, "missing charset meta");
  if (p.noindex && !is404) add("info", rel, "noindex (kept out of search on purpose)");

  // Keyword match: the h1's main words should appear in the title.
  if (!is404 && h1) {
    const tw = new Set(words(title));
    const key = words(h1).filter((w) => w.length > 2 && !["the", "and", "for", "with"].includes(w));
    const missing = key.filter((w) => !tw.has(w));
    if (missing.length > key.length / 2) add("warn", rel, `title "${title}" shares few words with h1 "${h1}"`);
  }

  // Social sharing.
  if (!is404 && !p.noindex) {
    for (const k of ["og:title", "og:description", "og:url", "og:image", "og:type"]) if (!meta(html, "property", k)) add("error", rel, `missing ${k}`);
    if (!meta(html, "name", "twitter:card")) add("warn", rel, "missing twitter:card");
    const ogUrl = meta(html, "property", "og:url");
    const canon = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
    if (ogUrl && canon && ogUrl !== canon) add("warn", rel, `og:url ${ogUrl} differs from canonical ${canon}`);
    if (canon && !canon.endsWith(url === "/" ? "/" : url) && !(url === "/" && /^https?:\/\/[^/]+\/?$/.test(canon))) add("error", rel, `canonical ${canon} does not match page ${url}`);
  }

  // Images.
  for (const m of body.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    const src = (tag.match(/\bsrc="([^"]*)"/) || [])[1] || "";
    if (!/\balt="/.test(tag)) add("error", rel, `img without alt: ${src.slice(0, 60)}`);
    if (src && !src.startsWith("data:") && !src.startsWith("blob:") && !(/\bwidth="/.test(tag) && /\bheight="/.test(tag))) add("warn", rel, `img without width/height: ${src.slice(0, 60)}`);
  }
  for (const m of body.matchAll(/<svg\b[^>]*>/g)) {
    const tag = m[0];
    if (!/aria-hidden="true"|role="img"|aria-label=/.test(tag)) add("warn", rel, "svg with neither aria-hidden nor a label");
  }

  // Heading order: no level skipped going down (h2 -> h4).
  let last = 0;
  for (const m of body.matchAll(/<h([1-6])[\s>]/g)) {
    const lv = +m[1];
    if (last && lv > last + 1) add("warn", rel, `heading jumps h${last} -> h${lv}`);
    last = lv;
  }

  // Links: collect inbound counts, flag vague anchor text.
  for (const m of body.matchAll(/<a\b[^>]*\bhref="([^"#?]*)[^"]*"[^>]*>([\s\S]*?)<\/a>/g)) {
    const href = decode(m[1]);
    if (href.startsWith("/") && href !== url) inbound.set(href, (inbound.get(href) || 0) + 1);
    const label = (m[0].match(/aria-label="([^"]*)"/) || [])[1];
    const anchor = decode(label || m[2].replace(/<[^>]+>/g, "")).trim().toLowerCase();
    if (["click here", "here", "read more", "more", "link"].includes(anchor)) add("warn", rel, `vague link text "${anchor}" -> ${href}`);
    if (/^https?:\/\//.test(href) && /target="_blank"/.test(m[0]) && !/rel="[^"]*noopener/.test(m[0])) add("warn", rel, `external _blank link without noopener: ${href}`);
  }

  // Structured data: required fields per type.
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let o;
    try {
      o = JSON.parse(m[1]);
    } catch {
      continue; // validate-out.mjs reports invalid JSON
    }
    const t = o["@type"];
    if (o["@context"] !== "https://schema.org") add("error", rel, `${t}: @context is ${o["@context"]}`);
    if (t === "WebApplication" || t === "SoftwareApplication") {
      for (const k of ["name", "url", "applicationCategory", "operatingSystem", "offers"]) if (!o[k]) add(k === "operatingSystem" || k === "offers" ? "warn" : "error", rel, `${t} missing ${k}`);
    } else if (t === "BreadcrumbList") {
      const items = o.itemListElement || [];
      if (!items.length) add("error", rel, "BreadcrumbList empty");
      items.forEach((it, i) => {
        if (it.position !== i + 1) add("error", rel, `BreadcrumbList position ${it.position} at index ${i}`);
        if (!it.name) add("error", rel, `BreadcrumbList item ${i + 1} has no name`);
        if (i < items.length - 1 && !it.item) add("error", rel, `BreadcrumbList item ${i + 1} has no item URL`);
      });
    } else if (t === "FAQPage") {
      for (const q of o.mainEntity || []) {
        if (q["@type"] !== "Question" || !q.name) add("error", rel, "FAQPage question without name");
        if (!q.acceptedAnswer?.text) add("error", rel, `FAQPage answer missing for "${q.name}"`);
      }
    } else if (t === "HowTo") {
      if (!o.name || !(o.step || []).length) add("error", rel, "HowTo missing name or steps");
    } else if (t === "WebSite" || t === "Organization" || t === "CollectionPage" || t === "ItemList" || t === "WebPage" || t === "AboutPage" || t === "ContactPage") {
      if (!o.name && !o.itemListElement) add("warn", rel, `${t} missing name`);
    }
  }

  // Thin content (tool pages carry articles; info pages may be short).
  const wc = text.split(" ").filter(Boolean).length;
  p.words = wc;
  if (!is404 && rel.split("/").length === 2 && wc < 600) add("warn", rel, `only ${wc} words`);
}

for (const [map, label] of [[byTitle, "title"], [byDesc, "meta description"], [byH1, "h1"]])
  for (const [k, list] of map) if (list.length > 1) add("error", list.join(", "), `duplicate ${label}: "${k.slice(0, 70)}"`);

// Orphans: indexable pages no other page links to (embed pages are reached
// from other sites, not ours).
for (const p of pages) if (!p.is404 && !p.noindex && p.url !== "/" && !inbound.get(p.url)) add("warn", p.rel, "no internal links point here");

// Sitemap and robots.txt.
const sitemapFile = path.join(OUT, "sitemap.xml");
if (!fs.existsSync(sitemapFile)) add("error", "sitemap.xml", "missing");
else {
  const xml = fs.readFileSync(sitemapFile, "utf8");
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname.replace(/\/$/, "") || "/");
  const set = new Set(locs);
  for (const p of pages) if (!p.is404 && !p.noindex && !set.has(p.url)) add("warn", "sitemap.xml", `page not listed: ${p.url}`);
  for (const l of locs) if (!pages.some((p) => p.url === l)) add("error", "sitemap.xml", `lists missing page ${l}`);
  if (locs.length !== set.size) add("error", "sitemap.xml", "duplicate entries");
}
const robotsFile = path.join(OUT, "robots.txt");
if (!fs.existsSync(robotsFile)) add("error", "robots.txt", "missing");
else {
  const r = fs.readFileSync(robotsFile, "utf8");
  if (!/Sitemap:\s*\S+/i.test(r)) add("error", "robots.txt", "no Sitemap line");
  if (/Disallow:\s*\/\s*$/m.test(r)) add("error", "robots.txt", "disallows the whole site");
}

const infos = problems.filter((p) => p.level === "info");
const errors = problems.filter((p) => p.level === "error");
const warns = problems.filter((p) => p.level === "warn");
const show = (list) => {
  const grouped = new Map();
  for (const p of list) (grouped.get(p.msg.replace(/[:"].*$/, "")) || grouped.set(p.msg.replace(/[:"].*$/, ""), []).get(p.msg.replace(/[:"].*$/, ""))).push(p);
  for (const [kind, items] of grouped) {
    console.log(`  ${kind} (${items.length})`);
    for (const p of VERBOSE ? items : items.slice(0, 5)) console.log(`      ${p.page}: ${p.msg}`);
    if (!VERBOSE && items.length > 5) console.log(`      ... ${items.length - 5} more (-v for all)`);
  }
};
console.log(`SEO audit of ${pages.length} pages`);
console.log(`\nErrors: ${errors.length}`);
show(errors);
console.log(`\nWarnings: ${warns.length}`);
show(warns);
if (infos.length) console.log(`
Notes: ${infos.length} intentional noindex page(s): ${infos.map((p) => p.page).join(", ")}`);
process.exit(errors.length ? 1 : 0);
