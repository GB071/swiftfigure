# Decision log

Newest first. Record the decision, the date and the reason, so later work does
not reopen settled questions.

## Decided

| Date | Decision | Reason |
| --- | --- | --- |
| 2026-12-03 | New homepage and site-wide footer: compact hero (headline left, search right), 12 category tiles, a "Why SwiftFigure" trust strip, tabbed Popular tools, an "Updated for 2026" band for the yearly tax tools, and a short About text. Footer: logo + company links, categories as chips, slim bottom bar. Header menu items now open category pages (the homepage no longer has per-category sections). Decorations on every page come from the logo (speed lines, rising bars), shown only in the side gutters at 1680px+ | Owner: the old homepage listed every tool and was too busy, and would not scale. Original designs, not copied from other sites. Content in src/site/home-page.ts; refresh the 2026 band each tax year |
| 2026-12-02 | "No new calculators" is a pause until launch, not permanent. After launch, add tools steadily (a few well-built ones a week) chosen from Search Console and keyword data, finance first, skipping anything Google answers in its own results. Same bar as now: verified formula, script-backed article, verification tests. No mass-produced near-duplicate pages | Traffic in this niche scales with useful pages: Omni Calculator has roughly 4,000 tools. At the revenue target SwiftFigure needs fewer visits per tool than Omni's average, so page count is the main growth lever |
| 2026-12-01 | Calorie calculator floor 1,200 kcal (women) / 1,500 kcal (men), with an on-page note to see a doctor or dietitian for lower targets | Owner decision; the old 1,000 kcal floor was below common guidance and unstated |
| 2026-12-01 | Age calculator uses the clamp rule: a missing monthly anniversary falls on the month's last day (born 31 Jan: 1 month on 28 Feb), and 29 Feb birthdays fall on 28 Feb in common years | Owner decision; the common convention |
| 2026-12-01 | Independent correctness audit of every tool (tests/verify/, about 600 tests against hand calculations, official examples, NIST/RFC test vectors and original formula papers). Fixed: pregnancy cycle-length adjustment, time zone DST errors, random-number and regex hangs, Markdown XSS (sandboxed preview), color round-trip, CSS/JS minifiers changing code, CSV leading zeros, weight factors, age negatives, credit card phantom payment, Wi-Fi QR escaping, UTM fragment, title case styles, misattributed quotes replaced with sourced ones, and wrong or unsourced article claims. Tax tools had no bugs | Owner: no tool may show a false result. Where the old site shared a bug, parity tests document the deliberate change |
| 2026-12-01 | `swiftfigure.com` set in code (SITE.url, emails, canonicals, sitemap, schema) before purchase | Owner instruction, so content and SEO work can use the real domain. DNS, email routing and the Cloudflare custom domain still wait for the purchase |
| 2026-12-01 | SEO crawl fixes: security headers via `public/_headers` (nosniff, referrer policy, no framing, permissions); titles and descriptions kept within Google's pixel widths (580px / 990px, checked by `npm run seo`); no canonical on noindex pages; ItemList items and Offer availability added. Skipped on purpose: HowTo images and WebSite SearchAction (Google retired those rich results), meta keywords, llms.txt | Owner asked for required fixes only |
| 2026-12-01 | Production build uses webpack (`next build --webpack`); dev stays on Turbopack | Turbopack's production build hangs on the WebAssembly encoder packages (@jsquash); webpack builds them and the static export works |
| 2026-12-01 | Image compressor: mozjpeg / libwebp / image-q + oxipng in the browser, Auto quality by SSIM search (q50-90, threshold 0.9875 = TinyPNG's measured score on the owner's sample), never returns a bigger file. Owner's sample: 89,927 to 51,104 bytes (-43%) vs TinyPNG 56,578 (-37%) | Owner: results must match TinyPNG/iLovePDF or the tools go. Photos not yet compared against TinyPNG |
| 2026-12-01 | No new calculators for now; Google-widget tools (unit converters, timer, coin flip, color picker...) moved last in their sections | Owner decision; effort goes to launch |
| 2026-12-01 | Header menu: Finance, Calculators (health and math), Text, Dev, Image, Security, then a More dropdown (SEO, Time, Generators, Productivity, All categories). Every item jumps to its homepage section, as before | Owner: every category reachable from the header |
| 2026-11-30 | Number format follows the browser locale: grouping, decimal mark and symbol position (`1,234` in en-US, `1.234 €` in de-DE) via `Intl.NumberFormat`; the symbol stays the one from the currency picker. Display only, no exchange-rate conversion. Pages pre-render in en-US and switch after hydration. Article text stays in fixed US format. Negative money now shows as `-$50` (was `$-50`) | Owner decision; formatters are `useFormat()` / `<Money>` in `src/lib/currency.tsx` |
| 2026-11-30 | New "Image & PDF" category (`/image`): compress, resize, convert, PDF to JPG, all processed in the browser | High-volume searches that need no server |
| 2026-11-30 | Other languages and the server-based SEO tools moved to Pending: not before launch | Owner decision; English launch first, and the SEO tools need the domain and a Pages Function |
| 2026-11-30 | Privacy and consent: no cookie banner while the site sets no cookies and shows no ads (feature storage is strictly necessary). Privacy Policy rewritten, Cookie Policy and Privacy settings pages added, linked in the footer Company column. At ad launch: AdSense "Privacy & messaging" consent tool (free, Google-certified) for UK/EU/Swiss visitors plus its US state message; analytics preferably Cloudflare Web Analytics (cookieless) | A banner with nothing to consent to adds friction; Google requires a certified CMP for EEA/UK ads, and its own is free. Details in [privacy-compliance.md](privacy-compliance.md) |
| 2026-11-30 | App-style UI below 1024px (phones, iPad portrait): top app bar with back/save/share and large-title behavior, bottom tab bar (Home, Categories, Search, Saved), full-screen search sheet, tools as list rows, floating live result bar on calculators, saved and recent tools in localStorage, category pages (/financial etc.) and /categories; iPad shows inputs and result side by side. Desktop and iPad landscape keep the website layout | Owner: mobile should feel like an app. Category pages also add crawlable hub pages |
| 2026-11-30 | Tool page refresh: larger result figure and chart, legend colors matching the chart, 16px body at 1.65 line height and 760px text column, H1 30-36 / H2 24-28 / H3 19-21, TOC (active-section highlighting tried and removed 2026-11-30: the TOC sits above the article, so the highlight was only ever seen stale), sidebar icons and current-page highlight, zebra tables in rounded frames, formula and step cards, roomier FAQ with smooth open, in-article ad slot on long pages | ChatGPT detail-page review, owner-approved; ChatGPT's color #735BEB not used (logo palette kept) |
| 2026-11-30 | Design refresh: logo palette (violet #5738F5, gradient #8A54FA to #3B2AEC, cool zinc greys), Geist font, Lucide icons instead of emoji, stacked tool cards with "Open tool", hero badge and category chips, tighter hero spacing | Owner approved ChatGPT's suggestions except the tool count; colors taken from the logo rather than ChatGPT's #735BEB so site and logo match. Emoji render differently per device |
| 2026-11-30 | Logo and favicons from brand/original/ via tools/brand/build-icons.mjs; the supplied "SVG" is an embedded PNG, kept but not used | No vector source exists yet |
| 2026-11-30 | Ad slots built in (home top, home mid, below calculator, sidebar) behind `SITE.adsEnabled` (off) | Reserved heights avoid layout shift when AdSense starts; never beside inputs or primary actions |
| 2026-11-30 | Never state how many tools the site has (no "86", no "200+") in titles, copy or docs | The number keeps changing as tools are added or removed |
| 2026-11-30 | No Indian references anywhere on the site: no rupee currency, no Indian time zone in lists, en-GB date format | Owner instruction; the site targets US/UK/EU only |
| 2026-11-30 | US/UK renames: SIP -> Investment Calculator, EMI -> Loan Calculator, Home Loan -> Mortgage Calculator, FD -> CD Calculator, RD -> Savings Calculator (URLs `/financial/investment-calculator`, `loan-calculator`, `mortgage-calculator`, `cd-calculator`, `savings-calculator`) | Match US/UK search terms; URLs fixed before launch |
| 2026-11-30 | Default currency guessed from the browser language region (US dollar, UK pound, eurozone euro); visitor can override | Location-based currency without a server; an IP lookup would need a Worker |
| 2026-11-30 | Spelling is one version (US) for everyone, also after Next.js | A static export serves one file per URL; per-location spelling needs duplicate en-US/en-GB pages |
| 2026-11-30 | Next.js 16 with Cache Components off; "coming soon" homepage cards dropped | A pure static export needs neither; placeholder cards are thin content |
| 2026-11-30 | India-only pages (GST, PPF, NPS, HRA, Income Tax India) deleted | Off-target for US/UK/EU ad revenue. Removed from packs, related maps, homepage, Popular list and sitemap; nothing was ranking yet |
| 2026-11-30 | Spelling: US English, one version for all visitors | Largest, highest-RPM market. Switching spelling by visitor location would need duplicate en-US/en-GB pages and is not worth it for spelling alone |
| 2026-11-30 | GitHub repo stays private | Already private; keeps content packs and generators from being copied |
| 2026-11-30 | Hosting: Cloudflare Pages (free), building from GitHub `main` | Free and allows commercial/ad-funded sites; Vercel Hobby is non-commercial and Pro exceeds the budget. Laravel/PHP hosting rejected (needs a server the site does not use) |
| 2026-11-30 | Framework: Next.js with static export; Supabase or D1 only if a feature needs a database | Owner's choice for long-term maintainability. Static export keeps hosting free and portable. See [tech-stack.md](tech-stack.md) |
| 2026-11-30 | Clean URLs without `.html`, category-first, no trailing slash | Site not live, so no rankings to protect; Cloudflare Pages redirects `.html` URLs |
| 2026-11-30 | Domain can stay registered at Hostinger with nameservers on Cloudflare | Hosting and registrar are independent |
| 2026-11-30 | Domain `swiftfigure.com`, **locked until purchased** | Available, standard .com price, easy to spell, fits calculators and tools. See [domain.md](domain.md) |
| 2026-11-30 | Buy cheap first year (Hostinger), DNS on Cloudflare, transfer to Cloudflare Registrar before renewal | Lowest total cost; Cloudflare renews at cost |
| 2026-11-30 | Free email via Cloudflare Email Routing + Gmail "Send mail as" | No paid mailbox needed |
| 2026-11-30 | Brand renamed from CalcHub (temporary) to SwiftFigure | CalcHub domain unavailable; name was a placeholder |
| 2026-11-30 | Repository `GB071/swiftfigure`, local folder `D:\xampp\htdocs\swiftfigure` | Version control before any further changes |
| 2026-11-30 | Target market US, UK and Europe only | Higher ad RPM; owner's monetisation strategy |
| 2026-11-30 | Revenue: display ads only; AdSense first | Owner's strategy; budget Rs 0-5,000, full-time |

## Open

| Question | Options | Notes |
| --- | --- | --- |
| Analytics | Cloudflare Web Analytics (cookieless, recommended) / GA4 (needs consent) | Decide before launch |

## Pending

Deferred on purpose (2026-11-30); revisit after launch.

| Question | Options | Notes |
| --- | --- | --- |
| Server-based SEO tools (website status checker, redirect checker, live-URL meta tag analyzer) | Cloudflare Pages Function / Cloudflare Worker / skip | They must fetch other sites, which browsers block (CORS). A Pages Function on the free plan fits the budget; build after the domain is bought. Rate-limit it so it cannot be abused to hit third-party sites. Added 2026-11-30 |
| Other languages | Separate translated URLs (`/de/...`) with hreflang, after the English launch | Not IP-switched content. Proposed 2026-11-30 |
