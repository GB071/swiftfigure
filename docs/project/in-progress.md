# Work in progress (roadmap A and 3d priorities 1-4, 3e)

Started 2026-12-10 on the owner's "Do A and 1 to 6". Nothing here is committed
yet. Run ONE task at a time: parallel agents and builds restarted the owner's PC.

## Done (built, registered in tools.ts/home.ts, route added)

- Step 0: shared `OverTimeChart` (`src/components/charts.tsx`).
- New tools: break-even, business loan, runway, rent vs buy, UK mortgage,
  home affordability, closing costs, mortgage payoff, UK mortgage overpayment,
  debt payoff, UK student loan, US capital gains, UK capital gains,
  heat pump, solar payback, EV vs petrol.
- Paycheck state tax stage 1 (no-tax + 6 flat states, local % box).
- Freelance rate: "Rate to salary" mode.

## Partly done (agent stopped mid-way; resume one at a time)

1. DONE 2026-12-10: year-by-year table + chart on loan, personal loan, car loan, investment, CD, savings (tfoot Total row unstyled - check by eye).
2. DONE 2026-12-10: compound interest table, chart, dividend reinvestment (More options hidden in the embed to keep its height).
3. DONE 2026-12-10: retirement drawdown, "money lasts until", chart + table (check embed height if it has one).
4. Paycheck state tax stage 2 (bracket states, biggest first). PARTLY DONE 2026-12-10: California and New York State modeled (2026 FTB indexing notice; NY IT-2105-I 2026 incl. recapture worksheets), tests + figures + article updated; tsc and us-pay/parity tests pass, full `npm run check` not run yet. Pending: CA exemption-credit phase-out (2026 threshold due late December), state payroll taxes (CA SDI, NY PFL/SDI, NJ, MA, WA, OR, CO, CT, MN...), Michigan (michigan.gov blocks automated fetches; check by hand: 4.25%, $5,900 exemption per search snippets, unverified), and all other bracket states (OH, NJ, VA, MA, MD, MN, WI, MO, SC, AL, LA, OR, CT, UT, MS, KS, AR, OK, ID, IN, AZ, CO, NM, MT, NE, DE, HI, ME, RI, VT, WV, ND, DC). Run state research ONE state at a time, no parallel agents.
5. DONE 2026-12-10 (not registered yet): Canada take-home pay for ON, BC, AB. Pending: Quebec, other provinces, territories. Check the 8-column table on phones.
6. DONE 2026-12-10: Australia take-home pay. Owner saved the 7 ATO pages as PDFs; every figure checked against them and matched. Registered. Medicare low-income thresholds are 2025-26 (latest the ATO publishes). HELP left out (conflicting thresholds).
7. DONE 2026-12-10 (not registered yet): Netherlands net salary, 2026 rates fetched from belastingdienst.nl and rijksoverheid.nl. Refresh every 1 January.
8. DONE 2026-12-10 (not registered yet): Ireland take-home pay, tax year 2027 (Budget 2027 PDF, matches Dept of Finance examples). Married credit 4,250 derived from Budget tables, not stated directly. PRSI weekly thresholds are from the Oct 2026 notice. Single parent left out.
9. DONE 2026-12-10 (not registered yet): Germany net salary, tax class I, annual view, 2026 law. Church tax 8% (Bavaria, Baden-Wurttemberg) rests on the churches site, not a state notice.
10. DONE 2026-12-10: France net salary (non-cadre, 2026 URSSAF, AGIRC-ARRCO, BOFiP). service-public.fr and legifrance blocked; BOFiP used.

## Then

- Register 5-10 in tools.ts/home.ts with routes; `npm run check`; screenshots.
- Follow-ups: EV page picks US mpg for USD visitors and moves one input to
  More options; Iowa $40 credit is from the 2025 instructions (latest
  published); Ofgem cap defaults (heat pump) refresh every quarter; UK student
  loan rates refresh each September and April.
- Tick roadmap items, log in decisions.md, delete this file.

## Status 2026-12-10 (end of day)

All 10 tasks above finished. 21 new pages registered; `npm run check` passes
(1,500 tests, 167 pages, validator and SEO audit clean). Not committed.
Done 2026-12-10 (later): chart labels drawn at real width (readable on phones), loan-table Total row styled, EV page opens in US units for USD visitors and metric for EUR, dates/times in the browser locale, pop-ups never clipped (audit: 138 pop-ups, 85 pages, phone and tablet), Markdown strikethrough.
Still open: remaining US bracket states and Canadian provinces. Plan: build them as 2027 figures in the year-end refresh (late December), together with federal 2027, rather than 2026 figures that expire on 31 December.

## Owner issue list (swiftfigure issues.pdf, 2026-12-10)

- Fixed: status icon on its own line (JSON formatter/validator, CSV/JSON, XML
  formatter, JWT decoder): global `svg { display: block }` hit `StatusIcon`.
- Fixed: dropdown list grows to fit its widest option; search box hidden on lists of 8 or fewer; tick spaced from the
  label. "Converted 1 row" grammar (fixture updated, see migration-notes).
- Fixed: result rows (label touching value), chart line below axis, chart
  starts at period 0 (amount borrowed / opening balance).
- Fixed: Markdown live preview blank on the owner's PC (company policy blocks sandboxed srcdoc frames). Now drawn in the page through `sanitizeHtml` (`src/lib/safe-html.ts`, allowlist, tested).
