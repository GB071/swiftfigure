#!/usr/bin/env node
/**
 * Regenerates sitemap.xml from the pages actually on disk, so it can never
 * drift out of sync with the site.
 *
 *   node tools/build-sitemap.js
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://calchub.example.com';   // keep in step with build-content.js

// Priority by directory, with a few high-value pages promoted individually.
const DIR_PRIORITY = {
  '': 0.5, financial: 0.85, health: 0.8, math: 0.75, business: 0.75,
  developer: 0.7, security: 0.7, text: 0.7, seo: 0.7, time: 0.65,
  generators: 0.65, productivity: 0.6,
};
const PAGE_PRIORITY = {
  'financial/emi-calculator.html': 0.95,
  'financial/sip-calculator.html': 0.95,
  'financial/income-tax-calculator.html': 0.95,
  'financial/home-loan-calculator.html': 0.9,
  'health/bmi-calculator.html': 0.9,
  'math/percentage-calculator.html': 0.85,
  'about.html': 0.5, 'contact.html': 0.4, 'privacy.html': 0.3, 'terms.html': 0.3,
};

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['assets', 'tools'].includes(path.relative(ROOT, full))) continue;
      walk(full, out);
    } else if (entry.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

const rows = walk(ROOT)
  .map((abs) => {
    const rel = path.relative(ROOT, abs).replace(/\\/g, '/');
    const dir = rel.includes('/') ? rel.split('/')[0] : '';
    return {
      rel,
      loc: rel === 'index.html' ? `${SITE}/` : `${SITE}/${rel}`,
      lastmod: fs.statSync(abs).mtime.toISOString().slice(0, 10),
      priority: PAGE_PRIORITY[rel] ?? (rel === 'index.html' ? 1.0 : DIR_PRIORITY[dir] ?? 0.6),
    };
  })
  .sort((a, b) => b.priority - a.priority || a.rel.localeCompare(b.rel));

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...rows.map((r) =>
    `  <url><loc>${r.loc}</loc><lastmod>${r.lastmod}</lastmod>` +
    `<changefreq>${r.priority >= 0.85 ? 'weekly' : 'monthly'}</changefreq>` +
    `<priority>${r.priority.toFixed(2)}</priority></url>`),
  '</urlset>',
  '',
].join('\n');

fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml);
console.log(`sitemap.xml written with ${rows.length} URLs`);
