// State income tax on wages for the US paycheck calculator, tax year 2026
// (the same year as the federal tables in us-tax.ts). Stage 1 covers the
// states with no tax on wages and the flat-rate states whose 2026 rate and
// deductions could be confirmed on the state's own revenue site. Stage 2 adds
// bracket states, biggest first, once their 2026 schedules are published.
// Every other state returns null and the calculator falls back to a flat rate
// the user enters. State payroll taxes (SDI, paid family leave) are not
// included yet.
//
// Sources, all checked 2026-12-10:
// No tax on wages
// - Alaska: individual income tax repealed in 1980 (Tax Division annual report)
//   https://www.tax.alaska.gov/programs/programs/reports/AnnualReport.aspx?Year=2023
// - Florida: "The State of Florida does not have a personal income tax."
//   https://floridarevenue.com/taxes/compliance/Pages/violations.aspx
// - Nevada: "does not impose a state income tax on individuals"
//   https://tax.nv.gov/about-nevada-department-of-taxation/income-tax-in-nevada/
// - New Hampshire: never taxed wages; the Interest and Dividends Tax is repealed
//   for taxable periods beginning after 2024
//   https://www.revenue.nh.gov/resource-center/frequently-asked-questions/interest-dividends-tax-frequently-asked-questions
// - South Dakota: "does not impose a state income tax"
//   https://dor.sd.gov/individuals/taxes/
// - Tennessee: the Hall income tax (investment income only) repealed from 2021
//   https://www.tn.gov/revenue/taxes/hall-income-tax.html
// - Texas: "Texans pay federal income taxes but not state or local income taxes"
//   (Comptroller, A Field Guide to the Taxes of Texas, December 2025)
//   https://comptroller.texas.gov/transparency/revenue/docs/96-1774.pdf
// - Washington: "does not currently have an individual income tax" (a 9.9% tax
//   on income over $1 million starts in 2028; capital gains tax is separate)
//   https://dor.wa.gov/taxes-rates/income-tax
// - Wyoming: "does not possess an individual or corporate income tax"
//   https://www.wyo.gov/about-wyoming
// Flat rate
// - Georgia 4.99% (HB 463, from 1 January 2026); standard deduction $15,000
//   single and head of household, $30,000 married filing jointly; personal
//   exemptions for self and spouse eliminated from 2024.
//   https://dor.georgia.gov/taxes/important-tax-updates
//   https://gov.georgia.gov/press-releases/2026-05-11/gov-kemp-signs-legislation-lowering-taxes-and-supporting-economic-growth
// - Illinois 4.95% of net income; exemption allowance $2,925 per exemption for
//   2026, not allowed when federal AGI exceeds $500,000 (joint) or $250,000.
//   https://tax.illinois.gov/research/taxrates/income.html
//   https://tax.illinois.gov/questionsandanswers/answer.851.html
// - Iowa 3.8% for 2026 on taxable income; the starting point is federal
//   taxable income (tax years from 2023). Personal exemption credit $40, one
//   for single, two for joint and head of household (2025 instructions, the
//   latest published).
//   https://revenue.iowa.gov/press-release/2025-10-21/idr-announces-2026-individual-income-tax-and-interest-rates
//   https://revenue.iowa.gov/taxes/tax-guidance/individual-income-tax/1040-expanded-instructions/conformity-irc
//   https://revenue.iowa.gov/taxes/tax-guidance/individual-income-tax/1040-expanded-instructions/exemption-credits
// - Kentucky 3.5% for 2026; standard deduction $3,360 (one per joint return).
//   https://revenue.ky.gov/Forms/2026%20Withholding%20Formula.pdf
//   https://revenue.ky.gov/News/Pages/Kentucky-DOR-Announces-2026-Standard-Deduction.aspx
// - Michigan 4.25% for 2026; personal exemption $5,900 per person (one for
//   single and head of household, two for joint; dependent and special
//   exemptions not modeled). 401(k) and cafeteria plan deductions follow the
//   federal rules, so the base is wages after them. From the 2026 Michigan
//   Income Tax Withholding Guide (Form 446, Rev. 02-26), saved from
//   michigan.gov by the owner on 2026-12-10 (michigan.gov refuses automated
//   fetches): "Withholding Rate: 4.25% Personal Exemption Amount: $5,900".
//   https://www.michigan.gov/taxes/business-taxes/withholding
// - North Carolina 3.99% for tax years after 2025; standard deduction $12,750
//   single, $25,500 married filing jointly, $19,125 head of household.
//   https://www.ncdor.gov/taxes-forms/individual-income-tax/tax-rate-schedules
//   https://www.ncdor.gov/taxes-forms/individual-income-tax/filing-topics/north-carolina-standard-deduction-or-north-carolina-itemized-deductions
//   https://www.ncdor.gov/income-tax-withholding-tables-and-instructions-employers/open (NC-30 for 2026)
// - Pennsylvania 3.07%; no standard deduction or personal exemption; employee
//   retirement plan contributions are taxable compensation; Section 125 health
//   deductions are not, to the extent excluded federally.
//   https://www.pa.gov/en/agencies/revenue/resources/tax-types-and-information/personal-income-tax.html
//   https://www.pa.gov/agencies/revenue/forms-and-publications/pa-personal-income-tax-guide/gross-compensation
// Brackets
// - California 2026 rate schedules X, Y and Z (1% to 12.3%), standard deduction
//   $5,900 single, $11,800 joint and head of household, personal exemption
//   credit $158 single and head of household, $316 joint (FTB Tax News,
//   October 2026, "2026 Indexing"). Behavioral Health Services Tax: 1% of
//   taxable income over $1,000,000 (2025 Form 540 booklet, line 62; the
//   threshold is fixed in law, not indexed). Not modeled: the exemption credit
//   phase-out for high incomes (2025: federal AGI over $252,203 single,
//   $504,411 joint, $378,310 head of household, $6 per exemption per $2,500);
//   FTB publishes the 2026 threshold in late December. California does not
//   follow the federal HSA exclusion, so HSA payroll contributions entered
//   under Section 125 are slightly under-taxed here.
//   https://www.ftb.ca.gov/about-ftb/newsroom/tax-news/2026/10.html
//   https://www.ftb.ca.gov/forms/2025/2025-540-booklet.html
// - New York State 2026 tax rates (3.9% to 10.9%), standard deduction $8,000
//   single, $16,050 joint, $11,200 head of household, no exemption for the
//   filer or spouse, and the tax computation worksheets (benefit recapture)
//   for New York AGI over $107,650: all from the 2026 Form IT-2105
//   instructions, pages 3 to 6 and 10. New York City and Yonkers tax are not
//   included (enter them as a local rate).
//   https://www.tax.ny.gov/pdf/2026/inc/it2105i_2026.pdf
// - Ohio 2026 (checked 2026-12-10): no tax on Ohio taxable nonbusiness income
//   up to $26,050; above it $332 plus 2.75% of the excess (H.B. 96; the 2026
//   IT 1040 instructions, page 22, with the worked example of $68,050 giving
//   $1,487). Ohio income starts from federal AGI. Personal exemption per
//   person by modified AGI: $2,400 up to $40,000, $2,150 to $80,000, $1,900
//   to $499,999, none from $500,000 (page 9 and line 4). Exemption credit $20
//   per exemption when MAGI less exemptions is under $30,000 (Schedule of
//   Credits, line 8). Ohio has no head of household status, so it is treated
//   as single with one exemption. The source is the Department of Taxation's
//   2026 booklet marked DRAFT (the statute site, codes.ohio.gov, refused the
//   fetch); recheck against the final booklet in January 2027. Not modeled:
//   the joint filing credit (5% to 20% of tax, at most $650, only when both
//   spouses have $500 or more of qualifying income), dependent exemptions,
//   other credits, and school district and municipal income taxes (local).
//   https://dam.assets.ohio.gov/image/upload/tax.ohio.gov/forms/DRAFTS/2026/it1040-booklet-draft.pdf
// - New Jersey (checked 2026-12-10): rate schedules for 2020 and after, not
//   indexed: Table A (single) 1.4% to 10.75%, Table B (joint, head of
//   household) 1.4% to 10.75%. Regular exemption $1,000 for the filer and
//   $1,000 for a spouse on a joint return; no standard deduction. No tax when
//   gross income for the year is at or below the filing threshold ($10,000
//   single, $20,000 joint and head of household); withholding is refunded.
//   New Jersey taxes Section 125 cafeteria plan salary reductions (health
//   premiums, FSA) but follows the federal exclusion for 401(k) deferrals
//   (TB-39(R); the Wages page). Not modeled: dependent, age and other
//   exemptions, and credits.
//   https://www.nj.gov/treasury/taxation/pdf/current/njtaxratesch.pdf
//   https://www.nj.gov/treasury/taxation/njit13.shtml
//   https://nj.gov/treasury/taxation/njit23.shtml
//   https://www.nj.gov/treasury/taxation/njit5.shtml
//   https://nj.gov/treasury/taxation/pdf/pubs/tb/tb39r.pdf
// - Virginia (checked 2026-12-10): 2% to $3,000, 3% to $5,000, 5% to $17,000,
//   5.75% above, the same for every filing status (Code of Virginia
//   58.1-320). Standard deduction $8,750 single, $17,500 married for taxable
//   years 2025 and 2026 (58.1-322.03, and Virginia Tax: "remains at $8,750
//   ... for Tax Year 2026"); $930 per personal exemption (filer and spouse).
//   Virginia has no head of household status; such filers use the single
//   deduction. Virginia income starts from federal AGI. Not modeled: the
//   spouse tax adjustment for two-earner couples, the low-income credit,
//   dependent, age and blind exemptions.
//   https://law.lis.virginia.gov/vacode/title58.1/chapter3/section58.1-320/
//   https://law.lis.virginia.gov/vacode/title58.1/chapter3/section58.1-322.03/
//   https://tax.virginia.gov/news/new-virginia-tax-laws
// - Minnesota (checked 2026-12-10): 2026 brackets 5.35%, 6.8%, 7.85%, 9.85%
//   (single from $33,310, $109,430, $203,150; joint from $48,700, $193,480,
//   $337,930; head of household from $41,010, $164,800, $270,060), standard
//   deduction $15,300 single, $30,600 joint, $23,000 head of household, no
//   personal exemption (Tax Year 2026 Inflation-Adjusted Amounts and the 2026
//   desk reference chart). The standard deduction is reduced by 3% of
//   federal AGI over $244,400 up to $337,800 plus 10% above it, at most 80%
//   of the deduction (Minnesota Statutes 290.0123, subd. 5, thresholds as
//   indexed for 2026; the separate 80% rule above $1,107,750 gives the same
//   result). Minnesota starts from federal AGI. Not modeled: the marriage
//   credit, dependent exemptions, the child and working family credits.
//   https://www.revenue.state.mn.us/sites/default/files/2025-12/inflation-adjusted-amounts-2026.pdf
//   https://www.revenue.state.mn.us/sites/default/files/2026-10/tax-year-2026-tax-professional-desk-reference-chart-final.pdf
//   https://www.revisor.mn.gov/statutes/cite/290.0123
// - Massachusetts 5.00% on wages; 4% surtax for tax year 2026 on income over
//   $1,107,750 (Tax Rates page, updated December 30, 2025). Personal
//   exemption $4,400 single or married filing separately, $6,800 head of
//   household, $8,800 married filing jointly (Personal Income Tax Exemptions,
//   updated October 30, 2026). Deduction for the employee's own Social
//   Security and Medicare tax, at most $2,000 per person; joint filers cannot
//   combine amounts (only this paycheck's earner is counted here). 401(k)
//   elective deferrals (not Roth) and cafeteria plan benefits are excluded as
//   they are federally. The owner saved these mass.gov pages on 2026-12-10
//   (mass.gov refuses automated fetches). Not modeled: No Tax Status and the
//   Limited Income Tax Credit at very low incomes, dependent, age and
//   blindness exemptions.
//   https://www.mass.gov/info-details/massachusetts-tax-rates
//   https://www.mass.gov/info-details/massachusetts-personal-income-tax-exemptions
//   https://www.mass.gov/info-details/massachusetts-social-security-fica-and-medicare-deduction
//   https://www.mass.gov/info-details/tax-treatment-of-non-government-pensions-in-massachusetts
//   https://www.mass.gov/guides/massachusetts-employee-fringe-benefits
// Looked at and skipped on 2026-12-10, left on the "enter your rate" fallback:
// - Arizona: 2.5%, but its standard deduction is indexed (A.R.S. 43-1041,
//   $15,750 single base) and the 2026 amount could not be read on azdor.gov,
//   which refuses automated fetches.
// - Maryland: the 2026 standard deduction is indexed; the Comptroller gives
//   $3,400 for withholding but no 2026 amount for joint and head of household
//   filers was found (Tax-General 10-217 rounds each down to $50).
// - Colorado: Department of Revenue lists rates only to 2025 (4.4%); the 2026
//   rate can still be cut by the TABOR temporary reduction, so it is not
//   confirmed.

import { MEDICARE_RATE, SOCIAL_SECURITY_RATE, SOCIAL_SECURITY_WAGE_BASE, type FilingStatus } from "./us-tax.ts";

export const STATE_NAMES = {
  AL: "Alabama",
  AK: "Alaska",
  AZ: "Arizona",
  AR: "Arkansas",
  CA: "California",
  CO: "Colorado",
  CT: "Connecticut",
  DE: "Delaware",
  DC: "District of Columbia",
  FL: "Florida",
  GA: "Georgia",
  HI: "Hawaii",
  ID: "Idaho",
  IL: "Illinois",
  IN: "Indiana",
  IA: "Iowa",
  KS: "Kansas",
  KY: "Kentucky",
  LA: "Louisiana",
  ME: "Maine",
  MD: "Maryland",
  MA: "Massachusetts",
  MI: "Michigan",
  MN: "Minnesota",
  MS: "Mississippi",
  MO: "Missouri",
  MT: "Montana",
  NE: "Nebraska",
  NV: "Nevada",
  NH: "New Hampshire",
  NJ: "New Jersey",
  NM: "New Mexico",
  NY: "New York",
  NC: "North Carolina",
  ND: "North Dakota",
  OH: "Ohio",
  OK: "Oklahoma",
  OR: "Oregon",
  PA: "Pennsylvania",
  RI: "Rhode Island",
  SC: "South Carolina",
  SD: "South Dakota",
  TN: "Tennessee",
  TX: "Texas",
  UT: "Utah",
  VT: "Vermont",
  VA: "Virginia",
  WA: "Washington",
  WV: "West Virginia",
  WI: "Wisconsin",
  WY: "Wyoming",
} as const;

export type StateCode = keyof typeof STATE_NAMES;

export const STATE_CODES = Object.keys(STATE_NAMES) as StateCode[];

/**
 * What a flat state taxes:
 * - "wages": wages after 401(k) and Section 125 deductions (federal AGI from wages);
 * - "wagesBefore401k": wages after Section 125 deductions only (Pennsylvania taxes 401(k) contributions);
 * - "wagesBefore125": wages after 401(k) deductions only (New Jersey taxes Section 125 deductions);
 * - "federalTaxable": federal taxable income, after the federal standard deduction (Iowa).
 */
export type StateBase = "wages" | "wagesBefore401k" | "wagesBefore125" | "federalTaxable";

export type FlatState = {
  kind: "flat";
  /** Rate as a fraction. */
  rate: number;
  base: StateBase;
  /** Standard deduction plus personal exemptions for the filer (and spouse), by status. */
  deduction: Record<FilingStatus, number>;
  /** The deduction is lost when federal AGI is above this (Illinois exemption). */
  deductionAgiLimit?: Record<FilingStatus, number>;
  /** Personal credit taken off the tax, by status (Iowa). */
  credit?: Record<FilingStatus, number>;
  /** Plain-words summary shown under the selector. */
  summary: string;
};

/** One row of a published rate schedule: over this amount, tax is base + rate x (income - over). */
export type ScheduleRow = readonly [over: number, base: number, rate: number];

export type BracketState = {
  kind: "brackets";
  base: StateBase;
  /** Standard deduction plus personal exemptions for the filer (and spouse), by status. */
  deduction: Record<FilingStatus, number>;
  /** Rate schedule by status, rows in rising order, the first starting at 0. */
  schedule: Record<FilingStatus, readonly ScheduleRow[]>;
  /** Personal credit taken off the tax, never below zero (California exemption credit). */
  credit?: Record<FilingStatus, number>;
  /** The credit is only allowed while taxable income is below this (Ohio exemption credit). */
  creditTaxableBelow?: number;
  /**
   * Personal exemptions whose value depends on AGI (Ohio): `count` per status,
   * `byAgi` rows [AGI up to and including, amount per exemption] in rising order.
   */
  exemptions?: { count: Record<FilingStatus, number>; byAgi: readonly (readonly [agiUpTo: number, amount: number])[] };
  /**
   * Standard deduction reduced at high AGI (Minnesota): by `rate` of AGI over
   * `from` up to `to`, plus `rateAbove` of AGI over `to`, at most `maxShare` of the deduction.
   */
  deductionPhaseout?: { from: number; to: number; rate: number; rateAbove: number; maxShare: number };
  /** No tax at all when the income base is at or below this (New Jersey filing threshold). */
  noTaxAtOrBelow?: Record<FilingStatus, number>;
  /**
   * Deduction for the earner's own Social Security and Medicare tax, up to this
   * amount (Massachusetts, $2,000 per person; only this paycheck's earner).
   */
  ficaDeductionMax?: number;
  /** Extra rate on taxable income over a threshold (California Behavioral Health Services Tax). */
  surtax?: { over: number; rate: number };
  /** New York's tax computation worksheets for high incomes. */
  recapture?: Record<FilingStatus, NyRecapture>;
  summary: string;
};

/**
 * New York's benefit recapture (IT-2105-I 2026, tax computation worksheets).
 * Above `agiFrom` of New York AGI the lower brackets are phased out: first up
 * to `firstRate` on all taxable income (while taxable income is at most
 * `firstUpTo`, fully once AGI reaches `firstFullAt`), then for each higher
 * band a recapture base plus an incremental benefit phased in over $50,000 of
 * AGI. Above `flatAbove` of AGI the whole of taxable income is taxed at `flatRate`.
 */
export type NyRecapture = {
  agiFrom: number;
  firstUpTo: number;
  firstRate: number;
  firstFullAt: number;
  bands: readonly { over: number; base: number; benefit: number }[];
  flatAbove: number;
  flatRate: number;
};

export type StateRule = { kind: "none" } | FlatState | BracketState;

const NONE: StateRule = { kind: "none" };

const NY_BANDS_COMMON = { agiFrom: 107650, firstFullAt: 157650, flatAbove: 25000000, flatRate: 0.109 };

/**
 * A rate schedule from published bracket starts and rates, for states that
 * publish brackets rather than base amounts: each row's base is the tax on
 * all the lower brackets.
 */
export function scheduleFromRates(brackets: readonly (readonly [over: number, rate: number])[]): ScheduleRow[] {
  const rows: ScheduleRow[] = [];
  let base = 0;
  brackets.forEach(([over, rate], i) => {
    if (i > 0) {
      const [prevOver, prevRate] = brackets[i - 1];
      base += (over - prevOver) * prevRate;
    }
    rows.push([over, base, rate]);
  });
  return rows;
}

const NJ_TABLE_A = scheduleFromRates([
  [0, 0.014],
  [20000, 0.0175],
  [35000, 0.035],
  [40000, 0.05525],
  [75000, 0.0637],
  [500000, 0.0897],
  [1000000, 0.1075],
]);
const NJ_TABLE_B = scheduleFromRates([
  [0, 0.014],
  [20000, 0.0175],
  [50000, 0.0245],
  [70000, 0.035],
  [80000, 0.05525],
  [150000, 0.0637],
  [500000, 0.0897],
  [1000000, 0.1075],
]);
const MA_SCHEDULE = scheduleFromRates([[0, 0.05]]);
const VA_SCHEDULE = scheduleFromRates([
  [0, 0.02],
  [3000, 0.03],
  [5000, 0.05],
  [17000, 0.0575],
]);
const OH_SCHEDULE: readonly ScheduleRow[] = [
  [0, 0, 0],
  [26050, 332, 0.0275],
];

/** Stage 1 states, tax year 2026. A state missing here is not modeled yet. */
export const STATE_RULES: Partial<Record<StateCode, StateRule>> = {
  AK: NONE,
  FL: NONE,
  NV: NONE,
  NH: NONE,
  SD: NONE,
  TN: NONE,
  TX: NONE,
  WA: NONE,
  WY: NONE,
  GA: {
    kind: "flat",
    rate: 0.0499,
    base: "wages",
    deduction: { single: 15000, mfj: 30000, hoh: 15000 },
    summary: "4.99% of wages after a $15,000 standard deduction ($30,000 married filing jointly).",
  },
  IL: {
    kind: "flat",
    rate: 0.0495,
    base: "wages",
    deduction: { single: 2925, mfj: 5850, hoh: 2925 },
    deductionAgiLimit: { single: 250000, mfj: 500000, hoh: 250000 },
    summary:
      "4.95% of wages after a $2,925 exemption per person ($5,850 married filing jointly); no exemption above $250,000 of income ($500,000 joint).",
  },
  IA: {
    kind: "flat",
    rate: 0.038,
    base: "federalTaxable",
    deduction: { single: 0, mfj: 0, hoh: 0 },
    credit: { single: 40, mfj: 80, hoh: 80 },
    summary: "3.8% of federal taxable income, less a $40 personal credit ($80 married filing jointly or head of household).",
  },
  KY: {
    kind: "flat",
    rate: 0.035,
    base: "wages",
    deduction: { single: 3360, mfj: 3360, hoh: 3360 },
    summary: "3.5% of wages after a $3,360 standard deduction (one per return).",
  },
  MI: {
    kind: "flat",
    rate: 0.0425,
    base: "wages",
    deduction: { single: 5900, mfj: 11800, hoh: 5900 },
    summary: "4.25% of wages after a $5,900 personal exemption per person ($11,800 married filing jointly). City income tax, such as Detroit's, goes under More options.",
  },
  NC: {
    kind: "flat",
    rate: 0.0399,
    base: "wages",
    deduction: { single: 12750, mfj: 25500, hoh: 19125 },
    summary: "3.99% of wages after a standard deduction of $12,750 ($25,500 married filing jointly, $19,125 head of household).",
  },
  CA: {
    kind: "brackets",
    base: "wages",
    deduction: { single: 5900, mfj: 11800, hoh: 11800 },
    schedule: {
      single: [
        [0, 0, 0.01],
        [11456, 114.56, 0.02],
        [27157, 428.58, 0.04],
        [42861, 1056.74, 0.06],
        [59498, 2054.96, 0.08],
        [75197, 3310.88, 0.093],
        [384109, 32039.7, 0.103],
        [460927, 39951.95, 0.113],
        [768213, 74675.27, 0.123],
      ],
      mfj: [
        [0, 0, 0.01],
        [22912, 229.12, 0.02],
        [54314, 857.16, 0.04],
        [85722, 2113.48, 0.06],
        [118996, 4109.92, 0.08],
        [150394, 6621.76, 0.093],
        [768218, 64079.39, 0.103],
        [921854, 79903.9, 0.113],
        [1536426, 149350.54, 0.123],
      ],
      hoh: [
        [0, 0, 0.01],
        [22927, 229.27, 0.02],
        [54316, 857.05, 0.04],
        [70018, 1485.13, 0.06],
        [86654, 2483.29, 0.08],
        [102356, 3739.45, 0.093],
        [522385, 42802.15, 0.103],
        [626864, 53563.49, 0.113],
        [1044771, 100786.98, 0.123],
      ],
    },
    credit: { single: 158, mfj: 316, hoh: 158 },
    surtax: { over: 1000000, rate: 0.01 },
    summary:
      "Brackets from 1% to 12.3% after a $5,900 standard deduction ($11,800 joint or head of household), less a $158 exemption credit ($316 joint), plus 1% on taxable income over $1 million. The exemption credit's phase-out at high incomes is not included.",
  },
  NY: {
    kind: "brackets",
    base: "wages",
    deduction: { single: 8000, mfj: 16050, hoh: 11200 },
    schedule: {
      single: [
        [0, 0, 0.039],
        [8500, 332, 0.044],
        [11700, 473, 0.0515],
        [13900, 586, 0.054],
        [80650, 4191, 0.059],
        [215400, 12141, 0.0685],
        [1077550, 71198, 0.0965],
        [5000000, 449714, 0.103],
        [25000000, 2509714, 0.109],
      ],
      mfj: [
        [0, 0, 0.039],
        [17150, 669, 0.044],
        [23600, 953, 0.0515],
        [27900, 1174, 0.054],
        [161550, 8391, 0.059],
        [323200, 17928, 0.0685],
        [2155350, 143430, 0.0965],
        [5000000, 417939, 0.103],
        [25000000, 2477939, 0.109],
      ],
      hoh: [
        [0, 0, 0.039],
        [12800, 499, 0.044],
        [17650, 712, 0.0515],
        [20900, 879, 0.054],
        [107650, 5564, 0.059],
        [269300, 15101, 0.0685],
        [1616450, 107381, 0.0965],
        [5000000, 433894, 0.103],
        [25000000, 2493894, 0.109],
      ],
    },
    recapture: {
      single: {
        ...NY_BANDS_COMMON,
        firstUpTo: 215400,
        firstRate: 0.059,
        bands: [
          { over: 215400, base: 567, benefit: 2047 },
          { over: 1077550, base: 2614, benefit: 30172 },
          { over: 5000000, base: 32786, benefit: 32500 },
        ],
      },
      mfj: {
        ...NY_BANDS_COMMON,
        firstUpTo: 161550,
        firstRate: 0.054,
        bands: [
          { over: 161550, base: 333, benefit: 807 },
          { over: 323200, base: 1140, benefit: 3071 },
          { over: 2155350, base: 4211, benefit: 60350 },
          { over: 5000000, base: 64561, benefit: 32500 },
        ],
      },
      hoh: {
        ...NY_BANDS_COMMON,
        firstUpTo: 269300,
        firstRate: 0.059,
        bands: [
          { over: 269300, base: 787, benefit: 2559 },
          { over: 1616450, base: 3346, benefit: 45260 },
          { over: 5000000, base: 48606, benefit: 32500 },
        ],
      },
    },
    summary:
      "New York State brackets from 3.9% to 10.9% after an $8,000 standard deduction ($16,050 joint, $11,200 head of household). Above $107,650 of income the lower brackets are phased out. New York City or Yonkers tax goes under More options.",
  },
  PA: {
    kind: "flat",
    rate: 0.0307,
    base: "wagesBefore401k",
    deduction: { single: 0, mfj: 0, hoh: 0 },
    summary: "3.07% of wages with no deduction. 401(k) contributions are taxed; Section 125 health deductions are not.",
  },
  OH: {
    kind: "brackets",
    base: "wages",
    deduction: { single: 0, mfj: 0, hoh: 0 },
    // Ohio exemption amounts by modified AGI ("$80,001 - $499,999": $1,900;
    // "$500,000 or greater": $0).
    exemptions: {
      count: { single: 1, mfj: 2, hoh: 1 },
      byAgi: [
        [40000, 2400],
        [80000, 2150],
        [499999.99, 1900],
        [Infinity, 0],
      ],
    },
    schedule: { single: OH_SCHEDULE, mfj: OH_SCHEDULE, hoh: OH_SCHEDULE },
    credit: { single: 20, mfj: 40, hoh: 20 },
    creditTaxableBelow: 30000,
    summary:
      "No tax on the first $26,050 of taxable income; above that $332 plus 2.75% of the excess, after a personal exemption of $1,900 to $2,400 per person depending on income (none from $500,000). The joint filing credit for two-earner couples is not included. City and school district income tax goes under More options.",
  },
  NJ: {
    kind: "brackets",
    base: "wagesBefore125",
    deduction: { single: 1000, mfj: 2000, hoh: 1000 },
    schedule: { single: NJ_TABLE_A, mfj: NJ_TABLE_B, hoh: NJ_TABLE_B },
    noTaxAtOrBelow: { single: 10000, mfj: 20000, hoh: 20000 },
    summary:
      "Brackets from 1.4% to 10.75% after a $1,000 exemption per person ($2,000 married filing jointly). Section 125 health deductions are taxed; 401(k) contributions are not. No tax if income is $10,000 or less ($20,000 joint or head of household).",
  },
  MA: {
    kind: "brackets",
    base: "wages",
    deduction: { single: 4400, mfj: 8800, hoh: 6800 },
    ficaDeductionMax: 2000,
    schedule: { single: MA_SCHEDULE, mfj: MA_SCHEDULE, hoh: MA_SCHEDULE },
    surtax: { over: 1107750, rate: 0.04 },
    summary:
      "5% of wages after a personal exemption of $4,400 ($8,800 married filing jointly, $6,800 head of household) and up to $2,000 of your Social Security and Medicare tax, plus 4% on taxable income over $1,107,750.",
  },
  VA: {
    kind: "brackets",
    base: "wages",
    deduction: { single: 8750 + 930, mfj: 17500 + 2 * 930, hoh: 8750 + 930 },
    schedule: { single: VA_SCHEDULE, mfj: VA_SCHEDULE, hoh: VA_SCHEDULE },
    summary:
      "2% to 5.75% (5.75% above $17,000 of taxable income) after an $8,750 standard deduction ($17,500 married filing jointly) and a $930 exemption per person.",
  },
  MN: {
    kind: "brackets",
    base: "wages",
    deduction: { single: 15300, mfj: 30600, hoh: 23000 },
    deductionPhaseout: { from: 244400, to: 337800, rate: 0.03, rateAbove: 0.1, maxShare: 0.8 },
    schedule: {
      single: scheduleFromRates([
        [0, 0.0535],
        [33310, 0.068],
        [109430, 0.0785],
        [203150, 0.0985],
      ]),
      mfj: scheduleFromRates([
        [0, 0.0535],
        [48700, 0.068],
        [193480, 0.0785],
        [337930, 0.0985],
      ]),
      hoh: scheduleFromRates([
        [0, 0.0535],
        [41010, 0.068],
        [164800, 0.0785],
        [270060, 0.0985],
      ]),
    },
    summary:
      "Brackets from 5.35% to 9.85% after a $15,300 standard deduction ($30,600 joint, $23,000 head of household), which shrinks once income passes $244,400.",
  },
};

/** The modeled rule for a state, or null when the user has to enter a rate. */
export function stateRule(code: StateCode | "" | undefined): StateRule | null {
  return code ? (STATE_RULES[code] ?? null) : null;
}

export type StateTaxInput = {
  status: FilingStatus;
  /** Wages after 401(k) and Section 125 deductions. */
  incomeTaxWages: number;
  /** Wages after Section 125 deductions only. */
  ficaWages: number;
  /** Gross wages before any pre-tax deduction. */
  grossWages: number;
  /** Federal taxable income (after the federal standard deduction). */
  federalTaxable: number;
};

export type StateTaxResult = {
  tax: number;
  /** Income the rate applies to, after the state deduction. */
  taxable: number;
  /** Rate on the next dollar of gross pay, %. */
  marginalPct: number;
};

/** Tax from a published rate schedule. */
export function scheduleTax(rows: readonly ScheduleRow[], income: number): number {
  if (income <= 0) return 0;
  let row = rows[0];
  for (const r of rows) if (income > r[0]) row = r;
  return row[1] + row[2] * (income - row[0]);
}

/** New York State tax, with the IT-2105-I tax computation worksheets above $107,650 of AGI. */
export function nyTax(rows: readonly ScheduleRow[], rc: NyRecapture, taxable: number, agi: number): number {
  const table = scheduleTax(rows, taxable);
  if (agi <= rc.agiFrom) return table;
  if (agi > rc.flatAbove) return taxable * rc.flatRate;
  // The worksheets round the phase-in fraction to four decimal places.
  const phase = (excess: number) => Math.round((Math.min(Math.max(excess, 0), 50000) / 50000) * 10000) / 10000;
  if (taxable <= rc.firstUpTo) {
    const flat = taxable * rc.firstRate;
    if (agi >= rc.firstFullAt) return flat;
    return table + (flat - table) * phase(agi - rc.agiFrom);
  }
  let band = rc.bands[0];
  for (const b of rc.bands) if (taxable > b.over) band = b;
  return table + band.base + band.benefit * phase(agi - band.over);
}

/** The state's own deduction after any high-income phase-out, plus AGI-based exemptions. */
function bracketDeduction(rule: BracketState, status: FilingStatus, agi: number): number {
  let deduction = rule.deduction[status];
  const po = rule.deductionPhaseout;
  if (po && agi > po.from) {
    const cut = po.rate * (Math.min(agi, po.to) - po.from) + po.rateAbove * Math.max(0, agi - po.to);
    deduction -= Math.min(cut, po.maxShare * deduction);
  }
  const ex = rule.exemptions;
  if (ex) {
    const row = ex.byAgi.find(([upTo]) => agi <= upTo);
    deduction += ex.count[status] * (row ? row[1] : 0);
  }
  return deduction;
}

/** Social Security and Medicare tax on these wages (W-2 boxes 4 and 6, without the additional 0.9%). */
function ficaPaid(ficaWages: number): number {
  return Math.min(ficaWages, SOCIAL_SECURITY_WAGE_BASE) * SOCIAL_SECURITY_RATE + ficaWages * MEDICARE_RATE;
}

function bracketTax(rule: BracketState, status: FilingStatus, base: number, agi: number, ficaWages: number): { tax: number; taxable: number } {
  const fica = rule.ficaDeductionMax === undefined ? 0 : Math.min(rule.ficaDeductionMax, ficaPaid(ficaWages));
  const taxable = Math.max(0, base - bracketDeduction(rule, status, agi) - fica);
  if (rule.noTaxAtOrBelow && base <= rule.noTaxAtOrBelow[status]) return { tax: 0, taxable };
  const rows = rule.schedule[status];
  const rc = rule.recapture?.[status];
  let tax = rc ? nyTax(rows, rc, taxable, agi) : scheduleTax(rows, taxable);
  const creditAllowed = rule.creditTaxableBelow === undefined || taxable < rule.creditTaxableBelow;
  tax = Math.max(0, tax - (creditAllowed ? (rule.credit?.[status] ?? 0) : 0));
  if (rule.surtax && taxable > rule.surtax.over) tax += (taxable - rule.surtax.over) * rule.surtax.rate;
  return { tax, taxable };
}

/** The income a state rule starts from. */
function stateBase(base: StateBase, i: StateTaxInput): number {
  if (base === "wages") return i.incomeTaxWages;
  if (base === "wagesBefore401k") return i.ficaWages;
  // Gross less the 401(k) deferral (wages for income tax plus the Section 125 deductions).
  if (base === "wagesBefore125") return i.incomeTaxWages + (i.grossWages - i.ficaWages);
  return i.federalTaxable;
}

/** A year's state income tax on wages under a modeled rule. */
export function stateIncomeTax(rule: StateRule, i: StateTaxInput): StateTaxResult {
  if (rule.kind === "none") return { tax: 0, taxable: 0, marginalPct: 0 };
  if (rule.kind === "brackets") {
    const now = bracketTax(rule, i.status, stateBase(rule.base, i), i.incomeTaxWages, i.ficaWages);
    // Marginal rate measured over the next $100 of wages, which also catches
    // New York's recapture phase-in and the deduction phase-outs.
    const up = {
      ...i,
      incomeTaxWages: i.incomeTaxWages + 100,
      ficaWages: i.ficaWages + 100,
      grossWages: i.grossWages + 100,
      federalTaxable: i.federalTaxable + 100,
    };
    const next = bracketTax(rule, i.status, stateBase(rule.base, up), up.incomeTaxWages, up.ficaWages);
    return { tax: now.tax, taxable: now.taxable, marginalPct: Math.round((next.tax - now.tax) * 100) / 100 };
  }
  const base = stateBase(rule.base, i);
  const limit = rule.deductionAgiLimit?.[i.status];
  const deduction = limit !== undefined && i.incomeTaxWages > limit ? 0 : rule.deduction[i.status];
  const taxable = Math.max(0, base - deduction);
  const credit = rule.credit?.[i.status] ?? 0;
  const tax = Math.max(0, taxable * rule.rate - credit);
  return { tax, taxable, marginalPct: tax > 0 ? rule.rate * 100 : 0 };
}

// Added to the federal sources on the paycheck page. Keep in step with the
// notes at the top of this file.
export const STATE_TAX_SOURCES = {
  review: { checked: "2026-12-10", by: "2026-12-31" },
  note: "State income tax rules for the 2026 tax year, checked 10 December 2026.",
  links: [
    { label: "Income tax in Nevada", publisher: "Nevada Department of Taxation", url: "https://tax.nv.gov/about-nevada-department-of-taxation/income-tax-in-nevada/" },
    { label: "Report tax violations (no personal income tax)", publisher: "Florida Department of Revenue", url: "https://floridarevenue.com/taxes/compliance/Pages/violations.aspx" },
    { label: "Taxes for individuals", publisher: "South Dakota Department of Revenue", url: "https://dor.sd.gov/individuals/taxes/" },
    { label: "Hall income tax (repealed from 2021)", publisher: "Tennessee Department of Revenue", url: "https://www.tn.gov/revenue/taxes/hall-income-tax.html" },
    {
      label: "Interest and Dividends Tax FAQ (repealed after 2024)",
      publisher: "New Hampshire Department of Revenue Administration",
      url: "https://www.revenue.nh.gov/resource-center/frequently-asked-questions/interest-dividends-tax-frequently-asked-questions",
    },
    { label: "A Field Guide to the Taxes of Texas (December 2025)", publisher: "Texas Comptroller", url: "https://comptroller.texas.gov/transparency/revenue/docs/96-1774.pdf" },
    { label: "Income tax", publisher: "Washington Department of Revenue", url: "https://dor.wa.gov/taxes-rates/income-tax" },
    { label: "About Wyoming", publisher: "State of Wyoming", url: "https://www.wyo.gov/about-wyoming" },
    { label: "Tax Division annual report (income tax history)", publisher: "Alaska Department of Revenue", url: "https://www.tax.alaska.gov/programs/programs/reports/AnnualReport.aspx?Year=2023" },
    { label: "Important tax updates (2026 rate and standard deduction)", publisher: "Georgia Department of Revenue", url: "https://dor.georgia.gov/taxes/important-tax-updates" },
    { label: "Tax News, October 2026: 2026 indexing (rate schedules, deductions, credits)", publisher: "California Franchise Tax Board", url: "https://www.ftb.ca.gov/about-ftb/newsroom/tax-news/2026/10.html" },
    { label: "2025 Form 540 booklet (exemption credits, Behavioral Health Services Tax)", publisher: "California Franchise Tax Board", url: "https://www.ftb.ca.gov/forms/2025/2025-540-booklet.html" },
    {
      label: "Instructions for Form IT-2105 (2026): tax rates, standard deductions, tax computation worksheets",
      publisher: "New York State Department of Taxation and Finance",
      url: "https://www.tax.ny.gov/pdf/2026/inc/it2105i_2026.pdf",
    },
    { label: "Income tax rates", publisher: "Illinois Department of Revenue", url: "https://tax.illinois.gov/research/taxrates/income.html" },
    { label: "What is the Illinois personal exemption allowance?", publisher: "Illinois Department of Revenue", url: "https://tax.illinois.gov/questionsandanswers/answer.851.html" },
    {
      label: "IDR announces 2026 individual income tax and interest rates",
      publisher: "Iowa Department of Revenue",
      url: "https://revenue.iowa.gov/press-release/2025-10-21/idr-announces-2026-individual-income-tax-and-interest-rates",
    },
    {
      label: "IA 1040 expanded instructions: exemption credits",
      publisher: "Iowa Department of Revenue",
      url: "https://revenue.iowa.gov/taxes/tax-guidance/individual-income-tax/1040-expanded-instructions/exemption-credits",
    },
    { label: "2026 Kentucky withholding tax formula", publisher: "Kentucky Department of Revenue", url: "https://revenue.ky.gov/Forms/2026%20Withholding%20Formula.pdf" },
    { label: "Tax rates", publisher: "Massachusetts Department of Revenue", url: "https://www.mass.gov/info-details/massachusetts-tax-rates" },
    { label: "Personal income tax exemptions", publisher: "Massachusetts Department of Revenue", url: "https://www.mass.gov/info-details/massachusetts-personal-income-tax-exemptions" },
    { label: "Social Security (FICA) and Medicare deduction", publisher: "Massachusetts Department of Revenue", url: "https://www.mass.gov/info-details/massachusetts-social-security-fica-and-medicare-deduction" },
    { label: "Withholding (2026 Michigan Income Tax Withholding Guide, Form 446)", publisher: "Michigan Department of Treasury", url: "https://www.michigan.gov/taxes/business-taxes/withholding" },
    { label: "Tax rate schedules", publisher: "North Carolina Department of Revenue", url: "https://www.ncdor.gov/taxes-forms/individual-income-tax/tax-rate-schedules" },
    {
      label: "North Carolina standard deduction",
      publisher: "North Carolina Department of Revenue",
      url: "https://www.ncdor.gov/taxes-forms/individual-income-tax/filing-topics/north-carolina-standard-deduction-or-north-carolina-itemized-deductions",
    },
    {
      label: "Personal income tax",
      publisher: "Pennsylvania Department of Revenue",
      url: "https://www.pa.gov/en/agencies/revenue/resources/tax-types-and-information/personal-income-tax.html",
    },
    {
      label: "PA personal income tax guide: gross compensation",
      publisher: "Pennsylvania Department of Revenue",
      url: "https://www.pa.gov/agencies/revenue/forms-and-publications/pa-personal-income-tax-guide/gross-compensation",
    },
    {
      label: "2026 IT 1040 instructions (draft): tax brackets, exemptions, credits",
      publisher: "Ohio Department of Taxation",
      url: "https://dam.assets.ohio.gov/image/upload/tax.ohio.gov/forms/DRAFTS/2026/it1040-booklet-draft.pdf",
    },
    { label: "Tax rate schedules (2020 and after)", publisher: "New Jersey Division of Taxation", url: "https://www.nj.gov/treasury/taxation/pdf/current/njtaxratesch.pdf" },
    { label: "Exemptions and deductions", publisher: "New Jersey Division of Taxation", url: "https://www.nj.gov/treasury/taxation/njit13.shtml" },
    { label: "Who must file (filing thresholds)", publisher: "New Jersey Division of Taxation", url: "https://nj.gov/treasury/taxation/njit23.shtml" },
    { label: "Wages (401(k) contributions)", publisher: "New Jersey Division of Taxation", url: "https://www.nj.gov/treasury/taxation/njit5.shtml" },
    { label: "TB-39(R): Cafeteria plans", publisher: "New Jersey Division of Taxation", url: "https://nj.gov/treasury/taxation/pdf/pubs/tb/tb39r.pdf" },
    { label: "Code of Virginia 58.1-320: tax rates", publisher: "Virginia General Assembly", url: "https://law.lis.virginia.gov/vacode/title58.1/chapter3/section58.1-320/" },
    {
      label: "Code of Virginia 58.1-322.03: standard deduction and exemptions",
      publisher: "Virginia General Assembly",
      url: "https://law.lis.virginia.gov/vacode/title58.1/chapter3/section58.1-322.03/",
    },
    { label: "New Virginia tax laws (2026 standard deduction)", publisher: "Virginia Department of Taxation", url: "https://tax.virginia.gov/news/new-virginia-tax-laws" },
    {
      label: "Tax year 2026 inflation-adjusted amounts (brackets, standard deduction, phase-out thresholds)",
      publisher: "Minnesota Department of Revenue",
      url: "https://www.revenue.state.mn.us/sites/default/files/2025-12/inflation-adjusted-amounts-2026.pdf",
    },
    {
      label: "Tax year 2026 tax professional desk reference chart",
      publisher: "Minnesota Department of Revenue",
      url: "https://www.revenue.state.mn.us/sites/default/files/2026-10/tax-year-2026-tax-professional-desk-reference-chart-final.pdf",
    },
    { label: "Minnesota Statutes 290.0123: standard deduction", publisher: "Minnesota Revisor of Statutes", url: "https://www.revisor.mn.gov/statutes/cite/290.0123" },
  ],
};
