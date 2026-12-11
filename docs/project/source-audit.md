# Source audit

Started 2026-12-11 after the health tools were found to have rounded
constants, a convention with no source and article claims nobody had checked,
although every test passed. The tests check a formula as we wrote it down;
this audit checks constants, conventions and article claims against the
original source, and adds a sources list wherever one fits. Plan and progress:
`roadmap.md` (Trust features). Decisions that changed a calculator's output:
`decisions.md`.

How each pass works: one research agent reads the original source for every
constant, convention and factual claim of a group of tools and quotes it; only
pages actually read are cited; findings that change a calculator's output go
to the owner before any change. Sources are re-checked a year after
`review.checked` (the test fails after `review.by`).

## Pass 1: 20 financial tools without sources (2026-12-11)

Arithmetic: every figure in the 20 articles matches its figure script.

Fixed (article text):

| Tool | Was | Now | Source |
| --- | --- | --- | --- |
| Pay raise | Raises never increase tax on income you already had (US and UK) | UK Personal Allowance tapers £1 per £2 above £100,000, zero at £125,140; US credits phase out | GOV.UK, "Your personal allowance goes down by £1 for every £2 that your adjusted net income is above £100,000" |
| Overtime | State-law sentence credited to a DOL page that does not say it; "1.5 times hourly pay" only | 29 U.S.C. 218(a) for state law; FLSA regular rate includes nondiscretionary bonuses and commissions | DOL Fact Sheet #23, "The regular rate includes all remuneration for employment except certain payments excluded by the Act itself" |
| Salary | "Daily = Hourly × Hours per day" (the code uses weekly ÷ 5) | "Daily = Weekly ÷ 5" | The calculator's own formula; plus 5 U.S.C. 5504(b)(1), "To derive an hourly rate, divide the annual rate by 2,087" |
| Rent vs buy | Renters do not pay property tax (said for all readers) | US property tax; UK council tax is paid by whoever lives there | GOV.UK council tax |
| Savings goal | "the yearly rate your savings account pays" | Use the interest rate, not APY/AER (monthly compounding is applied) | 12 CFR 1030.2 (Reg DD) APY and interest rate definitions |
| Investment | Subtract inflation from the return (stated as exact) | Rough; 7% - 3% exact real return is 3.9% | Arithmetic: 1.07 / 1.03 - 1 = 3.883% |
| Inflation | Article section used id `sources`, duplicating the Sources section | `inflation-data`; `tests/article-reserved-ids.test.ts` stops it recurring | - |

Tooling: `src/formulas/investment.ts` imported `./savings` without `.ts`, so the
investment and mutual fund figure scripts would not run. Fixed.

Changed output (owner approved 2026-12-11): the personal loan "APR" is the
US Regulation Z figure (rate per payment × payments a year; App. J(b)(1),
read). UK/EU APRs are compounded annual effective rates (CONC App 1,
Directive 2008/48; the FCA and EUR-Lex pages could not be read, so the
method is stated without a quoted source). The page now shows both: 15.61% US
and 16.77% UK/EU for the article's example; a fee-free 12% loan is 12.00% and
12.68%. The business loan calculator still shows only the US-method effective
rate (it is labeled as such and is US-focused).

Sources added (in `src/formulas/tool-sources.ts`): loan, personal loan, car
loan, CD, compound interest, savings goal, credit card, debt payoff, gold,
overtime, pay raise, salary, stock average, UK mortgage, UK overpayment. Gold
is marked `official: false` (LBMA is an industry body).

No sources on purpose: CAGR, investment, mutual fund (Investor.gov and SEC
pages block automated reading), rental yield and rent vs buy (market
conventions, no official definition).

Unverified, left as worded: sales tax after trade-in in "most US states";
origination fee deducted as "usual US practice"; UK fixed-rate bonds often
allow no withdrawals; 10% UK overpayment allowance (labeled as an example);
UK fund documents (the FCA consumer composite investments regime replaces the
KID/KIID from 6 April 2026 per secondary sources, not read); 37.5-hour UK
week; rule of 72 accuracy (maths, checked against the site's table).

Blocked: investor.gov and sec.gov (403), moneyhelper.org.uk (403), FCA
Handbook, EUR-Lex and legislation.gov.uk (pages render empty to automated
readers), eCFR (redirects; Cornell LII copies used instead).

## Pass 2a: 7 business and 2 everyday tools (2026-12-11)

Arithmetic: every article figure matches its script. The ROI real-return
table was correct but typed by hand; `tools/figures/roi-calculator.mts` now
prints it.

Fixed (article text):

| Tool | Was | Now | Source |
| --- | --- | --- | --- |
| Tip | A service charge may not reach staff (said for everyone) | UK: since 1 October 2024 employers must pass tips and service charges on in full; US: a compulsory service charge is not a tip | GOV.UK tips code of practice ("including both automatically added and other voluntary service charges"); DOL Fact Sheet #15 ("A compulsory charge for service ... is not considered a tip") |
| Tip | Japan: tipping "can cause genuine offense", "not practiced at all" | Not expected; tip discreetly if at all | JNTO, "tipping is not expected and should be done discreetly" |
| Discount | Sales tax is always on the discounted price | True for store discounts; manufacturer coupons often taxed on the full price | NY Tax Dept, "A store-issued coupon generally reduces the amount of sales tax due, while a manufacturer's coupon generally does not" |
| Profit margin | Margin never reaches 100%; markup always larger; net always below operating | 100% only at zero cost (as the calculator shows); markup larger when there is a profit; usually lower | The calculator's own output |
| Profit margin | Sector margin table | Labeled rough, not official statistics | No official source found |
| ROI | "≈" on the exact real-return formula; "likely below inflation" for 3.53%; 10-12% equity average | "="; "little above inflation"; benchmark sentence removed | Fed 2% longer-run goal; no source for 10-12% |
| Freelance | Salary/2,080 is "roughly half" (own example: 2.8 times); utilization 50-60% vs 60-75%; holiday 4-6 weeks; pension 5-12% | A third to a half; one range, labeled an assumption; UK 5.6 weeks / no US law; UK minimum 3% | GOV.UK holiday entitlement and workplace pensions |
| Break-even | FAQ says break-even uses profit margin | Contribution margin | SBA break-even formula |
| Business loan | Effective rate "is how a US APR on a fixed loan is worked out" | Regulation Z defines APR for consumer loans; business loans need not quote one; UK/EU APR is higher | 12 CFR 1026.3(a) |

Sources added: break-even (SBA), tip (GOV.UK x2, DOL, JNTO), discount (NY Tax,
GOV.UK Price Marking Order), VAT gains the European Commission rates page
("no less than 15%"). Existing VAT and SBA loan links still say what the
articles rely on.

Changed output (owner approved 2026-12-11):
- Freelance rate taxed the expenses too: gross = (target + expenses) /
  (1 - tax). Tax is charged on profit after expenses (GOV.UK self-employed
  expenses; IRS self-employment tax on net earnings), so it is now
  gross = target / (1 - tax) + expenses. Article example $100.87 an hour is
  now $97.39 (day $779, 2.7 times the naive rate). Parity with the old page
  is kept for zero expenses; a deliberate-change test covers the rest.
  Freelance sources added.
- Business loan shows the effective rate both ways, like the personal loan:
  the UK example is 8.79% US-style and 9.15% as a UK APR.

Unverified, left as worded: tip percentages by country and service, the
freelance tax assumption (25-35%), payment fees (2-3%), 46-48 working weeks,
notice periods.

## Pass 2b: article claims of the 20 financial tools that cite rates (2026-12-11)

Arithmetic: every figure in the 20 articles matches its script. Every
existing source link loads.

Fixed (article text or labels, no figures change):

| Tool | Fix | Source |
| --- | --- | --- |
| UK student loan | Plan 2 is England Sep 2012 to Jul 2023, or Wales from Sep 2012 (Wales has no end date) | GOV.UK "Which repayment plan you're on" |
| UK student loan | Payroll threshold £2,448.75 and deductions rounded down to the pound (was "a few pence") | HMRC payroll specification 2026 |
| Australia | Highest marginal jump is the Medicare levy shade-in (25% at $30,000, the site's own script), not the offset withdrawal | au-tax.ts and its figure script |
| Mortgage payoff | Prepayment penalty limits apply to applications from 10 January 2014; "most loans have none" was unsourced | CFPB ATR/QM guide |
| Mortgage | 78%/80% PMI rules do not apply to high-risk loans (midpoint rule does) | 12 U.S.C. 4902(g) |
| Paycheck | No employer match for the 0.9% Additional Medicare Tax; Washington capital gains clause dropped (the cited page does not cover it) | IRS Topic 560 |
| Netherlands | The Zvw contribution is paid by the employer for employees | Belastingdienst werkgeversheffing table |
| Savings | Enter the interest rate, not APY/AER | 12 CFR 1030.2 |
| Ireland | Widowed and surviving civil partner credit is higher and not included | Revenue tax credit chart |
| Retirement | UK minimum pension age rises to 57 from 6 April 2028 | HMRC PTM028000 |
| Home affordability | "Lenders use two versions" of DTI and "bills are not included" softened | Fannie Mae B3-6-02 sets one total ratio |
| Capital gains (US) | 0% limits assume the basic standard deduction (under 65, not blind); section 1202 at 28%; NIIT $250,000 includes qualifying surviving spouse | Rev. Proc. 2025-32; IRS Topics 409, 559 |
| 401(k) | Catch-up limits are indexed too | IRS IR-2026-136 |
| Germany | Vorsorgepauschale is computed from pay and contribution rates, not flat | §39b EStG |

Sources added: inflation (BLS, ONS, Eurostat; the article already pointed to
sources it did not have) and savings (Reg DD). Extended: mortgage (12 U.S.C.
4902), student loan (plan page, payroll spec), retirement (PTM028000).

Waiting for the owner (would change output):
- Ireland (fixed 2026-12-11, required by Revenue's rule): the Employee Tax
  Credit is now min(€2,125, 20% of each earner's PAYE income); a €5,000
  partner gets €1,000, not €2,125 (€1,125 more tax). Tested in
  tests/tools/ireland-take-home-pay-calculator.test.tsx.
- Retirement (fixed 2026-12-11, owner: "if required please do it"): monthly
  saving now compounds at (1 + r)^(1/12) - 1, so deposits and existing
  savings both grow at exactly r, as on the 401(k) page. Default required
  saving $920 is now $968 a month; every article figure regenerated from the
  script (the drawdown table ages and the start-age figures changed too).
- 2027 US figures (401(k), brackets, standard deduction) are published; part
  of the 2027 rates refresh due 31 December (head-of-household brackets and
  the Social Security wage base still need reading by hand).

Housekeeping (comments, not on any page): Ohio source is a draft booklet
(replace in January 2027); canada-tax.ts cites a Manitoba page for 2024-25
(use T4127 124th ed. Table 8.22); uk-cgt.ts comment URL differs from the
listed source.

Unverified (blocked or not read): ATO pages (403; checked from saved PDFs on
2026-12-10), URSSAF and Agirc-Arrco, CPP2, several US state pages, FHA ratios,
UK income multiples, the 4% rule (academic origin, worded as a rule of thumb).

## Pass 3: energy, construction, physics (2026-12-11)

Arithmetic: every figure matches its script. Every unit constant is exact or
correctly labeled as rounded (NIST SP 811 B.8, Handbook 44 Appendix C).
Existing heat pump and solar sources (Ofgem cap, Boiler Upgrade Scheme, IRS
credit, HMRC VAT Notice 708/6) still say what the articles rely on.

Fixed (article text):

| Tool | Fix | Source |
| --- | --- | --- |
| EV vs petrol | Official US EPA ratings already include charging losses: set losses to 0% with them | EPA, "MPGe values provided by EPA include charging losses" |
| Heat pump | SCOP is a standard (EN 14825) estimate; the real seasonal figure (SPF) can be lower | SEAI heat pump technology guide, section 2.4 |
| Speed, distance, time | "Pace conversion" claimed but not offered; nautical mile is defined as 1,852 m; unsourced "add 15-20%" removed | NIST Handbook 44 Appendix C |
| Square footage | Circle uses π, not 3.14159 | The code (Math.PI) |

Sources added: EV (NIST x2, EPA, fueleconomy.gov), square footage and speed
(NIST SP 811, Handbook 44), heat pump (BUS England and Wales page, SEAI),
solar (NREL degradation review, median 0.5% a year, via DOE OSTI).

Unverified: public charging dearer than home; how installers estimate SCOP;
solar 80% performance ratio (NREL sites did not resolve); UK flooring units.

## Pass 4: math, conversion, time (2026-12-11)

Checked correct: every unit constant (exact, NIST Handbook 44), temperature
formulas, the Gregorian rule, UK bank holidays against the gov.uk feed for
2021-2029 in all three regions, US federal holidays 2025-2027 against OPM,
time zone gap and overlap handling, every figure script.

Fixed (article text):

| Tool | Fix | Source |
| --- | --- | --- |
| Unix timestamp | Time zone table was 12 hours out (1789000000 is 2026-09-10 00:26:40 UTC); "auto-detected" units are a picker | Date arithmetic; the component |
| Temperature | °K became K by the 1967 CGPM, not because the scale is absolute; fridge pairing per FDA; baking range "about" | BIPM 13th CGPM Resolution 3; FDA |
| Age | "Used in most legal contexts" (US Social Security counts the day before); solar year is 365.2422, the calendar average 365.2425 | 20 CFR 404.2(c)(4); USNO |
| Countdown | Daylight saving does not change real hours, it changes the wall-clock gap; enforcement named (ACM 2023, CMA 2026), FTC described as a dark-pattern listing | ACM; GOV.UK CMA news 28 May 2026; FTC staff report |
| Time zone | US/UK-EU gap is two or three weeks in spring, one in autumn; UK is not "the EU" | 15 U.S.C. 260a; European Commission summertime page |
| Time card | Week total differs if a night shift crosses the start of the workweek; example break of 20 minutes counts as work under US rules | 29 CFR 778.105, 785.18 |
| Time duration | 12 AM / 12 PM are ambiguous | NIST times of day FAQ |
| Area | Trapezium is Trapezoid (the button and US spelling) | The component |
| World clock, length | 50 states use six zones; offsets -12 to +14; astronomical unit fixed since 2012 | - |

Changed output (owner, 2026-12-11): business days counts holidays only from
the year today's rules were complete (US 1986, England and Wales and Northern
Ireland 1995, Scotland 2007); earlier dates skip weekends only and a notice
says so. Before, MLK Day etc. were applied to every year (MLK Day from 1986,
Monday holidays from 1971, Veterans Day back to 11 November from 1978, 5
U.S.C. 6103 notes).

Code comment: holidays.ts credits Executive Order 11582 for the Saturday rule;
Saturday to Friday is 5 U.S.C. 6103(b), Sunday to Monday is the Order.

Noted, no source applies: the scientific calculator rounds results under
1e-12 to 0, uses a truncating mod (-7 mod 3 = -1), and gives implicit
multiplication the same precedence as division (1/2π = π/2).

Unverified: cup weights in the weight converter; "most systems smear leap
seconds"; "Net 30 usually calendar days"; France has 12 time zones.

Pass 4 sources added: length (NIST Handbook 44, BIPM metre), weight (NIST
Handbook 44), temperature (NIST SP 811, BIPM 1967 resolution, FDA), date
(USNO), age (USNO, 20 CFR 404.2), business days (OPM, 5 U.S.C. 6103, GOV.UK),
time zone and world clock (15 U.S.C. 260a, European Commission), Unix time
(POSIX), countdown (ACM, CMA), time duration (NIST, 29 CFR 785.48), time card
(adds 29 CFR 785.18 and 778.105). The time card example's Friday break is now
30 minutes (08:00 to 14:30), so the totals are unchanged. Sources now live in
`src/formulas/tool-sources.ts` (renamed from finance-sources.ts).

## Pass 5: text, developer, security, SEO, generators, productivity, image (2026-12-11, claims only)

Outputs were already tested against their standards; this pass checked the
article claims and that features the pages promise exist in the tools.

Fixed (article text):

| Tool | Was | Now | Source |
| --- | --- | --- | --- |
| Random number | Uses a predictable pseudo-random generator, not for security | Uses crypto.getRandomValues (the component does) | The code |
| PIN generator | Writing a PIN on the card voids fraud protection | UK/EU gross negligence; US Regulation E caps liability regardless; "avoids all of them" matched to the weak-PIN rules | CFPB Reg E interpretation 1005.6(b)-2 |
| Extract URLs | www. links not matched; old pattern shown | www. links are matched; the real pattern | The code |
| Remove extra spaces | Joins broken words, fixes space before punctuation, keeps paragraphs | Join lines turns line breaks into spaces; rows the tool cannot do removed; U+2028 note dated (ES2019) | The code; TC39 json-superset |
| Regex tester | "color and color" (spelling-sweep typo); \1 in replacements; "30 characters take years" | colour; $1 only; doubling per character | V8 timing |
| Keyword density | Aim for 1-2% | No target percentage (as the article says) | Google spam policies |
| Meta tag generator | og:description required; html lang helps search engines | Recommended; screen readers and browsers | ogp.me; Google multi-regional guidance |
| UTM builder | Internal UTMs restart the session | They overwrite attribution (GA4 does not restart sessions) | GA4 help 11986666 |
| Extract emails | CAN-SPAM expressly prohibits harvesting | Aggravated penalties when unlawful mail goes to harvested addresses | 15 U.S.C. 7704(b) |
| Word counter | Longer pieces rank better | Google has no preferred word count | Google helpful content guidance |
| Base64 | Encodes files | Text only; images via Image to Base64 | The component |
| Color picker | oklch(62% 0.21 275) for #6366F1; 0.5% of women | oklch(58.5% 0.204 277) (computed); NEI 1 in 12 men | OKLab from sRGB; NEI |
| Markdown | ***text*** gives strong>em; all GitHub extras | em>strong (the tool and CommonMark); footnotes not converted | The tool |
| XML formatter | Names cannot begin with "xml" | Reserved; colon allowed | W3C XML 1.0 section 2.3 |
| Case converter | Seven styles | Ten | The component |
| Meta description | Google's display limit 155-160 | A common guideline; Google truncates to fit | Google snippet docs |
| Image to Base64 | 500 KB gives 665 KB | About 667 KB | 4/3 x 500 |
| Password generator | 8 random characters: about 2 days | About 2.5 days (90^8 / 2 / 1e10 s) | Arithmetic |
| JSON validator | Old Chrome error messages | Current V8 messages, old ones noted | Node 24 |
| Hash generator | Four algorithms | Five (SHA-384) | The component |
| Slug generator | Underscores do not separate words | Google recommends hyphens | Google URL structure guidance |
| QR code | Patent-free | Denso Wave does not enforce its patent | - |
| Lorem ipsum | Standard since the 1500s | Claim dropped (no primary evidence) | - |

Sources added: Base64 (RFC 4648), hash (RFC 6151, NIST SHA-1), JWT (RFC 7519,
8725), password generator and strength (NIST SP 800-63B-4), UUID (RFC 9562),
PIN (CFPB), URL encode (RFC 3986), JSON formatter and validator (RFC 8259),
CSV tools (RFC 4180), XML (W3C), color picker (WCAG 2.2, NEI), robots.txt (RFC
9309 and Google; official: false), sitemap (sitemaps.org and Google; official:
false), extract emails (15 U.S.C. 7704).

Unverified, left as worded or for later: Instagram hashtag cap (a December 2025
report said 5; the owner posted 9 on 11 December 2026 and all stayed, so the
report is wrong for this account; the 30 maximum itself is still unread), AP headline style in title case, GPU
guess rates for bcrypt and SHA-256 (bcrypt is given as 20,000 a second in two
articles and 10,000 in the strength bands), PIN frequency data (a blog, not
official), pixel limits for titles and descriptions, platform text limits
(LinkedIn 1,300 vs 3,000 in two articles), WebP savings (Google says 25-34%),
reading and speaking speeds, Pomodoro variants, NIST minimum (15 characters
single-factor) vs the password article's "12 as an absolute minimum".

Weak PINs (owner approved, 2026-12-11): with Avoid weak patterns on, 4-digit
PINs 1930-2029 and keypad lines and corners (2580, 1470, 1397...) are no
longer generated.

## Body fat: checked against the Navy's own tables (2026-12-11)

DTIC (the 1984 Hodgdon and Beckett reports) was down, so the owner
downloaded Navy Guide 4, Body Composition Assessment (April 2021, Navy
Reserve copy). The guide gives tables, not the equation, so both known forms
were tested against every table cell:

| Form | Men (916 cells) | Women (1,080 cells) |
| --- | --- | --- |
| Inch form, 86.010 log(abdomen - neck) - 70.041 log(height) + 36.76; women 163.205 / 97.684 / 78.387, rounded | 916 | 1,080 |
| Metric density form, 495 / (1.0324 - ...) - 450 (what the calculator used) | 828 | 693 |

The calculator now uses the inch form (centimeters converted). Over realistic
measurements the two differ by up to 1.5 points; the default man goes from
17.8% to 17.9% and the default woman from 28.1% to 28.5%. Tests pin six table
cells the old form got wrong. The neck instruction was corrected (Navy: tape
level, not sloping down at the front) and the hip site worded as the guide's
"greatest protrusion of the buttocks". Source added: Navy Guide 4. The
categories table (essential, athletes...) is still unsourced.

## Follow-up on unverified claims (2026-12-11, owner approved)

Rechecking the list against the live text found the bcrypt rate already
consistent (10,000 a second on both pages) and no WebP percentage in any
article. Fixed: word counter LinkedIn row now 3,000 characters with "see more"
after about 210 (as the character counter says); password generator minimum
15 characters for a single-factor password (NIST SP 800-63B-4, the page's
source; was 12). Softened: US tipping "expected in practice" (was
"effectively obligatory"); leap seconds "some large providers, such as
Google, smear" (was "most systems"); flour "typically" 120 g a cup. "Net 30 -
usually calendar days" and the tip table note were already hedged. The rest
of the list stays as recorded above for the yearly review.
