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
5. DONE 2026-12-10 (not registered yet): Canada take-home pay for every province and territory except Quebec (MB, SK, NS, NB, NL, PE, YT, NT, NU added the same day from T4127 2026 tables). Pending: Quebec (not verified from Revenu Quebec); BC corrected 2026-12-10 to 5.60% and reduction 690 (BC government pages); article, figures and tests updated. Manitoba: CRA rates page (47,564 / 101,200) disagrees with T4127 and Manitoba Finance (47,000 / 100,000, used); recheck in the January refresh. Check the 8-column table and the 12-province picker on phones.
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
US states 2026-12-10 (later): Ohio, New Jersey, Virginia, Minnesota added (official sources, hand-checked; Ohio from the ODT 2026 DRAFT booklet, recheck against the final booklet in January). Arizona: owner saved the 2025 Form 140 booklet (azdor.gov, FORMS_INDIVIDUAL_2025_140Booklet.pdf) on 2026-12-10: 2.5% flat; 2025 standard deduction $15,750 single / $31,500 joint / $23,625 head of household (equal to the 2025 federal amounts, which Arizona follows only if its legislature adopts that year's federal changes; the booklet says this had not happened when printed). 2026 amount not confirmed, so Arizona waits for the 2026 Form 140 booklet (expected late December or January); build it in the January refresh. Massachusetts DONE 2026-12-10 from mass.gov pages the owner saved: 5% on wages; 2026 surtax 4% over $1,107,750 (Tax Rates, updated December 30, 2025); personal exemption $4,400 / $8,800 joint / $6,800 head of household (Exemptions, updated October 30, 2026); Social Security and Medicare deduction up to $2,000 per person (FICA and Medicare Deduction page); 401(k) and cafeteria plans excluded as federally (Non-Government Pensions; Employee Fringe Benefits). Not modeled: No Tax Status and the Limited Income Tax Credit. Indiana: in.gov was not reachable for the owner on 2026-12-10; in January get Departmental Notice #1 for 2027 (in.gov/dor, Business taxes, Withholding: state rate, exemptions, county rates) and confirm 401(k)/Section 125 treatment. Michigan DONE 2026-12-10 from the 2026 Form 446 withholding guide the owner saved (4.25%, $5,900 per person; 401(k) and cafeteria plans follow federal). Waiting for official 2026 figures: Maryland (joint/HoH standard deduction), Colorado (2026 rate).
Still open: the US states above and Quebec. Plan: build them as 2027 figures in the year-end refresh (late December), together with federal 2027, rather than 2026 figures that expire on 31 December.

## Owner issue list (swiftfigure issues.pdf, 2026-12-10)

- Fixed: status icon on its own line (JSON formatter/validator, CSV/JSON, XML
  formatter, JWT decoder): global `svg { display: block }` hit `StatusIcon`.
- Fixed: dropdown list grows to fit its widest option; search box hidden on lists of 8 or fewer; tick spaced from the
  label. "Converted 1 row" grammar (fixture updated, see migration-notes).
- Fixed: result rows (label touching value), chart line below axis, chart
  starts at period 0 (amount borrowed / opening balance).
- Fixed: Markdown live preview blank on the owner's PC (company policy blocks sandboxed srcdoc frames). Now drawn in the page through `sanitizeHtml` (`src/lib/safe-html.ts`, allowlist, tested).
