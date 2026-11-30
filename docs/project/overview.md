# Project overview

SwiftFigure is a free online calculators and tools website, built to earn
display-advertising revenue from search traffic in high-RPM countries.

| | |
| --- | --- |
| Brand | **SwiftFigure** ("swift" = quick; "figure" = a number, and to work something out) |
| Domain | `swiftfigure.com` - chosen, **not yet purchased**. See [domain.md](domain.md) |
| Former name | CalcHub (temporary working name; still in the code until the rebrand) |
| Repository | `D:\xampp\htdocs\swiftfigure`, remote `https://github.com/GB071/swiftfigure.git`, branch `main` |
| Origin | Copied on 2026-11-30 from `D:\xampp\htdocs\calculators` (pre-git copy, kept as a backup) |

## Business goal

Source: the owner's "Website Monetization Strategy" plan (November 2026).

| Item | Target |
| --- | --- |
| Monthly ad revenue | Rs 2-3 lakh (Rs 24-36 lakh a year) |
| Audience | **US, UK and Europe only.** India is no longer a target market (decided 2026-11-30) |
| Revenue model | Display ads only, for now (no affiliate, no paid products) |
| Budget | Rs 0-5,000 initial investment |
| Time | Full-time |

### Traffic needed

Revenue = pageviews / 1,000 x page RPM. The RPM figures are planning
scenarios from the strategy document, not measured or guaranteed rates.

| Page RPM | Monthly pageviews for Rs 2-3 lakh |
| --- | --- |
| Rs 500 | 4-6 lakh |
| Rs 1,000 | 2-3 lakh |
| Rs 1,500 | 1.33-2 lakh |

Country alone does not set RPM: niche, advertiser demand, seasonality,
engagement and the ad network all matter. Finance pages (mortgage, loans,
salary, tax) attract the most valuable advertisers.

### Ad network path

| Stage | Network | Notes |
| --- | --- | --- |
| 1 | Google AdSense | Start here. Needs an owned domain (not a free subdomain), a privacy policy that discloses ad cookies, and a Google-certified consent banner for UK/EEA visitors |
| 2 | Journey by Mediavine | The strategy document quotes 5,000 qualifying monthly sessions from US/UK/DE/FR/NL etc. and a domain at least four months old. **Verify on Mediavine's site before relying on it** |
| 3 | Mediavine / Raptive | Long-term premium targets; higher traffic thresholds |

Rules: never buy traffic, never encourage ad clicks. Organic search only.

### Measurement

Track from launch: Google Search Console, Google Analytics 4, pageviews by
country, RPM and revenue, organic clicks and keyword rankings.

## Where the site stands

- Next.js static export: every tool from the old static site ported (with
  parity tests) plus new browser-only tools, and info pages. All pages
  validate clean; all internal links resolve. The old static site was
  removed 2026-11-30 (see [../legacy/architecture.md](../legacy/architecture.md)).
- Long-form article on every tool page (1,000-2,390 words), 8-10 FAQs, four
  JSON-LD schema types.
- Originally written India-first. Content that must change for the new market:

| Pages | Issue |
| --- | --- |
| SIP, Mutual Fund, FD, RD, EMI | Indian search terms. US/UK equivalents: investment, CD/savings, loan payment calculators |
| EMI, Home Loan, Personal Loan, Retirement articles | Examples in lakh with Indian rates |

The shared currency code already defaults to USD (INR only for Hindi-locale
browsers).

## Next steps

See [roadmap.md](roadmap.md) for the full plan and
[decisions.md](decisions.md) for what has been decided and what is still open.
