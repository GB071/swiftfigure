#!/usr/bin/env node
/**
 * Verifies the wiring of the mode-tab control (for example SIP / Lumpsum).
 *
 * The markup, the show/hide rules and the page script all name modes
 * independently, so they can drift apart silently. This checks that:
 *   - every mode in a data-show-for group is a real tab
 *   - every mode the inline script branches on is a real tab
 *   - every tab is used by the script or by a field group (the default tab is
 *     exempt, since it is legitimately the "else" branch)
 *   - the default named in data-mode-tabs is one of the tabs
 *   - calchubModeTabs() is actually called
 *   - any data-label-for map only references real tabs
 *
 *   node tools/validate-tabs.js            # every page
 *   node tools/validate-tabs.js financial  # one directory
 *
 * Exits non-zero if any page fails.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

function collect(target, out = []) {
  const abs = path.isAbsolute(target) ? target : path.join(ROOT, target);
  if (!fs.existsSync(abs)) return out;
  const st = fs.statSync(abs);
  if (st.isDirectory()) {
    for (const e of fs.readdirSync(abs)) {
      if (e.startsWith('.') || e === 'node_modules' || e === 'assets' || e === 'tools') continue;
      collect(path.join(abs, e), out);
    }
  } else if (abs.endsWith('.html')) out.push(abs);
  return out;
}

function check(html) {
  const tabsBlock = html.match(/<div class="mode-tabs"[\s\S]*?<\/div>/);
  if (!tabsBlock) return null;   // page has no mode tabs, nothing to verify

  const errs = [];
  const tabs = [...tabsBlock[0].matchAll(/data-mode="([^"]+)"/g)].map((m) => m[1]);
  const dflt = (tabsBlock[0].match(/data-mode-tabs="([^"]*)"/) || [])[1];

  const shown = new Set();
  for (const m of html.matchAll(/data-show-for="([^"]+)"/g)) {
    m[1].trim().split(/\s+/).forEach((x) => shown.add(x));
  }
  for (const s of shown) if (!tabs.includes(s)) errs.push(`data-show-for="${s}" but no such tab`);

  const script = html.slice(html.lastIndexOf('<script>'));
  const compared = new Set([...script.matchAll(/mode\s*===\s*'([^']+)'/g)].map((m) => m[1]));
  for (const c of compared) if (!tabs.includes(c)) errs.push(`script branches on mode '${c}' but no such tab`);

  for (const t of tabs) {
    if (t !== dflt && !compared.has(t) && !shown.has(t)) {
      errs.push(`tab '${t}' is never used by the script or any field`);
    }
  }

  if (dflt && !tabs.includes(dflt)) errs.push(`default mode '${dflt}' is not one of the tabs`);
  if (!/calchubModeTabs\(/.test(html)) errs.push('mode tabs present but calchubModeTabs() never called');

  for (const m of html.matchAll(/data-label-for='([^']+)'/g)) {
    try {
      Object.keys(JSON.parse(m[1])).forEach((k) => {
        if (!tabs.includes(k)) errs.push(`data-label-for references mode '${k}' with no tab`);
      });
    } catch { errs.push('data-label-for is not valid JSON'); }
  }

  return { errs, tabs, dflt };
}

const args = process.argv.slice(2);
const files = [];
for (const t of (args.length ? args : ['.'])) collect(t, files);

let failed = 0, withTabs = 0;
for (const file of files.sort()) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  const res = check(fs.readFileSync(file, 'utf8'));
  if (!res) continue;
  withTabs++;
  if (res.errs.length) {
    failed++;
    console.log(`FAIL ${rel}\n      ${res.errs.join('\n      ')}`);
  } else {
    console.log(`ok   ${rel}  tabs=[${res.tabs.join(' | ')}] default=${res.dflt}`);
  }
}

console.log(`\n${withTabs - failed} of ${withTabs} page(s) with mode tabs passed.`);
process.exit(failed ? 1 : 0);
