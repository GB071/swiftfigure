# SEO conventions

The goal is for each calculator to rank for its own search term rather than the
site ranking for one generic "calculators" query. That means every page has to
stand alone: its own depth of content, its own structured data, its own
internal links.

## Head tags

Generated from each tool's metadata and `src/content/` entry. Every tool page carries:

| Tag | Rule |
| --- | --- |
| `<title>` | Max 65 characters including the ` \| CalcHub` suffix |
| `meta description` | 110-165 characters |
| `meta keywords` | Present but ignored by search engines; harmless |
| `link canonical` | Absolute URL, self-referencing |
| `meta robots` | `index, follow, max-snippet:-1, max-image-preview:large` |
| `og:type/url/title/description` | For link previews |
| `twitter:card/title/description` | `summary_large_image` |

`tools/validate-out.mjs` enforces the title and description budgets and fails the
build if a page is outside them.

### Titles

Pattern: `Primary keyword - qualifier | CalcHub`

```
EMI Calculator - Loan EMI, Interest & Schedule | CalcHub
BMI Calculator - Body Mass Index, Metric & Imperial | CalcHub
```

Lead with the term people search for, because a truncated title loses its end.
Google truncates by pixel width (around 580px), not character count, so 65
characters is a proxy rather than a hard rule; wide capitals fit fewer.

Google rewrites titles it judges unhelpful. Clear, specific, unstuffed titles
are the most reliable way to have your own version shown.

### Descriptions

Not a ranking factor. It is the only sales copy on a page of ten competing
results, so write it as an advertisement, not a summary. Lead with what the
tool does, include a differentiator that is actually true (free, no signup,
both metric and imperial), and front-load the important part in case it is cut.

## Structured data

Four JSON-LD blocks per tool page, all generated:

| Type | Purpose |
| --- | --- |
| `WebApplication` | Declares the page is a free tool, with `featureList` |
| `BreadcrumbList` | Home / Category / Page, can replace the URL in results |
| `HowTo` | Built from the pack's `howto` steps |
| `FAQPage` | Built from the pack's `faq` entries |

Rules that matter:

- **Schema must describe what is visibly on the page.** The FAQ schema and the
  rendered `<details>` elements are generated from the same array, so they
  cannot drift. `tools/validate-out.mjs` checks the counts match anyway, because a
  mismatch is a structured-data violation.
- **Schema text is plain text.** The builder strips tags and converts `<sup>`
  to `^` so formulas stay meaningful.
- **Eligibility is not entitlement.** Valid `FAQPage` markup makes a page
  eligible for an FAQ rich result; Google decides per query, and it has shown
  far fewer of them since 2023. Add the markup because it is accurate, not
  because it guarantees a visual upgrade.

Validate changes with Google's Rich Results Test and Schema.org validator.

## Content depth

Current pages run 1,000-2,390 words, averaging about 1,330. The shape that works:

1. **Lead paragraph** answering "what is this".
2. **Key takeaways** box, so a scanner gets the answer in ten seconds.
3. **How to use** as numbered steps.
4. **The formula**, with every term defined.
5. **A worked example** with real numbers from the calculator.
6. **Tables** showing sensitivity, comparison, or reference values.
7. **Caveats** the calculator does not model.
8. **8-10 FAQs** written as real questions people ask.
9. **8 related calculators**.

Depth is not word count for its own sake. Each section should answer a question
a reader actually has; padding is worse than brevity because it buries the
answer.

## Internal linking

Three mechanisms, all generated:

- **Related grid**, 8 cards at the foot of the article.
- **Sidebar**, a category rail listing sibling tools plus a cross-category
  "Popular Calculators" rail, on every page.
- **Contextual links** in prose, written by hand in the pack where a link
  genuinely helps the reader.

Every page should be reachable from the homepage and from several sibling
pages. A page nothing links to will struggle regardless of its content. After
adding or removing a page, run the link check in
[porting-calculators.md](porting-calculators.md).

## Sitemap and robots

`sitemap.xml` is generated from the tool registry, so it cannot list a page
that does not exist or miss one that does.

It is `src/app/sitemap.ts`, built from the tool registry.

Priorities come from the directory, with high-value pages promoted
individually in `PAGE_PRIORITY`. `changefreq` is `weekly` above 0.85 and
`monthly` otherwise. `lastmod` is the file's modification time.

`robots.txt` allows everything and points at the sitemap. It needs the real
domain before launch.

## Before launch

The canonical URLs currently point at a placeholder domain, which means no page
can rank. See [deployment.md](deployment.md) for the swap and the full
pre-launch checklist.

## What is deliberately not done

- **No keyword density targeting.** Search engines have used semantic
  understanding for over a decade; density has not been a ranking factor since.
  The keyword density tool on the site says so on its own page.
- **No meta keywords optimisation.** The tag is generated for completeness and
  ignored by every major engine.
- **No thin doorway pages** for keyword variations. One good page per tool
  beats five near-duplicates competing with each other.
