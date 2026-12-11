# Rate calendar and refresh steps

How the site keeps tax rates, price caps and limits current. Set up
2026-12-10.

## How it works

- Each page's rates live once, in `src/formulas/<file>.ts`, with an
  `*_SOURCES` object: a note, the official links, and
  `review: { checked, by, rates? }`.
- `rates` is shown under the calculator: "Uses UK tax rates for 2026/27 (...).
  Checked 30 November 2026 against official sources." The link goes to the
  Sources section at the end of the article.
- `node tools/dev/rates-due.mjs` lists the reviews due in the next 30 days.
  `npm run check` runs it. Pass a number for a longer window, such as `90`.
- `tests/rates-review.test.ts` **fails once a `by` date has passed**. Stale
  figures then cannot go unnoticed. The Cloudflare build does not run tests,
  so an overdue review never blocks other deploys.
- `by` is the end of the tax year or price-cap period. For rules with no fixed
  period (laws, definitions), it is a year after `checked`.

## Calendar

| Rates | Formula file | New figures usually published | Take effect | `by` now |
| --- | --- | --- | --- | --- |
| US federal tax, FICA (paycheck, capital gains) | us-tax, capital-gains-us | IRS, Oct-Nov (Social Security wage base mid-Oct) | 1 January | 2026-12-31 |
| US state income tax | us-state-tax | Each state's revenue site, Nov-Jan (some late) | 1 January | 2026-12-31 |
| 401(k) limits | retirement-401k | IRS, Oct-Nov | 1 January | 2026-12-31 |
| Canada federal and provincial, CPP, EI | canada-tax | CRA indexation in Nov; CPP/EI in Nov | 1 January | 2026-12-31 |
| Germany tax and social insurance | germany-net-salary | Oct-Nov (Bundesgesetzblatt, BMF) | 1 January | 2026-12-31 |
| France contributions and income tax scale | france-tax | Finance law Dec-Feb (it can be late) | 1 January | 2026-12-31 |
| Netherlands box 1 and credits | nl-tax | Prinsjesdag, Sept; final in Dec | 1 January | 2026-12-31 |
| Ireland income tax, USC, PRSI | ie-tax | Budget, early Oct | 1 January | 2027-12-31 (2027 rates in use) |
| Ofgem energy price cap | heat-pump | About 5 weeks before each quarter (late Feb, May, Aug, Nov) | 1 Jan, Apr, Jul, Oct | 2027-03-31 |
| UK stamp duty, LBTT, LTT | property-tax-uk | UK Budget (autumn) and Scottish/Welsh budgets | Usually 1 April, sometimes at once | 2027-03-31 |
| UK solar VAT relief | solar | GOV.UK | Zero rate ends 31 March 2027 | 2027-03-31 |
| UK income tax, NI, student loan thresholds | uk-tax, uk-student-loan | UK Budget (autumn); thresholds Jan-Mar | 6 April (loan interest 1 September) | 2027-04-05 |
| UK Capital Gains Tax | uk-cgt | UK Budget (autumn) | 6 April | 2027-04-05 |
| UK State Pension, Roth IRA facts (retirement article) | savings | Nov-Jan | 6 April / 1 January | 2027-04-05 |
| Australia tax, Medicare, super | au-tax | Federal Budget in May; ATO pages in June | 1 July | 2027-06-30 |
| UK VAT rates | vat | Only changes at a Budget | Any | 2027-11-30 |
| Laws and definitions (PMI, prepayment, closing costs, DTI, SBA, overtime) | mortgage, mortgage-overpayment, closing-costs, home-affordability, business-loan, time-card | Rarely | Any | a year after the check |

Busy months: **December and January** (US, Canada, EU), **March** (UK, and
the Ofgem cap for April), **June** (Australia), and each quarter for Ofgem.

## Refresh steps (one rate set)

1. Open each official link in the formula's `*_SOURCES`. If a site blocks
   automated fetches (ato.gov.au, some US state sites), the owner saves the
   pages as PDFs in Downloads.
2. Update the numbers and the dated header comment in `src/formulas/<file>.ts`.
   Never type a number that was not read on an official page.
3. Update `review.checked`, `review.by`, `review.rates` and `review.years`,
   and the year in the `note`. The title, description, heading and intro
   take their year from `review.years` through the `{year}` slot
   (`src/site/years.ts`), so they need no edit; the page address never
   changes. `tests/title-years.test.ts` fails if a year is typed into a
   title or description, or is missing from `review.rates` (2026-12-11).
   During a changeover list both years (`["2026", "2027"]`, shown as
   "2026 and 2027") until the old year's filing deadline, then drop it; run
   `npm run seo`, as two years can make a title too wide.
4. Run the figure script (`node tools/figures/<slug>.mts`) and paste its new
   output into the article. Update any year in the FAQ and article text.
5. Update the hand-worked test cases in `tests/tools/<slug>.test.tsx`.
6. Run `npm run check` (vitest with `--maxWorkers=2` on this PC).
7. Add the refresh to `docs/project/decisions.md` with the date.

## Open items for the next refresh

Picked up from the work of 2026-12-10; details in `in-progress.md`. Tick
them off here when done.

**Start dates (the owner starts each one; nothing runs on its own):**

- [ ] Around 20 December 2026: US federal, US states, 401(k), US capital
      gains, Canada, Germany, Netherlands (the eight sets due 31 December).
- [ ] Early January 2027: France (finance law can be late), late-publishing
      US states, the items below.
- [ ] Mid-March 2027: UK sets and the Ofgem cap for April.
- [ ] Mid-June 2027: Australia.

**Carried over:**

- [ ] **Ohio:** 2026 figures came from the ODT 2026 **draft** IT 1040
      booklet; check against the final booklet (and use 2027 figures).
- [ ] **Manitoba:** CRA rates page shows 47,564 / 101,200 but T4127 and
      Manitoba Finance give 47,000 / 100,000 (used, indexation paused).
      Confirm which is right.
- [ ] **Quebec:** not built; needs Revenu Quebec figures (try fetching
      first, owner PDFs if blocked), plus QPP and QPIP rows in the UI.
- [ ] **Arizona:** wait for the 2026/2027 Form 140 booklet (standard
      deduction follows federal only if the legislature conforms). 2025
      booklet facts are in `in-progress.md`.
- [ ] **Indiana:** in.gov was unreachable; get Departmental Notice #1
      (in.gov/dor, Business taxes, Withholding).
- [ ] **Maryland:** joint and head of household standard deduction not
      published for 2026; county rate goes in the local field.
- [ ] **Colorado:** rate not confirmed (TABOR reduction).
- [ ] **Business days holidays (every January, and when a one-off UK day
      is proclaimed):** download https://www.gov.uk/bank-holidays.json into
      `tests/fixtures/gov-uk-bank-holidays.json` (keep the `source` and
      `fetched` keys, one date list per region), extend the year range in
      the "UK rules match" test, and add any new one-off day to
      `UK_SPECIAL` in `src/formulas/holidays.ts`. US federal holidays only
      change by Act of Congress.
- [ ] **Massachusetts and Michigan:** built from owner-saved pages; their
      sites refuse automated fetches, so the owner saves the 2027 versions
      (mass.gov Tax Rates page for the surtax threshold; Michigan Form 446).
- [ ] **Homepage band:** set `UPDATED_YEAR` and the notes in
      `src/site/home-page.ts` to 2027 once the US rates are refreshed.

## Mid-year changes

Governments sometimes change rates outside the usual dates (emergency
budgets, court rulings, new laws). To catch them:

- Subscribe to the IRS and HMRC email updates, and set Google Alerts for
  "tax rates" with each covered country.
- Visitors can report a wrong figure through the contact form.
- When a change is announced, treat it as an overdue review: follow the
  steps above, and set `by` to the date the change takes effect.

## Adding a new rate set

Every new state, country or capped figure is one more yearly refresh. Add one
only when the traffic justifies it, and give its `*_SOURCES` a `review` entry
plus a row in the table above.
