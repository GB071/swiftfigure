# Adding a calculator

> **Historical.** This describes the old static site, removed 2026-11-30.
> Its pages and `main.js` survive only as parity-test fixtures in
> `tests/legacy-site/`; the build scripts and content packs it mentions are
> gone. For the current site see [../porting-calculators.md](../porting-calculators.md)
> and [../project/tech-stack.md](../project/tech-stack.md).

End-to-end recipe for a new tool page. Allow for the article being the longest
part: the calculator itself is usually an hour, the content a good deal more.

## 1. Decide the URL

`category/tool-name.html`, one level deep, lowercase, hyphenated. Choose the
name for the search term people actually use: `car-loan-calculator.html`, not
`vehicle-finance.html`.

The URL is permanent. Changing it later means a redirect and a temporary
ranking dip, so it is worth a minute of thought now.

## 2. Copy the closest existing page

Start from a page with the same shape rather than from scratch, so you inherit
the header, footer, breadcrumb and result panel already wired up.

| Shape | Copy from |
| --- | --- |
| Sliders, donut chart, currency | `financial/fd-calculator.html` |
| Mode tabs (either-or) | `financial/mutual-fund-calculator.html` |
| Gauge with bands | `health/bmi-calculator.html` |
| Text in, text out | `text/word-counter.html` |
| Multi-section form | `math/percentage-calculator.html` |

## 3. Update the page shell

- `<h1>` and the one-line description under it
- The breadcrumb: `Home / Category / This page`
- Leave the head SEO tags and JSON-LD alone; the builder replaces them
- Make sure the article region exists, even if empty:

```html
<div class="content-section"></div>
```

The builder needs that element to know where the article goes. It replaces the
whole thing with a `.page-body` wrapper containing the article and the sidebar.

## 4. Build the calculator

Inputs go in `.calc-form`, results in `.calc-result`. Use the shared components
rather than inventing new ones. See
[javascript-api.md](javascript-api.md) for sliders, mode tabs, currency and
charts.

Write the inline script at the bottom of the page, after `main.js`:

```js
(function () {
  // read inputs -> compute -> write results -> redraw chart
})();
```

Checklist for the script:

- `+field.value || 0` so an empty input is zero, not `NaN`
- Handle the zero-rate and zero-year cases without dividing by zero
- Call `calc()` once at the end so the page is never blank on load
- Listen for `input` on fields, plus `resize` and `currencychange` on `window`
- Use `fmtMoney` for currency and `fmtNum` for plain numbers

## 5. Verify the maths before writing about it

Extract the formula and check it against a known-good source, ideally a closed
form or an independent implementation:

```bash
node -e "
function closed(P,a,y){var r=a/12/100,n=y*12;return P*((Math.pow(1+r,n)-1)/r)*(1+r);}
console.log(Math.round(closed(10000,12,10)));   // 2323391
"
```

Test the edge cases too: zero rate, zero years, very large inputs, and any
branch the mode tabs introduce.

**Do not skip this.** Every worked example and table in the article has to match
what the calculator computes, and the only way to guarantee that is to compute
both from the same verified formula.

## 6. Write the content pack entry

Add a page entry to the appropriate pack in `tools/content/`. Full field
reference in [content-system.md](content-system.md#page-entry).

A page that competes for search traffic needs roughly:

- 1,000-1,500 words
- A lead paragraph explaining what the thing is
- A key-takeaways box
- How to use the calculator, as numbered steps
- The formula, with every term defined
- A worked example using real numbers from the calculator
- Two or three tables: sensitivity to the main variable, a comparison, a reference
- Common mistakes or things the calculator does not cover
- 8-10 FAQs
- 8 related calculators

Add the page to the `related` map of the packs that should link to it, and to
the homepage grid in `index.html`.

## 7. Generate the numbers for tables

Compute every published figure with the same formula the page uses, then paste
the results in. Never type a plausible-looking number.

```bash
node -e "
function inr(n){n=Math.round(n).toString();var l=n.slice(-3),o=n.slice(0,-3);
  if(o)l=o.replace(/\B(?=(\d{2})+(?!\d))/g,',')+','+l;return l;}
[10,15,20,25,30].forEach(function(y){ /* ... */ });
"
```

## 8. Build and validate

```bash
node tools/build-content.js <pack>
node tools/sync-sidebar.js
node tools/validate-pages.js <category>
node tools/validate-tabs.js <category>      # if the page has mode tabs
node tools/clean-chars.js .                 # normalise typography
node tools/build-sitemap.js
```

Then check internal links:

```bash
node -e "
const fs=require('fs'),path=require('path'),cp=require('child_process');
const files=cp.execSync('find . -name \"*.html\"').toString().trim().split('\n').map(f=>f.replace(/^\.\//,''));
let broken=0;
for(const f of files){const h=fs.readFileSync(f,'utf8'),d=path.dirname(f);
 for(const m of h.matchAll(/href=\"([^\"#?][^\"]*?)\"/g)){const x=m[1];
  if(/^(https?:|mailto:|tel:|data:|#)/.test(x))continue;
  const t=path.normalize(path.join(d,x.split('#')[0]));
  if(t.endsWith('.html')&&!fs.existsSync(t)){console.log('BROKEN '+f+' -> '+x);broken++;}}}
console.log('broken: '+broken);
"
```

## 9. Check it in a browser

The validators check structure, not appearance. Open the page and confirm:

- The calculator produces correct results, including at the extremes
- Mode tabs switch fields and recalculate
- The currency picker updates every money figure on the page
- The chart draws and redraws on resize
- Tables are readable at phone width and scroll rather than overflow
- The sidebar lists the right category and stacks below the article on mobile
- Nothing overflows horizontally at 360px wide

## Common mistakes

| Mistake | Consequence |
| --- | --- |
| Forgetting `<div class="content-section"></div>` | Builder reports `no .content-section` |
| Numeric columns marked on `td` only | Header and values misalign |
| Article numbers typed rather than computed | Published figures contradict the calculator |
| Forgetting the `currencychange` listener | Money figures go stale when currency changes |
| Not calling `calc()` on load | Page shows zeros until the user touches something |
| Nesting the page deeper than one directory | Every `../` link breaks |
| Adding the page but not to any `related` map | The page is an orphan with no internal links |
