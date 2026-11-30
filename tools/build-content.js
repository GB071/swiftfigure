#!/usr/bin/env node
/**
 * CalcHub content builder.
 *
 * Reads content packs from tools/content/<category>.js and rewrites, in each
 * target page:
 *   - <title>, meta description / keywords / robots, canonical, og:*, twitter:*
 *   - all application/ld+json blocks (WebApplication + BreadcrumbList
 *     + HowTo + FAQPage)
 *   - the contents of <div class="content-section"> ... </div>
 *
 * Everything else on the page, including the calculator markup and its inline
 * script, is left untouched.
 *
 *   node tools/build-content.js            # build every pack
 *   node tools/build-content.js financial  # build one pack
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://calchub.example.com';   // single source of truth for the domain

/* ---------------------------------------------------------------- helpers */

const esc = (s) => String(s)
  .replace(/&(?!(?:[a-zA-Z]+|#\d+);)/g, '&amp;')
  .replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Schema.org strings must be plain text: strip tags and normalise entities.
// Superscripts/subscripts carry meaning in formulas, so keep them readable
// rather than letting "(1 + r)<sup>n</sup>" collapse into "(1 + r)n".
const plain = (s) => String(s)
  .replace(/<sup>(.*?)<\/sup>/g, '^$1')
  .replace(/<sub>(.*?)<\/sub>/g, '_$1')
  .replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&nbsp;/g, ' ').replace(/&minus;/g, '-').replace(/&times;/g, 'x')
  // Written as escapes so a character sweep over this file cannot corrupt the
  // character classes: curly quotes, en/em dash, Unicode minus.
  .replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"')
  .replace(/[\u2013\u2014\u2212]/g, '-')
  .replace(/\s+/g, ' ').trim();

function jsonLd(obj) {
  return '<script type="application/ld+json">\n' +
    JSON.stringify(obj, null, 2) + '\n</script>';
}

/* ------------------------------------------------------------ body blocks */

const BLOCK = {
  // { p: "text" } or plain string
  p: (b) => `      <p>${b.p || b}</p>`,

  lead: (b) => `      <p class="lead">${b.lead}</p>`,

  h2: (b) => `      <h2 id="${b.id}">${b.h2}</h2>`,

  h3: (b) => `      <h3>${b.h3}</h3>`,

  takeaways: (b) => [
    '      <div class="takeaways">',
    `        <h3>${b.title || 'Key takeaways'}</h3>`,
    '        <ul>',
    ...b.takeaways.map((i) => `          <li>${i}</li>`),
    '        </ul>',
    '      </div>',
  ].join('\n'),

  callout: (b) => `      <div class="callout${b.warn ? ' warn' : ''}">${b.callout}</div>`,

  formula: (b) => `      <div class="formula-box"><strong>${b.formula}</strong>` +
    (b.where ? '<br><br>\n        ' + b.where.join('<br>\n        ') : '') + '\n      </div>',

  ul: (b) => ['      <ul>', ...b.ul.map((i) => `        <li>${i}</li>`), '      </ul>'].join('\n'),

  ol: (b) => ['      <ol>', ...b.ol.map((i) => `        <li>${i}</li>`), '      </ol>'].join('\n'),

  steps: (b) => ['      <ol class="step-list">',
    ...b.steps.map((i) => `        <li>${i}</li>`), '      </ol>'].join('\n'),

  // { table: { head: [...], rows: [[...]], num: [1,2], note: "..." } }
  table: (b) => {
    const t = b.table;
    const num = new Set(t.num || []);
    const th = t.head.map((h, i) => `<th${num.has(i) ? ' class="num"' : ''}>${h}</th>`).join('');
    const rows = t.rows.map((r) =>
      '            <tr>' + r.map((c, i) => `<td${num.has(i) ? ' class="num"' : ''}>${c}</td>`).join('') + '</tr>'
    );
    return [
      '      <div class="table-scroll">',
      '        <table class="data-table">',
      `          <thead><tr>${th}</tr></thead>`,
      '          <tbody>',
      ...rows,
      '          </tbody>',
      '        </table>',
      '      </div>',
      t.note ? `      <p class="updated-note">${t.note}</p>` : null,
    ].filter(Boolean).join('\n');
  },
};

function renderBlock(b) {
  if (typeof b === 'string') return BLOCK.p(b);
  const key = Object.keys(BLOCK).find((k) => b[k] !== undefined);
  if (!key) throw new Error('unknown block: ' + JSON.stringify(b).slice(0, 80));
  return BLOCK[key](b);
}

function renderToc(blocks) {
  const heads = blocks.filter((b) => typeof b === 'object' && b.h2 && b.id);
  if (heads.length < 4) return '';
  return [
    '      <nav class="toc" aria-label="On this page">',
    '        <h2>On this page</h2>',
    '        <ul>',
    ...heads.map((h) => `          <li><a href="#${h.id}">${h.toc || h.h2}</a></li>`),
    '          <li><a href="#faq">Frequently asked questions</a></li>',
    '        </ul>',
    '      </nav>',
    '',
  ].join('\n');
}

function renderFaq(faq) {
  return [
    '      <h2 id="faq">Frequently Asked Questions</h2>',
    '      <div class="faq">',
    ...faq.map((f) => `        <details><summary>${f.q}</summary><p>${f.a}</p></details>`),
    '      </div>',
  ].join('\n');
}

function renderRelated(related) {
  if (!related || !related.length) return '';
  return [
    '',
    '      <h2 class="mt-3">Related Calculators</h2>',
    '      <div class="related-grid mt-2">',
    ...related.map((r) =>
      `        <a class="calc-card" href="${r.href}"><div class="calc-card-icon${r.color ? ' ' + r.color : ''}">${r.icon}</div><div class="calc-card-text"><div class="calc-card-title">${r.title}</div></div></a>`),
    '      </div>',
  ].join('\n');
}

/* --------------------------------------------------------------- rewriting */

function buildHead(pack, page) {
  const url = `${SITE}/${page.file}`;
  const parts = [];

  parts.push(jsonLd({
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: page.name,
    url,
    applicationCategory: pack.appCategory || 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    description: plain(page.schemaDescription || page.description),
    ...(page.features ? { featureList: page.features } : {}),
  }));

  parts.push(jsonLd({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: pack.categoryName, item: `${SITE}/#${pack.categoryId}` },
      { '@type': 'ListItem', position: 3, name: page.name, item: url },
    ],
  }));

  if (page.howto && page.howto.length) {
    parts.push(jsonLd({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: `How to use the ${page.name}`,
      totalTime: 'PT1M',
      step: page.howto.map((s, i) => ({
        '@type': 'HowToStep', position: i + 1, name: s.name, text: plain(s.text),
      })),
    }));
  }

  parts.push(jsonLd({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faq.map((f) => ({
      '@type': 'Question',
      name: plain(f.q),
      acceptedAnswer: { '@type': 'Answer', text: plain(f.a) },
    })),
  }));

  return parts.join('\n');
}

function buildMeta(pack, page) {
  const url = `${SITE}/${page.file}`;
  return [
    `<title>${page.title}</title>`,
    `<meta name="description" content="${esc(page.description)}">`,
    `<meta name="keywords" content="${esc(page.keywords)}">`,
    `<link rel="canonical" href="${url}">`,
    '<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">',
    '<meta property="og:type" content="website">',
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:title" content="${esc(page.ogTitle || page.title.split(' | ')[0])}">`,
    `<meta property="og:description" content="${esc(page.description)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${esc(page.ogTitle || page.title.split(' | ')[0])}">`,
    `<meta name="twitter:description" content="${esc(page.description)}">`,
  ].join('\n');
}

function buildBody(page) {
  const blocks = page.body.map(renderBlock).join('\n\n');
  return [
    renderToc(page.body),
    blocks,
    '',
    renderFaq(page.faq),
    renderRelated(page.related),
  ].filter(Boolean).join('\n');
}

/* ------------------------------------------------------------- sidebar */

/*
 * The sidebar leads with the pages most relevant to what the reader is looking
 * at: the other tools in the same category. A cross-category "popular" rail
 * follows it for discovery.
 *
 * The category rail is built from the page index rather than a hand-kept list,
 * so adding or removing a page updates every sibling's sidebar automatically.
 * A pack or a page may still override the whole thing with a `sidebar` key.
 */

// Heading for the category rail, keyed by directory.
const CATEGORY_RAIL_TITLE = {
  financial: 'More Financial Calculators',
  health: 'More Health Calculators',
  math: 'More Math Calculators',
  business: 'More Business Calculators',
  developer: 'More Developer Tools',
  security: 'More Security Tools',
  text: 'More Text Tools',
  seo: 'More SEO Tools',
  time: 'More Time Tools',
  generators: 'More Generators',
  productivity: 'More Productivity Tools',
};

// A deliberate spread across categories, not a finance-only list, because the
// site is not a finance site.
const POPULAR = [
  ['SIP Calculator', 'financial/sip-calculator.html'],
  ['EMI Calculator', 'financial/emi-calculator.html'],
  ['Home Loan Calculator', 'financial/home-loan-calculator.html'],
  ['Compound Interest Calculator', 'financial/compound-interest-calculator.html'],
  ['Time Zone Converter', 'time/timezone-converter.html'],
  ['Percentage Calculator', 'math/percentage-calculator.html'],
  ['Age Calculator', 'math/age-calculator.html'],
  ['BMI Calculator', 'health/bmi-calculator.html'],
  ['Word Counter', 'text/word-counter.html'],
  ['Password Generator', 'security/password-generator.html'],
  ['JSON Formatter', 'developer/json-formatter.html'],
  ['QR Code Generator', 'generators/qr-code.html'],
];

const dirOf = (file) => file.split('/')[0];

/*
 * Index of every page on the site: file path -> display name. Built from all
 * content packs, so it stays correct as pages are added and removed.
 *
 * financial/sip-calculator.html is hand-authored and in no pack, so it is
 * registered explicitly; without it the other financial pages would omit it
 * from their category rail.
 */
let PAGE_INDEX = null;

function buildPageIndex() {
  if (PAGE_INDEX) return PAGE_INDEX;
  PAGE_INDEX = new Map([['financial/sip-calculator.html', 'SIP Calculator']]);
  const dir = path.join(__dirname, 'content');
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.js')) continue;
    for (const page of require(path.join(dir, f)).pages) {
      PAGE_INDEX.set(page.file, page.name);
    }
  }
  return PAGE_INDEX;
}

// Sibling pages in the same directory, alphabetical by display name, with the
// current page included so the reader can see where they are.
function categoryRail(page) {
  const index = buildPageIndex();
  const here = dirOf(page.file);
  const links = [...index.entries()]
    .filter(([file]) => dirOf(file) === here)
    .map(([file, name]) => [name, file])
    .sort((a, b) => a[0].localeCompare(b[0]));

  if (links.length < 2) return null;   // nothing to link to but itself
  return { title: CATEGORY_RAIL_TITLE[here] || 'More Tools', links };
}

function defaultSidebar(page) {
  const rail = categoryRail(page);
  const popular = {
    title: 'Popular Calculators',
    // Drop any popular entry already shown in the category rail above.
    links: POPULAR.filter(([, href]) => !rail || !rail.links.some(([, h]) => h === href)),
  };
  return [rail, popular].filter((b) => b && b.links.length);
}

function renderSidebar(pack, page) {
  const boxes = page.sidebar || pack.sidebar || defaultSidebar(page);
  const out = ['      <aside class="calc-sidebar">'];
  for (const box of boxes) {
    out.push('        <nav class="side-box" aria-label="' + esc(box.title) + '">');
    out.push(`          <h2>${box.title}</h2>`);
    out.push('          <ul>');
    for (const [label, href] of box.links) {
      // Every tool page sits one directory deep, so links are relative to it.
      const current = href === page.file;
      out.push(current
        ? `            <li><a href="../${href}" aria-current="page">${label}</a></li>`
        : `            <li><a href="../${href}">${label}</a></li>`);
    }
    out.push('          </ul>');
    out.push('        </nav>');
  }
  out.push('      </aside>');
  return out.join('\n');
}

// Find the element to replace: the .page-body wrapper if this page has already
// been built once, otherwise the bare .content-section from the original
// markup. Returns the span of the whole element including its tags.
function findRegion(html) {
  for (const cls of ['page-body', 'content-section']) {
    const open = html.match(new RegExp(`<div class="${cls}"[^>]*>`));
    if (!open) continue;
    const afterOpen = open.index + open[0].length;
    let depth = 1;
    const re = /<(\/?)div\b[^>]*>/g;
    re.lastIndex = afterOpen;
    let m;
    while ((m = re.exec(html))) {
      depth += m[1] ? -1 : 1;
      if (depth === 0) {
        return { start: open.index, end: m.index + m[0].length };
      }
    }
    return { error: `unbalanced .${cls}` };
  }
  return { error: 'no .content-section' };
}

// Swap the article region for a freshly built article + sidebar.
function replaceContentSection(html, pack, page) {
  const region = findRegion(html);
  if (region.error) return { html, ok: false, reason: region.error };

  const block = [
    '<div class="page-body">',
    '      <div class="content-section">',
    buildBody(page),
    '      </div>',
    '',
    renderSidebar(pack, page),
    '    </div>',
  ].join('\n');

  return { html: html.slice(0, region.start) + block + html.slice(region.end), ok: true };
}

function stripOldHead(html) {
  return html
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, '')
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace(/<meta name="(description|keywords|robots)"[^>]*>\s*/g, '')
    .replace(/<meta (?:property|name)="(?:og|twitter):[^"]*"[^>]*>\s*/g, '')
    .replace(/<link rel="canonical"[^>]*>\s*/, '');
}

function applyPage(pack, page) {
  const abs = path.join(ROOT, page.file);
  if (!fs.existsSync(abs)) return { file: page.file, ok: false, reason: 'missing file' };

  let html = fs.readFileSync(abs, 'utf8');
  html = stripOldHead(html);

  // Re-insert head content right after the viewport meta.
  const anchor = html.match(/<meta name="viewport"[^>]*>\n?/);
  if (!anchor) return { file: page.file, ok: false, reason: 'no viewport meta' };
  const head = buildMeta(pack, page) + '\n';
  html = html.slice(0, anchor.index + anchor[0].length) + head + html.slice(anchor.index + anchor[0].length);

  // JSON-LD goes just before </head>.
  html = html.replace('</head>', buildHead(pack, page) + '\n</head>');

  const res = replaceContentSection(html, pack, page);
  if (!res.ok) return { file: page.file, ok: false, reason: res.reason };

  fs.writeFileSync(abs, res.html);
  return { file: page.file, ok: true };
}

/* -------------------------------------------------------------------- main */

module.exports = { renderSidebar, defaultSidebar, buildPageIndex, findRegion };

if (require.main !== module) return;

const only = process.argv.slice(2);
const packDir = path.join(__dirname, 'content');
const packs = fs.readdirSync(packDir).filter((f) => f.endsWith('.js'))
  .filter((f) => !only.length || only.includes(path.basename(f, '.js')));

let okCount = 0, failCount = 0;
for (const pf of packs) {
  const pack = require(path.join(packDir, pf));
  for (const page of pack.pages) {
    const r = applyPage(pack, page);
    if (r.ok) { okCount++; console.log(`  built  ${r.file}`); }
    else { failCount++; console.log(`  FAIL   ${r.file}: ${r.reason}`); }
  }
}
console.log(`\n${okCount} page(s) built, ${failCount} failed.`);
process.exit(failCount ? 1 : 0);
