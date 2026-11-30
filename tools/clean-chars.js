#!/usr/bin/env node
/**
 * Replaces typographic characters that read as machine-generated with plain
 * ASCII equivalents: em dash, en dash, the Unicode minus sign, ellipsis, and
 * arrows used in prose.
 *
 * Deliberately LEFT ALONE:
 *   - Maths and currency notation that is standard on a calculator site:
 *     x d7, f7, b0, 2248, b2, b3, 03c0, 20b9, 221a, b1, 2265, 221e, 03a3, bd
 *   - Functional UI icons in buttons and tool cards (refresh, swap, backspace)
 *   - Accented and non-Latin characters used as worked examples in the text
 *     and developer tools, where the character IS the subject matter
 *
 *   node tools/clean-chars.js <path> [path...]
 *   node tools/clean-chars.js --check <path>   # report only, change nothing
 */

const fs = require('fs');
const path = require('path');

/* Contextual replacements, applied before the blanket ones. Order matters. */
const CONTEXTUAL = [
  // Line-break glyphs used to illustrate whitespace in tables
  ['"line one⏎line two"', '"line one[newline]line two"'],
  ['Line 1 ⏎⏎⏎ Line 2', 'Line 1, then blank lines, then Line 2'],
  ['a sentence bro⏎ken up', 'a sentence bro[newline]ken up'],
  ['Line 1 ⏎ Line 2 ⏎ Line 3', 'Line 1, Line 2, Line 3'],
  ['Name→→Value', 'Name[tab][tab]Value'],

  // Arrows in prose and formulas
  ['a→4, e→3, o→0, i→1, s→$', 'a to 4, e to 3, o to 0, i to 1, s to $'],
  ['FF → 255 (red)', 'FF = 255 (red)'],
  ['57 → 87 (green)', '57 = 87 (green)'],
  ['33 → 51 (blue)', '33 = 51 (blue)'],
  ['<br>→ /search', '<br>gives /search'],
  ['4.2 L → 5.1 L', '4.2 L to 5.1 L'],
  ['space → %20', 'space becomes %20'],
  ['100 → 150', '100 to 150'],
  ['0 → 32', '0 to 32'],

  // Two-way arrows in headings and card titles
  ['HEX ↔ RGB', 'HEX to RGB'],
  ['Image ↔ Base64', 'Image to Base64'],
  ['HTML ↔ Text', 'HTML to Text'],
  ['Markdown ↔ HTML', 'Markdown to HTML'],
  ['JSON → CSV', 'JSON to CSV'],
  ['CSV → JSON', 'CSV to JSON'],
  ['Image → Base64', 'Image to Base64'],
  ['HTML → Text', 'HTML to Text'],
  ['Markdown → HTML', 'Markdown to HTML'],
  ['Base64 → Image', 'Base64 to Image'],
  ['Text → HTML', 'Text to HTML'],
  ['CSS →', 'CSS to'],

  // Status separators in tool output
  [' · ', ' | '],
];

/* Blanket replacements for the typographic tells. */
const BLANKET = [
  [/\s—\s/g, ' - '],   // spaced em dash
  [/—/g, '-'],         // any remaining em dash
  [/\s–\s/g, ' - '],   // spaced en dash
  [/–/g, '-'],         // en dash in ranges
  [/−/g, '-'],         // Unicode minus sign
  [/…/g, '...'],       // ellipsis
  [/[‘’]/g, "'"], // curly single quotes
  [/[“”]/g, '"'], // curly double quotes
  [/\s*→\s*/g, ' to '],   // any remaining prose arrow
  [/\s*↔\s*/g, ' to '],
];

function clean(text) {
  let out = text;
  for (const [from, to] of CONTEXTUAL) out = out.split(from).join(to);
  for (const [re, to] of BLANKET) out = out.replace(re, to);
  return out;
}

module.exports = { clean, CONTEXTUAL, BLANKET };

if (require.main !== module) return;

const args = process.argv.slice(2);
const checkOnly = args.includes('--check');
const targets = args.filter((a) => a !== '--check');

if (!targets.length) {
  console.error('Usage: node tools/clean-chars.js [--check] <path> [path...]');
  process.exit(1);
}

const EXTS = new Set(['.html', '.js', '.css', '.xml', '.txt', '.md']);

function walk(p, out = []) {
  const st = fs.statSync(p);
  if (st.isDirectory()) {
    for (const e of fs.readdirSync(p)) {
      if (e.startsWith('.') || e === 'node_modules') continue;
      walk(path.join(p, e), out);
    }
  } else if (EXTS.has(path.extname(p))) {
    out.push(p);
  }
  return out;
}

// Build scripts hold replacement tables and regex character classes made of
// the very characters this tool rewrites, so sweeping them corrupts the code.
// Their comments are cleaned by hand instead.
const TOOLS_DIR = path.resolve(__dirname);
const isBuildScript = (f) =>
  path.resolve(f).startsWith(TOOLS_DIR + path.sep) &&
  path.extname(f) === '.js' &&
  !path.resolve(f).includes(path.sep + 'content' + path.sep);

let changed = 0, total = 0, skipped = 0;
for (const t of targets) {
  for (const file of walk(t)) {
    if (isBuildScript(file)) { skipped++; continue; }
    const before = fs.readFileSync(file, 'utf8');
    const after = clean(before);
    if (before === after) continue;
    let n = 0;
    for (let i = 0; i < before.length; i++) {
      if ('—–−…→↔‘’“”⏎·'.includes(before[i])) n++;
    }
    total += n;
    changed++;
    if (!checkOnly) fs.writeFileSync(file, after);
    console.log(`  ${checkOnly ? 'would fix' : 'fixed'}  ${file.replace(/\\/g, '/')}  (${n})`);
  }
}
console.log(`\n${checkOnly ? 'Would change' : 'Changed'} ${changed} file(s), ${total} character(s).`);
if (skipped) console.log(`Skipped ${skipped} build script(s); clean those by hand.`);
