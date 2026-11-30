# Decision log

Newest first. Record the decision, the date and the reason, so later work does
not reopen settled questions.

## Decided

| Date | Decision | Reason |
| --- | --- | --- |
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
| Server-based SEO tools (website status checker, redirect checker, live-URL meta tag analyzer) | Cloudflare Pages Function / Cloudflare Worker / skip | They must fetch other sites, which browsers block (CORS). A Pages Function on the free plan fits the budget; build after the domain is bought. Rate-limit it so it cannot be abused to hit third-party sites. Added 2026-11-30 |
| Local currency in calculators | Symbol and number format by browser locale, with a manual picker | Display only, no exchange-rate conversion. Proposed 2026-11-30 |
| Other languages | Separate translated URLs (`/de/...`) with hreflang, after the English launch | Not IP-switched content. Proposed 2026-11-30 |
