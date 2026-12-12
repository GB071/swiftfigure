# Search engine status

Where swiftfigure.com stands in Google and Bing, and what to do next. Update
this file (with the date) whenever the owner reports progress, so a new
session can pick up from here.

## Google Search Console: indexing requests

The owner requests indexing by hand (URL Inspection > Request indexing, about
10 a day).

- **2026-12-07:** the homepage and every important tool URL are on Google or
  requested. The last three (CAGR, Stock Average, Time Duration) were
  requested 2026-12-07. **Nothing pending.**
- **Page indexing report, 2026-12-07:**
  - 89 pages indexed.
  - 3 "Excluded by noindex". These are expected to be /saved, /more,
    /privacy-settings, embeds or a 404; the URL list is not confirmed yet.
  - 12 "Crawled - currently not indexed", but URL Inspection says each "URL is
    on Google". The report lags, so expect them to move to Indexed.
  - The sitemap has about 136 URLs, so about 30 are not discovered yet.

- **2026-12-10: 22 new pages live (commit a37c982), all pending.** Request in
  this order, about 10 a day; tick them off here as they are done.
  - Day 1 (requested in Google 2026-12-10, done):
    - https://swiftfigure.com/financial/uk-mortgage-calculator
    - https://swiftfigure.com/financial/home-affordability-calculator
    - https://swiftfigure.com/financial/mortgage-payoff-calculator
    - https://swiftfigure.com/financial/debt-payoff-calculator
    - https://swiftfigure.com/financial/capital-gains-tax-calculator
    - https://swiftfigure.com/financial/uk-capital-gains-tax-calculator
    - https://swiftfigure.com/financial/canada-take-home-pay-calculator
    - https://swiftfigure.com/financial/australia-take-home-pay-calculator
    - https://swiftfigure.com/financial/uk-student-loan-calculator
    - https://swiftfigure.com/financial/rent-vs-buy-calculator
  - Day 2 (already on Google when checked 2026-12-11, found through the
    sitemap and links from other pages; no request needed):
    - https://swiftfigure.com/financial/closing-costs-calculator
    - https://swiftfigure.com/financial/uk-mortgage-overpayment-calculator
    - https://swiftfigure.com/financial/germany-net-salary-calculator
    - https://swiftfigure.com/financial/ireland-take-home-pay-calculator
    - https://swiftfigure.com/financial/france-net-salary-calculator
    - https://swiftfigure.com/financial/netherlands-net-salary-calculator
    - https://swiftfigure.com/business/business-loan-calculator
    - https://swiftfigure.com/business/break-even-calculator
    - https://swiftfigure.com/business/runway-calculator
    - https://swiftfigure.com/financial/heat-pump-calculator
  - Day 3, new pages:
    - https://swiftfigure.com/financial/solar-payback-calculator
    - https://swiftfigure.com/financial/ev-vs-petrol-calculator
  - Day 3, re-request (changed a lot: state tax, drawdown, charts, preview fix):
    - https://swiftfigure.com/financial/paycheck-calculator
    - https://swiftfigure.com/financial/retirement-calculator
    - https://swiftfigure.com/financial/compound-interest-calculator
    - https://swiftfigure.com/financial/loan-calculator
    - https://swiftfigure.com/text/markdown-html
  - Day 3, also re-request (changed again 2026-12-10 after Day 1: Canada now
    covers every province and territory except Quebec with BC corrected;
    password checker scoring fixed; the paycheck page above also gained six
    states):
    - https://swiftfigure.com/financial/canada-take-home-pay-calculator
    - https://swiftfigure.com/security/password-strength
  - Day 3 status (owner, 2026-12-11): solar payback, EV vs petrol,
    paycheck, retirement and compound interest checked and done; /about
    requested (new "How we check our numbers" section). **Still to request
    (2026-12-12):** loan-calculator, text/markdown-html,
    canada-take-home-pay-calculator, security/password-strength.
  - Bing: all 22 submitted by the owner via URL Submission on 2026-12-10.
    Check 3-4 of them with URL Inspection around 2026-12-15; look into any
    still not indexed after about two weeks.

- **2026-12-11: 17 tools got final addresses (old URLs 301 to new) and five
  new category pages went up.** The old addresses drop out on their own;
  Google also finds the new ones through the redirects and sitemap.
  Requesting only speeds it up, about 10 a day, money pages first. Bing:
  nothing to do, Cloudflare Crawler Hints is on (owner, 2026-12-11) and
  tells Bing about changed pages through IndexNow.
  - First (money pages):
    - https://swiftfigure.com/financial/salary-calculator
    - https://swiftfigure.com/financial/pay-raise-calculator
    - https://swiftfigure.com/financial/overtime-calculator
    - https://swiftfigure.com/energy/heat-pump-calculator
    - https://swiftfigure.com/energy/solar-payback-calculator
    - https://swiftfigure.com/energy/ev-vs-petrol-calculator
  - Then:
    - https://swiftfigure.com/time/age-calculator
    - https://swiftfigure.com/time/date-calculator
    - https://swiftfigure.com/generators/random-number
    - https://swiftfigure.com/seo/meta-tag-generator
    - https://swiftfigure.com/everyday/tip-calculator
    - https://swiftfigure.com/everyday/discount-calculator
    - https://swiftfigure.com/construction/square-footage-calculator
    - https://swiftfigure.com/conversion/length-converter
    - https://swiftfigure.com/conversion/temperature-converter
    - https://swiftfigure.com/conversion/weight-converter
    - https://swiftfigure.com/physics/speed-distance-time
  - New category pages (optional):
    - https://swiftfigure.com/construction
    - https://swiftfigure.com/conversion
    - https://swiftfigure.com/physics
    - https://swiftfigure.com/energy
    - https://swiftfigure.com/everyday

- **2026-12-12: re-requests after the source audit** (commit fb6f1c1:
  the calculation or figures changed). Optional; Google recrawls on its own,
  this only speeds it up. Check URL Inspection first.
  - https://swiftfigure.com/health/body-fat-calculator (now the Navy's own equations)
  - https://swiftfigure.com/financial/retirement-calculator (all figures changed)
  - https://swiftfigure.com/business/freelance-rate (tax on profit only)
  - https://swiftfigure.com/financial/personal-loan-calculator (UK/EU APR added)
  - https://swiftfigure.com/business/business-loan-calculator (UK/EU APR added)
  - https://swiftfigure.com/financial/ireland-take-home-pay-calculator (credit cap)
  - https://swiftfigure.com/financial/germany-net-salary-calculator (chart added)
  - https://swiftfigure.com/financial/france-net-salary-calculator (chart added)
  - https://swiftfigure.com/time/business-days (holiday years)
  - Owner, 2026-12-12: freelance, personal loan, business loan, Ireland,
    Germany, France, business days and markdown-html are on Google;
    security/password-strength is not and needs a request. For the pages on
    Google, re-request only if URL Inspection's last crawl is before
    2026-12-11 (when the audit went live).
  - Owner, 2026-12-12: last crawl is 10 December, so re-request freelance,
    personal loan, business loan, Ireland and business days, plus a first
    request for password-strength. Germany, France and markdown-html can
    wait for Google's next crawl.
  - Requested 2026-12-12: password-strength, freelance-rate (daily quota
    then ran out). **Still to request:** personal-loan, business-loan,
    Ireland, business-days.

**What to do:**

- **Check before requesting:** URL Inspection first. If it says "URL is on
  Google" and the crawl date is after the last change, skip the request.
  Google found the Day 2 pages on its own within a day (2026-12-11).
- **Each new tool:** when it goes live, give the owner its full live URL to
  request. Money and tax pages come first, because they earn most from ads.
- **Never request** embed pages, /saved, /more or /privacy-settings. They are
  noindex on purpose.
- **Around 2026-12-19:** check Search Console > Pages for "Discovered" or
  "Crawled - currently not indexed", and look into any important page that
  is stuck.

## Google Search Console: queries

- **2026-12-07, first real traffic:**
  - About 901 impressions and 2 clicks in 24 hours, from 414 queries.
  - Average position 36.6.
  - Early top topics: age calculator (about 46 impressions), UK stamp duty
    price questions (about 21), remove duplicate lines (2 of 2 clicks), UUID
    generator, pregnancy due date, meta description checker.
- **2026-12-11, first week:**
  - Last 24 hours: 1,040 impressions, 3 clicks, CTR 0.3%, average
    position 31.2.
  - Last 7 days: 4,060 impressions, 15 clicks, CTR 0.4%, average position
    34.1.
  - Trend since 7 December: impressions up (about 900 to about 1,040 a
    day), average position improving (36.6 to 31.2). Low CTR is expected at
    positions around 30; clicks follow when pages reach the top 10.
- **Decision:** wait a few days for more data. One day is too thin, and the
  daily view lags the hourly view by 1-2 days.
- **Next:** analyze a 28-day CSV export saved in the gitignored `.bench/gsc/`.
  Group it by page and topic, find queries close to page 1, and look for gaps
  that suggest new calculators. This feeds the 90-day plan in
  [roadmap.md](roadmap.md) (Phase 5).

## Bing Webmaster Tools: URL submissions

- **2026-12-07:** 100 URLs submitted, not in sitemap order.
- **2026-12-08:** the remaining 36 submitted (or 33 of them). The live
  sitemap had 136 URLs on 2026-12-08.
- **Never submit** pages outside the sitemap (/more, /saved,
  /privacy-settings, /embed/*).
- **To find what is still pending,** use Bing's "SubmittedUrls" CSV export
  (`Downloads/swiftfigure.com_SubmittedUrls_<date>.csv`) and compare it with
  the live sitemap. Do not guess from the sitemap order: that once gave the
  wrong list. The tapreview.in exports in Downloads belong to a different
  site; ignore them.
