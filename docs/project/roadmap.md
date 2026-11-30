# Roadmap

Status as of 2026-11-30. Tick items off here as they are done.

## Phase 0 - Foundations

- [x] Choose brand and domain (`swiftfigure.com`)
- [x] Create git repository and copy the site in (`GB071/swiftfigure`)
- [x] Project documentation and `CLAUDE.md`
- [x] First commit of the imported static site, push to GitHub
- [x] Choose framework and host (Next.js static export on Cloudflare Pages)
- [ ] Decide the open questions in [decisions.md](decisions.md#open)

## Phase 1 - Next.js migration

Detail in [tech-stack.md](tech-stack.md#migration-plan).

- [x] Scaffold Next.js (TypeScript, App Router, static export) alongside the static site
- [x] Shared layout: header, footer, sidebar, search, currency picker (no theme toggle exists)
- [x] Port the stylesheet and design tokens
- [x] Content-pack loader: article, FAQ, related grid, SEO metadata, JSON-LD
- [x] Extract each calculator's formula into a shared, testable function
- [x] Port all 86 tools; scripted parity check against the static version (2026-11-30)
- [x] Clean URLs (no `.html`) in canonicals, sitemap and internal links
- [x] Port validators to run on the build output (`out/`)
- [x] `sitemap.ts`, `robots.ts`, `not-found.tsx` (404)
- [ ] Connect Cloudflare Pages to GitHub; preview deployments on every push
- [x] Fix the old-page bugs in [migration-notes.md](../migration-notes.md), then remove the old static HTML, `assets/` and build scripts (2026-11-30; old pages kept as parity fixtures in `tests/legacy-site/`)

## Phase 2 - Retarget to US / UK / Europe

- [x] India-only pages (GST, PPF, NPS, HRA, Income Tax India) deleted 2026-11-30
- [x] Rename and reframe SIP, Mutual Fund, FD, RD, EMI for US/UK search terms (2026-11-30)
- [x] Rewrite all 10 finance articles for US/UK/EU with script-generated figures (2026-11-30)
- [ ] Convert spelling to US English in the non-finance articles (decided 2026-11-30; finance articles done)
- [ ] New high-value pages, highest priority first:
  - [ ] Mortgage calculator extras: property tax, insurance, PMI, overpayments (basic mortgage page exists)
  - [ ] US paycheck / take-home pay
  - [ ] UK take-home pay / income tax
  - [ ] VAT calculator (UK/EU; can reuse GST logic)
  - [ ] 401(k), credit card payoff, inflation, savings goal, UK stamp duty
  - [ ] Browser-only image tools (compress, resize, convert) and PDF tools (PDF to JPG etc.)
- [ ] Browser-only tools added 2026-11-30: discount, time duration, remove duplicate lines, text sorter, find and replace, text compare, HTML formatter, robots.txt generator, XML sitemap generator, schema markup generator, Open Graph preview
- [ ] **Pending, need a small server** (browsers cannot read other websites because of CORS): website status checker, redirect checker, meta tag analyzer for a live URL. Plan: one Cloudflare Pages Function (free tier) after the domain is bought; the site stays a static export. See [decisions.md](decisions.md#open)
- [ ] Every new page passes the numeric-accuracy rule

## Phase 3 - Launch

- [ ] Buy `swiftfigure.com` (see [domain.md](domain.md)) - **unlocks the domain**
- [x] Rebrand CalcHub to SwiftFigure in the Next.js site (old static site removed 2026-11-30)
- [ ] Swap the placeholder domain; regenerate sitemap
- [ ] Hostinger nameservers to Cloudflare; add `swiftfigure.com` as the Cloudflare Pages custom domain
- [ ] Cloudflare email routing, HTTPS, single canonical host
- [ ] Real contact/privacy addresses; review about, privacy, terms
- [ ] Phone spot-check; link check; validators clean
- [ ] Google Search Console + Bing Webmaster Tools; submit sitemap
- [ ] Analytics: Cloudflare Web Analytics (cookieless, no consent needed) recommended over GA4, which would need consent; decide

## Phase 4 - Monetisation

- [x] Privacy Policy rewritten for the current site; Cookie Policy and Privacy settings pages added (2026-11-30)
- [ ] Update privacy and cookie policies for ads and analytics (draft points in [privacy-compliance.md](privacy-compliance.md))
- [ ] Google-certified consent banner for UK/EEA/Switzerland (AdSense "Privacy & messaging", free) plus its US state message; check the "Change choices" button on Privacy settings
- [ ] Operator name and address in the privacy policy; ask an adviser whether a UK/EU representative is needed
- [ ] Design ad slots into the layout without pushing calculators below the fold
- [ ] `ads.txt`
- [ ] Apply to AdSense
- [ ] Later: Journey by Mediavine once traffic qualifies (verify current thresholds)

## Phase 5 - Growth (from the strategy plan)

| Period | Focus |
| --- | --- |
| Month 1-2 | Launch, indexing, 20-30 supporting guides for top tools |
| Month 3 | Improve SEO and indexing on what gets impressions |
| Month 4 | Backlinks, rankings, traffic analysis |
| Month 5 | Expand topics that work, optimise ad placement |
| Month 6 | Evaluate RPM by country; scale what works |

These are work milestones, not traffic or revenue promises. Reaching
Rs 2-3 lakh a month may take considerably longer than six months.
