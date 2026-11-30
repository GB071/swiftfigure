# SwiftFigure documentation

SwiftFigure (formerly the working name CalcHub) is a site of 91 free online
calculators and tools, aimed at US, UK and European search traffic and funded
by display ads. Today it is a plain static site; it is moving to Next.js
(static export) hosted free on Cloudflare Pages.

## Project and business

Read these first. They hold the decisions that are not visible in the code.

| Document | What it covers |
| --- | --- |
| [project/overview.md](project/overview.md) | Brand, goals, target market, revenue model, traffic maths, current state |
| [project/domain.md](project/domain.md) | `swiftfigure.com` (**locked, not purchased**), purchase plan, pricing, free email |
| [project/tech-stack.md](project/tech-stack.md) | Next.js static export on Cloudflare Pages, constraints, URL scheme, migration plan |
| [project/roadmap.md](project/roadmap.md) | Phased task list, from foundations to growth |
| [project/decisions.md](project/decisions.md) | Decision log and open questions |

## Current static site (reference implementation)

These describe the site as it is now. They stay accurate until the Next.js
migration replaces each part; the content and accuracy rules carry over.

| Document | What it covers |
| --- | --- |
| [architecture.md](architecture.md) | Repository layout, page anatomy, how CSS and JS are organised |
| [content-system.md](content-system.md) | Content packs, the builder, block reference, the sidebar |
| [adding-a-calculator.md](adding-a-calculator.md) | End-to-end recipe for a new tool page |
| [javascript-api.md](javascript-api.md) | Everything `assets/js/main.js` exposes |
| [seo.md](seo.md) | Titles, descriptions, structured data, internal linking |
| [style-guide.md](style-guide.md) | Writing rules, typography, numeric accuracy |
| [deployment.md](deployment.md) | Go-live checklist, domain swap, verification |

## Quick reference

```bash
node tools/build-content.js          # regenerate article + SEO markup on all pages
node tools/build-content.js health   # regenerate one content pack
node tools/build-sitemap.js          # rebuild sitemap.xml from files on disk
node tools/sync-sidebar.js           # refresh sidebars on pages not in a pack
node tools/validate-pages.js         # structural + SEO checks (exit 1 on failure)
node tools/validate-tabs.js          # verify mode-tab wiring
node tools/clean-chars.js .          # replace AI-looking typography with ASCII
node tools/set-domain.js https://... # one-time placeholder domain swap
```

Requires Node (developed against v24). Nothing needs installing: the scripts
use only the standard library, and there is no `package.json` by design.

## Current state

- **91 tool pages** across 11 categories, plus 5 information pages
  (`index`, `about`, `contact`, `privacy`, `terms`).
- Every tool page carries long-form content (1,000-2,390 words), 8-10 FAQs and
  four kinds of structured data.
- All pages validate clean and all 3,961 internal links resolve.
- The domain `swiftfigure.com` is chosen but **not purchased**, so every
  absolute URL still uses the placeholder `https://calchub.example.com`. Do
  not swap it until the purchase is confirmed; see
  [project/domain.md](project/domain.md).

### Categories

| Directory | Pages | Subject |
| --- | --- | --- |
| `financial/` | 15 | Loans, investments, tax |
| `developer/` | 13 | JSON, CSV, XML, colour, minifiers |
| `text/` | 13 | Counting, case, extraction, conversion |
| `math/` | 11 | Percentages, dates, units, geometry |
| `security/` | 8 | Passwords, hashing, encoding, tokens |
| `health/` | 7 | BMI, BMR, calories, body composition |
| `seo/` | 6 | Meta tags, SERP preview, UTM, keywords |
| `business/` | 5 | Margin, ROI, salary, freelance rate, tip |
| `generators/` | 5 | QR, names, quotes, decisions |
| `time/` | 5 | Time zones, timestamps, countdowns |
| `productivity/` | 3 | Pomodoro, to-do, pros and cons |

## The one rule that matters most

**Every number published in an article must match what the calculator on that
page actually computes.** Worked examples and tables are checked against the
page's own formula before publishing. Several errors were caught this way
during the initial build, and a wrong number on a calculator site costs more
trust than a missing one. See [style-guide.md](style-guide.md#numeric-accuracy).
