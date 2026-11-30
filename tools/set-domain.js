#!/usr/bin/env node
/**
 * Swaps the placeholder domain for the real one across the whole site.
 * Run this once, after the domain is registered.
 *
 *   node tools/set-domain.js https://calchub.in
 *
 * It rewrites every canonical, og:url, JSON-LD url, sitemap entry and the
 * robots.txt sitemap line, and updates the two build scripts so future
 * regenerations use the new domain too.
 */

const fs = require('fs');
const path = require('path');

const OLD = 'https://calchub.example.com';
const raw = process.argv[2];

if (!raw) {
  console.error('Usage: node tools/set-domain.js https://yourdomain.com');
  process.exit(1);
}

// Normalise: require a scheme, drop any trailing slash.
let next = raw.trim().replace(/\/+$/, '');
if (!/^https?:\/\//.test(next)) next = 'https://' + next;
if (!/^https:\/\/[a-z0-9][a-z0-9.-]*\.[a-z]{2,}$/i.test(next)) {
  console.error(`"${next}" does not look like a valid https domain.`);
  process.exit(1);
}

const ROOT = path.join(__dirname, '..');
const EXTS = new Set(['.html', '.xml', '.txt', '.js']);

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || e.name === 'node_modules') continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, out);
    else if (EXTS.has(path.extname(e.name))) out.push(full);
  }
  return out;
}

let files = 0, hits = 0;
for (const file of walk(ROOT)) {
  const before = fs.readFileSync(file, 'utf8');
  if (!before.includes(OLD)) continue;
  const count = before.split(OLD).length - 1;
  fs.writeFileSync(file, before.split(OLD).join(next));
  files++; hits += count;
  console.log(`  ${path.relative(ROOT, file).replace(/\\/g, '/')} - ${count}`);
}

console.log(`\nReplaced ${hits} reference(s) across ${files} file(s).`);
console.log(`Domain is now ${next}`);
if (hits) console.log('\nNext: re-run `node tools/build-sitemap.js` if you change any pages.');
