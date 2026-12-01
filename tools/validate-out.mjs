#!/usr/bin/env node
/**
 * Structural and SEO validation of the built Next.js site in out/.
 * Port of tools/validate-pages.js, plus link and migration checks.
 *
 * Every page:
 *   - <title> present, max 65 characters (entities decoded)
 *   - meta description present, 110-165 characters (not on the 404 page)
 *   - canonical present, absolute, clean (no .html, no trailing slash)
 *   - exactly one <h1>
 *   - balanced tags (scripts, styles and comments ignored)
 *   - every internal link resolves to a built file, with no .html
 *   - no curly quotes, en/em dashes or Unicode minus in visible text
 *   - no "CalcHub" in visible text
 * Tool pages also:
 *   - four JSON-LD blocks (WebApplication, BreadcrumbList, HowTo, FAQPage),
 *     each valid JSON; HowTo may be absent where the content has no steps
 *   - FAQPage question count equals the rendered <details> count
 *   - no unported placeholder calculator
 *
 *   npm run build && node tools/validate-out.mjs
 * Exits 1 on any failure.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "out");
const TITLE_MAX = 65;
const DESC_MIN = 110;
const DESC_MAX = 165;
const CATEGORIES = new Set(["financial", "health", "math", "business", "developer", "security", "text", "seo", "time", "generators", "productivity"]);

if (!fs.existsSync(OUT)) {
  console.error("out/ not found. Run `npm run build` first.");
  process.exit(1);
}

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, " ");

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith("_")) continue; // _next, _not-found
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, out);
    else if (e.name.endsWith(".html")) out.push(full);
  }
  return out;
}

function tagBalance(markup) {
  const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
  const stack = [];
  const errs = [];
  const re = /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*?(\/?)>/g;
  let m;
  while ((m = re.exec(markup))) {
    const [, close, raw, self] = m;
    const name = raw.toLowerCase();
    if (VOID.has(name) || self) continue;
    if (!close) {
      stack.push(name);
      continue;
    }
    if (!stack.length) {
      errs.push(`stray </${name}>`);
      continue;
    }
    if (stack[stack.length - 1] === name) {
      stack.pop();
      continue;
    }
    const idx = stack.lastIndexOf(name);
    if (idx === -1) errs.push(`stray </${name}>`);
    else {
      errs.push(`unclosed <${stack.slice(idx + 1).join(">, <")}> before </${name}>`);
      stack.length = idx;
    }
  }
  if (stack.length) errs.push(`never closed: <${stack.join(">, <")}>`);
  return errs;
}

function resolves(href) {
  const p = href.split("#")[0].split("?")[0];
  if (p === "" || p === "/") return fs.existsSync(path.join(OUT, "index.html"));
  if (/\.[a-z0-9]+$/i.test(p)) return fs.existsSync(path.join(OUT, p)); // assets: /favicon.svg
  return fs.existsSync(path.join(OUT, p + ".html")) || fs.existsSync(path.join(OUT, p, "index.html"));
}

function validate(file) {
  const rel = path.relative(OUT, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf8");
  const errs = [];
  const isTool = CATEGORIES.has(rel.split("/")[0]) && rel.split("/").length === 2;
  const is404 = rel === "404.html";

  const markup = html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<!--[\s\S]*?-->/g, "");
  const body = markup.replace(/^[\s\S]*?<body[^>]*>/i, "").replace(/<\/body>[\s\S]*$/i, "");
  const text = decode(body.replace(/<[^>]+>/g, " "));

  const title = decode((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "");
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "");
  if (!title) errs.push("no <title>");
  else if (title.length > TITLE_MAX) errs.push(`title ${title.length} chars (max ${TITLE_MAX}): ${title}`);
  if (!is404) {
    if (!desc) errs.push("no meta description");
    else if (desc.length < DESC_MIN || desc.length > DESC_MAX) errs.push(`meta description ${desc.length} chars (want ${DESC_MIN}-${DESC_MAX})`);
    const canon = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
    // noindex pages (Saved, More, Privacy settings) carry no canonical: the two signals conflict.
    const noindex = /<meta[^>]*name="robots"[^>]*content="[^"]*noindex/.test(html);
    if (noindex && canon) errs.push("noindex page with a canonical (mixed signals)");
    if (!canon && !noindex) errs.push("no canonical");
    else if (canon && (!/^https?:\/\//.test(canon) || /\.html$/.test(canon) || /[^/]\/$/.test(canon.replace(/^https?:\/\/[^/]+\/$/, "")))) errs.push(`bad canonical ${canon}`);
  }

  const h1 = (body.match(/<h1[ >]/g) || []).length;
  if (h1 !== 1) errs.push(`${h1} <h1> elements`);

  errs.push(...tagBalance(body));

  for (const m of body.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)) {
    const href = decode(m[1]);
    if (/^(https?:|mailto:|tel:|#|data:|javascript:)/.test(href)) continue;
    if (!href.startsWith("/")) errs.push(`relative link ${href}`);
    else if (/\.html(#|$)/.test(href)) errs.push(`link with .html: ${href}`);
    else if (!resolves(href)) errs.push(`broken link ${href}`);
  }

  const bad = text.match(/[‘’“”–—−]/g);
  if (bad) errs.push(`non-ASCII punctuation in text: ${[...new Set(bad)].join(" ")}`);
  if (/CalcHub/.test(text)) errs.push('visible "CalcHub"');

  const parsed = [];
  for (const [i, m] of [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].entries()) {
    try {
      parsed.push(JSON.parse(m[1]));
    } catch (e) {
      errs.push(`JSON-LD #${i + 1} invalid: ${e.message}`);
    }
  }
  const types = parsed.map((o) => o["@type"]);
  // FAQ entries only: tools may use <details> for their own UI.
  // The FAQ block is the <div class="faq"> up to the related heading that follows it.
  const faqStart = body.indexOf('<div class="faq">');
  const faqEnd = faqStart < 0 ? -1 : body.indexOf("Related Calculators", faqStart);
  const faqBlock = faqStart < 0 ? "" : body.slice(faqStart, faqEnd < 0 ? undefined : faqEnd);
  const details = (faqBlock.match(/<details[ >]/g) || []).length;
  if (isTool) {
    for (const t of ["WebApplication", "BreadcrumbList", "FAQPage"]) if (!types.includes(t)) errs.push(`no ${t} schema`);
    const faq = parsed.find((o) => o["@type"] === "FAQPage");
    if (faq && faq.mainEntity.length !== details) errs.push(`FAQ schema has ${faq.mainEntity.length} questions, page has ${details} <details>`);
    if (/This tool is being moved to the new site/.test(text)) errs.push("calculator not ported (placeholder)");
  }

  const words = text.split(/\s+/).filter(Boolean).length;
  return { rel, errs, words, types };
}

const files = walk(OUT).sort();
let failed = 0;
for (const f of files) {
  const { rel, errs, words, types } = validate(f);
  if (errs.length) {
    failed++;
    console.log(`FAIL ${rel}\n      ${errs.join("\n      ")}`);
  } else if (process.argv.includes("-v")) {
    console.log(`ok   ${rel}  (${words}w, ${types.join("+") || "no schema"})`);
  }
}
console.log(`\n${files.length - failed} passed, ${failed} failed (${files.length} pages).`);
process.exit(failed ? 1 : 0);
