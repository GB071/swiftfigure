# Tool method audit (2026-12-10)

A read of every tool for methods that are simplistic, non-standard or
misleading next to the established approach, after the password checker was
found to use a naive entropy formula (replaced by zxcvbn-ts the same day).
Top four findings confirmed in code; the rest are from the audit read and
get re-checked when fixed. Tick items off with the date.

## Fix first (wrong or misleading results)

- [x] (2026-12-10) **math/scientific-calculator**: buttons insert raw JavaScript
      (`Math.sin(`) and the display shows it; brackets are never auto-closed,
      so `sin 30 =` is an error, and a partial token can print function
      source. Needs a display string, a real parser and auto-closing
      brackets (small hand-written parser, no dependency). Medium.
- [x] (2026-12-10) **business/salary-calculator**: daily figure is `perHour * 8` while a
      daily input converts as 5 days a week, so at 37.5 h/week $200/day shows
      $213.33. Use `annual / (5 * weeksPerYear)`. Small.
- [x] (2026-12-10) **health/bmi-calculator**: asks for age (min 2) and sex but ignores
      both; children get adult bands. Either drop the fields or add CDC
      BMI-for-age percentiles (ages 2-19). Small to medium.
- [x] (2026-12-10) **security/password-generator**: no guarantee of one character from each
      selected type; with defaults about 15% of passwords have no digit
      ((80/90)^16). Place one of each, then shuffle. Small.
- [x] (2026-12-10) **text/character-counter**: SMS meter ignores GSM-7 vs UCS-2 (one emoji
      cuts a segment to 70/67) although the article explains it; X counting is
      not twitter-text weighting. Small.
- [x] (2026-12-10) **seo/serp-preview, seo/meta-description**: truncate by characters while
      seo/meta-title measures pixels, so the tools contradict each other.
      Reuse the canvas measurer. Small.

## Below the standard competitors offer

- [x] (2026-12-10) **text/markdown-html**: regex converter, not CommonMark/GFM (intraword
      underscores become italics, no tables or nested lists). Use marked plus
      DOMPurify (about 20 KB gzipped). Article line about GFM extras is stale.
- [x] (2026-12-10) **developer/js-minifier, developer/css-minifier**: whitespace and
      comments only; article's "30-60% savings" describes real minifiers.
      Lazy-load Terser and a CSS minifier. jsBeautify also counts "(" inside
      strings when deciding line breaks.
- [x] (2026-12-10) **time/business-days**: no public holidays; add US federal and UK bank
      holiday rules plus custom dates.
- [x] (2026-12-10) **financial/car-loan-calculator, personal-loan-calculator**: no trade-in,
      sales tax, fees or APR; reuse business-loan.ts fee/APR code.
- [x] (2026-12-10) **security/hash-generator**: text only; add file hashing (WebCrypto),
      SHA-384, HMAC.

## Smaller points (each disclosed in its article)

- investment-calculator compounds monthly at r/12 but lump sum yearly.
- cd-calculator defaults to quarterly while US banks quote APY.
- credit-card-payoff: no "interest + 1%" minimum payment option.
- overtime-calculator: overtime hours entered by hand, no auto split over 40.
- json-to-csv: nested objects not flattened to a.b columns.
- qr-code: PNG only, no SVG.
- calorie-calculator: fixed 50/25/25 macro split.

## Checked and sound

Health formulas (Mifflin-St Jeor, US Navy body fat, Devine/Robinson/Miller,
Naegele), loan and mortgage maths, effective APR by bisection, affordability,
rent vs buy, retirement, unit conversions, random numbers (crypto, rejection
sampling), CSV parser (RFC 4180), JSON/HTML/XML formatters, SHA via WebCrypto,
UUID v4, JWT decoder, Myers diff, title case styles, timezone and Unix time,
time card, timers, image encoders (jSquash), QR encoding.
