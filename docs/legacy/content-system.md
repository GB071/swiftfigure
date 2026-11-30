# The content system

> **Historical.** This describes the old static site, removed 2026-11-30.
> Its pages and `main.js` survive only as parity-test fixtures in
> `tests/legacy-site/`; the build scripts and content packs it mentions are
> gone. For the current site see [../porting-calculators.md](../porting-calculators.md)
> and [../project/tech-stack.md](../project/tech-stack.md).

Article content for the tool pages lives in `tools/content/*.js`, not in the
HTML. `tools/build-content.js` reads those packs and rewrites the generated
regions of each page.

## Why

Every page needs a title, a meta description, four JSON-LD blocks, a table of
contents, an article, 8-10 FAQs, a related-links grid and a sidebar. Keeping
that in HTML means a structural change is 86 near-identical edits and the
inevitable drift between them. Keeping the prose in a data file means the
markup is generated identically every time, and a change to page structure is a
change to one function.

## Packs

| Pack | Pages |
| --- | --- |
| `financial-invest.js` | Mutual fund, FD, RD, PPF, compound interest |
| `financial-loans.js` | EMI, home loan, car loan, personal loan |
| `financial-tax.js` | GST, HRA, income tax, NPS, retirement |
| `health.js` | BMI, BMR, calorie, body fat, ideal weight, water, due date |
| `math.js` | Percentage, age, date, temperature, length, weight, area, volume, speed, scientific, random number |
| `business.js` | Profit margin, ROI, salary, freelance rate, tip |
| `text.js` | All 13 text tools |
| `security.js` | All 8 security tools |
| `developer-data.js` | JSON, CSV, XML, URL encoding, regex |
| `developer-web.js` | Colour, minifiers, image Base64, meta tags |
| `seo.js` | All 6 SEO tools |
| `time-tools.js` | Time, generator and productivity tools |

`financial/sip-calculator.html` is deliberately not in a pack; see
[architecture.md](architecture.md#what-is-generated-and-what-is-not).

## Running the builder

```bash
node tools/build-content.js                  # all packs
node tools/build-content.js health           # one pack, by filename
node tools/build-content.js seo math         # several
```

The builder is idempotent: running it twice produces the same file. It reports
one line per page and exits non-zero if any page fails.

Failures you might see:

| Message | Cause |
| --- | --- |
| `missing file` | The `file:` path in the pack does not exist |
| `no .content-section` | The page has no article region for the builder to target |
| `no viewport meta` | The head does not match the expected skeleton |
| `unbalanced .content-section` | A `<div>` is unclosed inside the article region |

## Pack shape

```js
module.exports = {
  categoryId: 'health',              // anchor on the homepage, used in breadcrumbs
  categoryName: 'Health Calculators',
  appCategory: 'HealthApplication',  // schema.org applicationCategory
  sidebar: [...],                    // optional, overrides the generated default
  pages: [ /* page entries */ ],
};
```

## Page entry

```js
{
  file: 'health/bmi-calculator.html',   // path from the site root
  name: 'BMI Calculator',               // used in schema and breadcrumbs
  title: 'BMI Calculator - Body Mass Index | CalcHub',   // max 65 chars
  ogTitle: 'BMI Calculator - Body Mass Index',           // optional
  description: '...',                   // 110-165 characters
  keywords: 'comma, separated, terms',
  features: 'Shown in schema.org featureList',
  schemaDescription: '...',             // optional, defaults to description
  howto: [ { name: 'Step name', text: 'Step text' } ],   // becomes HowTo schema
  body: [ /* blocks, below */ ],
  faq:  [ { q: '...', a: '...' } ],     // 8-10 entries
  related: R('bmr', 'cal', 'water'),    // keys into the pack's related map
  sidebar: [...],                       // optional, overrides the pack
}
```

### The `related` map

Each pack defines a `related` object at the top and a helper `R()` that turns
short keys into card objects:

```js
const related = {
  bmr: { href: '../health/bmr-calculator.html', icon: '&#x1F525;', title: 'BMR & TDEE', color: 'orange' },
};
const R = (...k) => k.map((x) => related[x]);
```

`color` is one of `blue`, `orange`, `purple`, `pink` or empty for the default
indigo. Eight related cards per page is the established pattern.

## Body blocks

`body` is an array. Each entry is one block.

| Block | Shape | Renders |
| --- | --- | --- |
| Paragraph | `'text'` or `{ p: 'text' }` | `<p>` |
| Lead paragraph | `{ lead: 'text' }` | Larger opening paragraph |
| Heading | `{ h2: 'Title', id: 'anchor' }` | `<h2>` and a TOC entry |
| Sub-heading | `{ h3: 'Title' }` | `<h3>`, no TOC entry |
| Key takeaways | `{ takeaways: ['...'] }` | Tinted summary box |
| Callout | `{ callout: 'html' }` | Left-bordered note |
| Warning callout | `{ callout: 'html', warn: true }` | Amber variant |
| Formula | `{ formula: 'html', where: ['...'] }` | Monospace formula box |
| Bullet list | `{ ul: ['...'] }` | `<ul>` |
| Numbered list | `{ ol: ['...'] }` | `<ol>` |
| Numbered steps | `{ steps: ['...'] }` | `<ol>` with numbered circles |
| Table | `{ table: {...} }` | See below |

### Tables

```js
{ table: {
  head: ['Tenure', 'Monthly EMI', 'Total interest'],
  num: [1, 2],                  // zero-based indexes of numeric columns
  rows: [
    ['10 years', '61,993', '24,39,141'],
  ],
  note: 'Optional caption below the table.',
} }
```

`num` adds `class="num"` to those columns in **both** the header and the body,
which right-aligns them together and applies tabular figures. Getting this
wrong is what makes a table look misaligned.

### Table of contents

Generated automatically when a page has four or more `h2` blocks with an `id`.
Add `toc: 'Shorter label'` to an `h2` to use different wording in the list.

### HTML inside blocks

Blocks accept inline HTML: `<strong>`, `<em>`, `<a>`, `<sup>`, `<sub>`, `<br>`.

Escape `<` and `>` when you mean the characters themselves, or they are parsed
as markup and the page fails validation. This caught out a regex FAQ answer
containing `<a><b>` during the initial build.

Schema.org text is plain text, so the builder strips tags when generating
JSON-LD. It converts `<sup>n</sup>` to `^n` and `<sub>k</sub>` to `_k` first, so
`(1 + r)<sup>n</sup>` becomes `(1 + r)^n` rather than the meaningless `(1 + r)n`.

## The sidebar

Two link rails beside the article, generated rather than hand-kept:

1. **The category rail**, first, because it is the most relevant. It lists
   every other tool in the same directory, alphabetically, with the current
   page included and marked. A page in `math/` gets "More Math Calculators";
   a page in `text/` gets "More Text Tools".
2. **"Popular Calculators"**, a fixed cross-category list for discovery.
   Entries already shown in the category rail are dropped, so no link appears
   twice on a page.

Both come from `defaultSidebar()` in `build-content.js`, which reads a page
index built from every content pack. Adding or removing a page therefore
updates the sidebar of all its siblings automatically, with no list to
maintain. The rail heading per directory is in `CATEGORY_RAIL_TITLE`, and the
cross-category list is `POPULAR`.

Override for a whole pack, or for one page, with a `sidebar` key:

```js
sidebar: [
  {
    title: 'Popular Calculators',
    links: [
      ['SIP Calculator', 'financial/sip-calculator.html'],
      ['EMI Calculator', 'financial/emi-calculator.html'],
    ],
  },
],
```

Paths are written from the site root. The builder adds the `../` prefix and
marks the current page with `aria-current="page"`, which styles it as plain
text so a page never links to itself.

Pages not owned by a pack (currently only the SIP calculator) are refreshed
separately:

```bash
node tools/sync-sidebar.js
```

Run it after changing the sidebar rules or adding a page, so the hand-authored
page does not drift from the generated ones.

## Adding or moving a page

- **Adding**: create the HTML with a `<div class="content-section"></div>`
  placeholder, add a page entry to a pack, run the builder. Full recipe in
  [adding-a-calculator.md](adding-a-calculator.md).
- **Renaming**: update `file:` in the pack, update the `related` maps of every
  pack that links to it, then run the builder and the link check.
- **Deleting**: delete the HTML, remove its page entry, remove it from every
  `related` map and from any `sidebar` override, and remove its homepage card.
  Then regenerate the sitemap, run `sync-sidebar.js`, and run the link check;
  a stale link in a hand-written page is exactly what it catches.
