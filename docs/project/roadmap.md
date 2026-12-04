# Roadmap

Status as of 2026-12-01. Tick items off here as they are done.

## Phase 0 - Foundations

- [x] Choose brand and domain (`swiftfigure.com`)
- [x] Create git repository and copy the site in (`GB071/swiftfigure`)
- [x] Project documentation and `CLAUDE.md`
- [x] First commit of the imported static site, push to GitHub
- [x] Choose framework and host (Next.js static export on Cloudflare Pages)
- [ ] Decide the open questions in [decisions.md](decisions.md#open) (local currency/number format decided 2026-11-30; languages and server SEO tools moved to Pending)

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
- [x] Connect Cloudflare to GitHub: Workers Builds deploys every push to `main` (2026-12-04; Workers static assets instead of Pages)
- [x] Fix the old-page bugs in [migration-notes.md](../migration-notes.md), then remove the old static HTML, `assets/` and build scripts (2026-11-30; old pages kept as parity fixtures in `tests/legacy-site/`)

## Phase 2 - Retarget to US / UK / Europe

- [x] India-only pages (GST, PPF, NPS, HRA, Income Tax India) deleted 2026-11-30
- [x] Rename and reframe SIP, Mutual Fund, FD, RD, EMI for US/UK search terms (2026-11-30)
- [x] Rewrite all 10 finance articles for US/UK/EU with script-generated figures (2026-11-30)
- [x] Convert spelling to US English in all articles (2026-11-30; anchor ids `colour-blindness` and `flavours` kept so links do not break, British variants kept in some keyword lists)
- [x] New high-value pages (2026-12-01). New calculators paused until launch (owner, 2026-12-02)
  - [x] Mortgage calculator extras: property tax, insurance, PMI, overpayments (2026-11-30)
  - [x] US paycheck / take-home pay (2026 tax year)
  - [x] UK take-home pay / income tax (2026/27)
  - [x] VAT calculator (UK rates + custom; no EU list until every rate can be verified)
  - [x] 401(k), credit card payoff, inflation, savings goal, UK stamp duty (SDLT, LBTT, LTT)
  - [x] Browser-only image tools (compress, resize, convert) and PDF to JPG (2026-12-01; beats TinyPNG on the owner's sample)
- [x] Browser-only tools added 2026-11-30: discount, time duration, remove duplicate lines, text sorter, find and replace, text compare, HTML formatter, robots.txt generator, XML sitemap generator, schema markup generator, Open Graph preview
- [ ] **Pending (deferred 2026-11-30), need a small server** (browsers cannot read other websites because of CORS): website status checker, redirect checker, meta tag analyzer for a live URL. Plan: a route on the site's existing Cloudflare Worker (`worker/`, free tier); the site stays a static export. See [decisions.md](decisions.md#open)
- [x] Every new page passes the numeric-accuracy rule (figure scripts in tools/figures/, official rates cited in src/formulas/)

- [x] Number format by browser locale (2026-11-30)
- [ ] **Pending (deferred 2026-11-30):** other languages, separate translated URLs (`/de/...`) with hreflang, after the English launch

## Phase 3 - Launch

- [x] Buy `swiftfigure.com` (see [domain.md](domain.md)) - bought 2026-12-04 at Hostinger, registered to the company
- [x] Rebrand CalcHub to SwiftFigure in the Next.js site (old static site removed 2026-11-30)
- [x] Swap the placeholder domain; regenerate sitemap (done in code 2026-12-01 at the owner's request; domain still to be bought)
- [x] Hostinger nameservers to Cloudflare; `swiftfigure.com` and `www` attached to the Worker (2026-12-04)
- [x] Cloudflare email routing (`hello@`), Always Use HTTPS + TLS 1.2 minimum, `www` 301 to the bare domain (2026-12-04)
- [ ] Reserve the "swiftfigure" handle on X, Facebook, Instagram, LinkedIn, Pinterest and YouTube (logo + site link only, no posting); optional later: add them to the Organization schema `sameAs`. No social icons in the site (decided 2026-12-03)
- [x] Real contact/privacy address (`hello@swiftfigure.com`); contact form sends directly via the Worker (2026-12-04). Review about, privacy, terms still open
- [ ] Phone spot-check; link check; validators clean (validators clean and new pages checked on phone/desktop 2026-12-01; repeat after the domain swap)
- [x] Lighthouse mobile on 8 key pages (2026-12-03, local build, no compression): Performance 93-98 uncompressed, **98-100 with Brotli** as Cloudflare serves it (first paint 1.1-1.2 s), Accessibility 100, Best Practices 100, SEO 100. The remaining 1-2 points on some pages are JavaScript start-up time (100-150 ms) and vary between runs. Cross-browser sweep (WebKit, Firefox, Chromium; phone and desktop) clean
- [ ] After going live: PageSpeed Insights on the real URL, Google Rich Results Test on a tool page, real iPhone and Android spot-check
- [x] Google Search Console + Bing Webmaster Tools (added separately); sitemap submitted, Google read 128 pages (2026-12-04). `/llms.txt` added for AI assistants
- [x] Analytics: **Cloudflare Web Analytics** (2026-12-04), automatic setup (Cloudflare injects the beacon at the edge). Policies updated via `SITE.webAnalytics`

## Phase 4 - Monetisation

- [x] Privacy Policy rewritten for the current site; Cookie Policy and Privacy settings pages added (2026-11-30)
- [ ] Update privacy and cookie policies for ads and analytics (draft points in [privacy-compliance.md](privacy-compliance.md))
- [ ] Google-certified consent banner for UK/EEA/Switzerland (AdSense "Privacy & messaging", free) plus its US state message; check the "Change choices" button on Privacy settings
- [ ] Operator name and address in the privacy policy; ask an adviser whether a UK/EU representative is needed
- [x] Design ad slots into the layout without pushing calculators below the fold (built 2026-11-30 behind `SITE.adsEnabled`, off until approval)
- [ ] `ads.txt`
- [ ] Apply to AdSense
- [ ] Later: Journey by Mediavine once traffic qualifies (verify current thresholds)

## Launch growth plan (agreed 2026-12-03)

A new domain does not rank for broad terms ("mortgage calculator") held by
long-established sites. Win specific searches with better tools, and earn
links. Do not spread effort evenly over every tool.

**Priority tools (10):** UK take-home pay, stamp duty, paycheck, mortgage,
compress image, PDF to JPG, JSON formatter, word counter, percentage, profit
margin. Revisit the list with Search Console data after 60-90 days.

1. [x] Launch (2026-12-04): buy the domain, deploy, submit the sitemap to Google Search Console **and** Bing Webmaster Tools (Bing indexes new sites faster)
2. [ ] Before writing for each priority tool, look at the pages ranking for its main and specific searches: what they lack, what people ask (Google's "People also ask"), and their search demand (Keyword Planner or Search Console, not guesses)
3. [ ] Make each priority tool clearly better than those pages: missing features, clearer results, worked examples. Done so far:
   - [x] JSON formatter and validator: line, column and a caret under the first error, the same in every browser (2026-12-03)
   - [x] URL encoder: bulk mode, one value per line (2026-12-03)
4. [ ] Specific-search pages only where each page is genuinely useful (its own figures from the formula scripts, a real question answered). No mass-produced near-duplicates
5. [ ] Links to the priority pages:
   - [ ] Embeddable calculator code that includes a link back (finance bloggers, estate agents)
   - [ ] Genuine answers on Reddit, Quora and forums (r/UKPersonalFinance, r/personalfinance), linking only when the tool answers the question
   - [ ] Free-tool directories and Product Hunt (image and PDF tools)
   - [ ] Expert-quote requests from journalists (Qwoted, Featured.com)
6. [ ] Other channels: Pinterest for money topics; short videos that link to a calculator
7. [ ] After 60-90 days: pages with impressions at positions 8-20 get improved first; put more effort into what is working

Expect a slow start for 3-6 months and real growth around 6-12 months. Links
and specific-search pages decide the outcome more than the number of tools.

## Phase 5 - Growth (from the strategy plan)

| Period | Focus |
| --- | --- |
| Month 1-2 | Launch, indexing, 20-30 supporting guides for top tools; restart tool building from Search Console and keyword data (a few well-built tools a week) |
| Month 3 | Improve SEO and indexing on what gets impressions |
| Month 4 | Backlinks, rankings, traffic analysis |
| Month 5 | Expand topics that work, optimise ad placement |
| Month 6 | Evaluate RPM by country; scale what works |

These are work milestones, not traffic or revenue promises. Reaching
Rs 2-3 lakh a month may take considerably longer than six months.
