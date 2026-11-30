#!/usr/bin/env node
/**
 * Structural and SEO validation for every tool page.
 *
 * Checks, per page:
 *   - each application/ld+json block parses as JSON
 *   - <title> present and within the length budget
 *   - meta description present and within the length budget
 *   - canonical link present
 *   - exactly one <h1>
 *   - the FAQPage schema question count matches the rendered <details> count
 *   - HTML tags are balanced (scripts, styles and comments are ignored, so
 *     sample markup inside a JS string does not produce false positives)
 *
 *   node tools/validate-pages.js              # every tool page
 *   node tools/validate-pages.js financial    # one directory
 *   node tools/validate-pages.js path/to.html # specific files
 *
 * Exits non-zero if any page fails, so it can be used as a pre-deploy gate.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

/* Pages that are deliberately not tool pages: no calculator, no FAQ schema. */
const INFO_PAGES = new Set(['index.html', 'about.html', 'contact.html', 'privacy.html', 'terms.html']);

const TITLE_MAX = 65;
const DESC_MIN = 110;
const DESC_MAX = 165;

/* ---------------------------------------------------------------- helpers */

function collect(target, out = []) {
  const abs = path.isAbsolute(target) ? target : path.join(ROOT, target);
  if (!fs.existsSync(abs)) return out;
  const st = fs.statSync(abs);
  if (st.isDirectory()) {
    for (const e of fs.readdirSync(abs)) {
      if (e.startsWith('.') || e === 'node_modules' || e === 'assets' || e === 'tools') continue;
      collect(path.join(abs, e), out);
    }
  } else if (abs.endsWith('.html')) {
    const rel = path.relative(ROOT, abs).replace(/\\/g, '/');
    if (!INFO_PAGES.has(rel)) out.push(abs);
  }
  return out;
}

// Tag balance over markup only. Void elements and self-closing tags are
// skipped; unclosed and stray tags are reported with the offending name.
function tagBalance(markup) {
  const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
    'link', 'meta', 'param', 'source', 'track', 'wbr']);
  const stack = [];
  const errs = [];
  const re = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b[^>]*?(\/?)>/g;
  let m;
  while ((m = re.exec(markup))) {
    const [, close, rawName, selfClose] = m;
    const name = rawName.toLowerCase();
    if (VOID.has(name) || selfClose) continue;
    if (!close) { stack.push(name); continue; }
    if (!stack.length) { errs.push(`stray </${name}>`); continue; }
    if (stack[stack.length - 1] === name) { stack.pop(); continue; }
    const idx = stack.lastIndexOf(name);
    if (idx === -1) errs.push(`stray </${name}>`);
    else {
      errs.push(`unclosed <${stack.slice(idx + 1).join('>, <')}> before </${name}>`);
      stack.length = idx;
    }
  }
  if (stack.length) errs.push(`never closed: <${stack.join('>, <')}>`);
  return errs;
}

function validate(file) {
  const html = fs.readFileSync(file, 'utf8');
  const errs = [];

  // Markup checks must ignore <script> bodies: sample HTML inside a JS string
  // is not real page markup.
  const markup = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '');

  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  const parsed = [];
  ldBlocks.forEach((m, i) => {
    try { parsed.push(JSON.parse(m[1])); }
    catch (e) { errs.push(`JSON-LD #${i + 1} invalid: ${e.message}`); }
  });

  const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '';
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';

  if (!title) errs.push('no <title>');
  else if (title.length > TITLE_MAX) errs.push(`title ${title.length} chars (max ${TITLE_MAX})`);

  if (!desc) errs.push('no meta description');
  else if (desc.length < DESC_MIN || desc.length > DESC_MAX) {
    errs.push(`meta description ${desc.length} chars (want ${DESC_MIN}-${DESC_MAX})`);
  }

  if (!/rel="canonical"/.test(html)) errs.push('no canonical');
  if (!/<h1[ >]/.test(markup)) errs.push('no <h1>');
  if ((markup.match(/<h1[ >]/g) || []).length > 1) errs.push('multiple <h1>');

  const details = (markup.match(/<details>/g) || []).length;
  const faqLd = parsed.find((o) => o && o['@type'] === 'FAQPage');
  if (faqLd) {
    const q = faqLd.mainEntity.length;
    if (q !== details) errs.push(`FAQ schema has ${q} questions but page renders ${details} <details>`);
  } else if (details > 0) {
    errs.push(`${details} FAQs on page but no FAQPage schema`);
  }

  errs.push(...tagBalance(markup));

  const words = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .split(/\s+/).filter(Boolean).length;

  return { errs, words, types: parsed.map((o) => o && o['@type']).filter(Boolean) };
}

/* -------------------------------------------------------------------- main */

const args = process.argv.slice(2);
const targets = args.length ? args : ['.'];

const files = [];
for (const t of targets) collect(t, files);

if (!files.length) {
  console.error('No pages matched.');
  process.exit(1);
}

let failed = 0;
for (const file of files.sort()) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  const { errs, words, types } = validate(file);
  if (errs.length) {
    failed++;
    console.log(`FAIL ${rel}\n      ${errs.join('\n      ')}`);
  } else {
    console.log(`ok   ${rel}  (${words}w, ${types.join('+') || 'no schema'})`);
  }
}

console.log(`\n${files.length - failed} passed, ${failed} failed.`);
process.exit(failed ? 1 : 0);
