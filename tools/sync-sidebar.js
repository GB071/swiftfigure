#!/usr/bin/env node
/**
 * Refreshes the sidebar on pages that are NOT listed in a content pack.
 *
 * `build-content.js` regenerates the sidebar for every page it owns. One page
 * (financial/sip-calculator.html) is hand-authored and in no pack, so it would
 * otherwise keep whatever sidebar it was given when it was first wrapped.
 * This script re-renders the sidebar for any such page using exactly the same
 * function the builder uses, so all pages stay consistent.
 *
 *   node tools/sync-sidebar.js
 *
 * Run it after changing the sidebar rules, or after adding or removing a page.
 */

const fs = require('fs');
const path = require('path');

const { renderSidebar, buildPageIndex } = require('./build-content.js');

const ROOT = path.join(__dirname, '..');

/* Pages the builder owns, so this script can skip them. */
function packedPages() {
  const owned = new Set();
  const dir = path.join(__dirname, 'content');
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.js')) continue;
    for (const page of require(path.join(dir, f)).pages) owned.add(page.file);
  }
  return owned;
}

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || ['assets', 'tools', 'docs', 'node_modules'].includes(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, out);
    else if (e.name.endsWith('.html')) out.push(full);
  }
  return out;
}

// Replace the existing <aside class="calc-sidebar"> ... </aside> element.
function replaceSidebar(html, markup) {
  const open = html.match(/<aside class="calc-sidebar"[^>]*>/);
  if (!open) return null;
  const close = html.indexOf('</aside>', open.index);
  if (close === -1) return null;
  return html.slice(0, open.index) + markup.trimStart() + html.slice(close + '</aside>'.length);
}

const owned = packedPages();
const index = buildPageIndex();
let updated = 0, skipped = 0;

for (const abs of walk(ROOT)) {
  const rel = path.relative(ROOT, abs).replace(/\\/g, '/');
  if (owned.has(rel)) { skipped++; continue; }
  if (!index.has(rel)) continue;          // not a tool page (about, index, ...)

  const html = fs.readFileSync(abs, 'utf8');
  if (!html.includes('class="calc-sidebar"')) {
    console.log(`  no sidebar to sync in ${rel}`);
    continue;
  }

  const next = replaceSidebar(html, renderSidebar({}, { file: rel }));
  if (!next) { console.log(`  FAILED to locate sidebar in ${rel}`); continue; }
  if (next === html) { console.log(`  unchanged ${rel}`); continue; }

  fs.writeFileSync(abs, next);
  console.log(`  synced   ${rel}`);
  updated++;
}

console.log(`\n${updated} page(s) synced, ${skipped} owned by a content pack.`);
