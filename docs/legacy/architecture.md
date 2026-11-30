# Architecture

> **Historical.** This describes the old static site, removed 2026-11-30.
> Its pages and `main.js` survive only as parity-test fixtures in
> `tests/legacy-site/`; the build scripts and content packs it mentions are
> gone. For the current site see [../porting-calculators.md](../porting-calculators.md)
> and [../project/tech-stack.md](../project/tech-stack.md).

## Design decisions

The site is deliberately plain. Three constraints drove every structural
choice:

1. **No build step is required to view or ship a page.** The HTML in the
   repository is exactly what the server sends. The Node scripts in `tools/`
   are optional conveniences that rewrite that HTML in place; they are not a
   compile stage and there is no `dist/` directory.
2. **Everything runs client-side.** No page sends user input anywhere. This is
   a genuine feature for the security, developer and text tools, and it is
   stated on those pages.
3. **One stylesheet, one script.** Every page loads the same
   `assets/css/main.css` and `assets/js/main.js`, so a component added once is
   available everywhere and the browser caches both across the whole site.

## Repository layout

```
/
  index.html              Homepage: category grids and search
  about.html contact.html privacy.html terms.html
  robots.txt              Points at the sitemap
  sitemap.xml             Generated; do not hand-edit

  assets/
    css/main.css          The entire stylesheet
    js/main.js            The entire shared script
    images/favicon.svg

  business/ developer/ financial/ generators/ health/ math/
  productivity/ security/ seo/ text/ time/
                          One HTML file per tool, one level deep

  tools/                  Node build and validation scripts
    build-content.js      Rewrites head SEO + article + sidebar
    build-sitemap.js      Regenerates sitemap.xml
    sync-sidebar.js       Refreshes sidebars on pages not in a pack
    clean-chars.js        Typography normaliser
    set-domain.js         Placeholder domain swap
    validate-pages.js     Structural + SEO checks
    validate-tabs.js      Mode-tab wiring checks
    content/*.js          Article content, one pack per subject area

  docs/                   This documentation
```

Tool pages are always exactly one directory deep. The builder and the sidebar
renderer both rely on that, using `../` to reach the site root. A page nested
two levels deep would produce broken relative links.

## Anatomy of a tool page

Every tool page follows the same skeleton. The regions marked *generated* are
rewritten by `tools/build-content.js`; everything else is hand-written and
never touched by it.

```html
<head>
  meta charset, viewport
  title, description, keywords, canonical, robots, og:*, twitter:*   <- generated
  stylesheet + fonts
  4 x application/ld+json blocks                                     <- generated
</head>
<body>
  <header class="site-header">        site nav, shared across pages
  <main class="calc-page">
    <nav class="breadcrumb">          Home / Category / This page
    <header class="calc-header">      h1 + one-line description

    <div class="calc-layout">         THE CALCULATOR - never generated
      <div class="calc-form">           inputs, sliders, mode tabs
      <aside class="calc-result">       summary, chart, breakdown

    <div class="page-body">           <- generated, whole block
      <div class="content-section">     TOC, article, FAQ, related grid
      <aside class="calc-sidebar">      Category rail + popular rail

  <footer class="site-footer">        shared across pages
  <script src="../assets/js/main.js">
  <script> ... per-page calculator logic ...   never generated
</body>
```

The split matters: **the calculator markup and its inline script are yours to
edit by hand, and a rebuild will not disturb them.** The article, the sidebar
and the head SEO come from a content pack.

## The `calc-layout` grid

`.calc-layout` is the calculator itself: a single column on mobile, two columns
from 900px up. The left column `.calc-form` holds inputs; the right column
`.calc-result` holds the outcome.

On mobile the result panel reorders itself so the headline figure appears
before the chart, which matters because the summary is the thing people came
for and a canvas chart pushes it below the fold otherwise.

## The `page-body` grid

`.page-body` wraps the article and the sidebar: one column on mobile, and
`1fr 300px` from 1024px up. The sidebar scrolls with the page rather than
sticking. It is generated as a whole block, so the builder can be run
repeatedly without nesting wrappers.

## CSS organisation

`assets/css/main.css` is one file, ordered as:

1. **Design tokens** on `:root` - colours, shadows, radii, motion, container
   width. Nothing else in the file hard-codes a colour.
2. **Base and layout** - reset, typography, `.container`, header, footer, nav.
3. **Homepage** - hero, search box and results, category grids.
4. **Calculator components** - `.calc-layout`, `.calc-form`, `.calc-result`,
   inputs, sliders, the custom select and date picker, charts, gauges.
5. **Content components** - `.content-section`, `.toc`, `.takeaways`,
   `.callout`, `.formula-box`, `.step-list`, `.faq`, `.data-table`.
6. **Mode tabs**, **content enhancements**, **page body with sidebar** -
   the three blocks added most recently, each under a banner comment.
7. **Utilities** - spacing and visibility helpers.

Conventions worth keeping:

- Mobile-first. Base rules are the small-screen case; `@media (min-width: ...)`
  adds desktop refinement.
- Colours come from tokens, never literals, so a theme change is one block.
- Numeric table columns use `class="num"` on **both** the `th` and the `td`.
  Right-aligning only the cells leaves the header adrift, which reads as a
  broken table.

## JavaScript organisation

`assets/js/main.js` is one IIFE-wrapped file providing shared behaviour, then a
short per-page script inside each HTML file providing that calculator's maths.

The shared layer handles currency, number formatting, copy-to-clipboard, the
enhanced select and date picker, slider/input syncing, canvas charts, mode tabs
and the homepage search. See [javascript-api.md](javascript-api.md).

The per-page script is intentionally small and self-contained: read inputs,
compute, write results, redraw the chart. It listens for `input` on its fields
plus `resize` and `currencychange` on `window`.

## What is generated and what is not

| Region | Source | Safe to hand-edit? |
| --- | --- | --- |
| Calculator markup and inline script | The HTML file | Yes, always |
| Head SEO tags | Content pack | No, rebuild overwrites |
| JSON-LD blocks | Content pack | No, rebuild overwrites |
| Article, FAQ, related grid | Content pack | No, rebuild overwrites |
| Sidebar | Derived from the page index, or a pack override | No, rebuild overwrites |
| `sitemap.xml` | Filesystem scan | No, regenerate instead |
| Header, footer, breadcrumb | The HTML file | Yes, but change all pages together |

One page is an exception: `financial/sip-calculator.html` was written by hand
before the content system existed and is not in any pack. Edit its article
directly in the HTML. Its sidebar is kept in step by
`tools/sync-sidebar.js`, which re-renders it with the same function the builder
uses. Run that after any sidebar change.
