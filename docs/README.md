# SwiftFigure documentation

SwiftFigure (formerly the working name CalcHub) is a site of free online
calculators and tools, aimed at US, UK and European search traffic and funded
by display ads. It is a Next.js static export, to be hosted free on
Cloudflare Pages.

## Project and business

Read these first. They hold the decisions that are not visible in the code.

| Document | What it covers |
| --- | --- |
| [project/overview.md](project/overview.md) | Brand, goals, target market, revenue model, traffic maths, current state |
| [project/domain.md](project/domain.md) | `swiftfigure.com` (**purchased 2026-12-04**), purchase plan, pricing, free email |
| [project/tech-stack.md](project/tech-stack.md) | Next.js static export on Cloudflare Pages, constraints, URL scheme, migration plan |
| [project/roadmap.md](project/roadmap.md) | Phased task list, from foundations to growth |
| [project/decisions.md](project/decisions.md) | Decision log and open questions |
| [project/privacy-compliance.md](project/privacy-compliance.md) | Cookies, consent and privacy: current state and steps before ads |
| [project/search-status.md](project/search-status.md) | Google and Bing indexing requests, Search Console findings, what to do next |
| [project/source-audit.md](project/source-audit.md) | Source audit of every tool: what each pass checked, what was fixed, what waits for the owner |
| [project/rate-calendar.md](project/rate-calendar.md) | When each tax rate and price cap changes, review dates, refresh steps |
| [project/tool-audit.md](project/tool-audit.md) | Method audit of every tool (2026-12-10): weak methods to fix, ranked |
| [project/in-progress.md](project/in-progress.md) | Current unfinished batch of work and its queue (temporary) |
| [project/directory-listings.md](project/directory-listings.md) | Paste-ready AlternativeTo and SaaSHub listings; where to submit later |

## Building the site

| Document | What it covers |
| --- | --- |
| [porting-calculators.md](porting-calculators.md) | Adding or porting a calculator: formula, component, content, parity test |
| [migration-notes.md](migration-notes.md) | Old-site bugs found and fixed during the port |
| [seo.md](seo.md) | Titles, descriptions, structured data, internal linking |
| [style-guide.md](style-guide.md) | Writing rules, typography, numeric accuracy |
| [deployment.md](deployment.md) | Go-live checklist, domain swap, verification |
| [legacy/](legacy/) | How the old static site worked (historical) |

## Quick reference

```bash
npm run dev          # local dev server
npm run check        # typecheck + tests + static build + validator
npm test             # tests, including parity against the old pages
npm run build        # static export to out/
npm run validate     # SEO/structure/link checks on out/
node tools/figures/<slug>.mts      # print the figures used in an article
node tools/brand/build-icons.mjs   # favicons, logo, share image
node tools/dev/serve-out.mjs 4000  # serve out/ with clean URLs
```

## Where things live

| Path | Contents |
| --- | --- |
| `src/app/` | Routes: one folder per category, one page per tool |
| `src/calculators/` | Calculator components (client side) |
| `src/formulas/` | Pure formula functions, shared with `tools/figures/` |
| `src/content/` | Article, FAQ and how-to content per tool |
| `src/site/` | Tool registry, categories, homepage order, site config |
| `tests/` | Vitest tests; `tests/legacy-site/` holds the old static pages as parity fixtures only |
| `brand/` | Logo and favicon sources (see brand/README.md) |

The domain `swiftfigure.com` was purchased on 2026-12-04; absolute URLs use
it (`SITE.url` in `src/site/config.ts`). Setup status is in
[project/domain.md](project/domain.md).

## The one rule that matters most

**Every number published in an article must match what the calculator on that
page actually computes.** Worked examples and tables are checked against the
page's own formula before publishing. Several errors were caught this way
during the initial build, and a wrong number on a calculator site costs more
trust than a missing one. Article figures come from `tools/figures/` scripts that call the same
function as the calculator. See [style-guide.md](style-guide.md#numeric-accuracy).
