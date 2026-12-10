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

import type { FilingStatus } from "./us-tax.ts";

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
 * - "federalTaxable": federal taxable income, after the federal standard deduction (Iowa).
 */
export type StateBase = "wages" | "wagesBefore401k" | "federalTaxable";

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

function bracketTax(rule: BracketState, status: FilingStatus, base: number, agi: number): { tax: number; taxable: number } {
  const taxable = Math.max(0, base - rule.deduction[status]);
  const rows = rule.schedule[status];
  const rc = rule.recapture?.[status];
  let tax = rc ? nyTax(rows, rc, taxable, agi) : scheduleTax(rows, taxable);
  tax = Math.max(0, tax - (rule.credit?.[status] ?? 0));
  if (rule.surtax && taxable > rule.surtax.over) tax += (taxable - rule.surtax.over) * rule.surtax.rate;
  return { tax, taxable };
}

/** A year's state income tax on wages under a modeled rule. */
export function stateIncomeTax(rule: StateRule, i: StateTaxInput): StateTaxResult {
  if (rule.kind === "none") return { tax: 0, taxable: 0, marginalPct: 0 };
  if (rule.kind === "brackets") {
    const pick = (w: StateTaxInput) => (rule.base === "wages" ? w.incomeTaxWages : rule.base === "wagesBefore401k" ? w.ficaWages : w.federalTaxable);
    const now = bracketTax(rule, i.status, pick(i), i.incomeTaxWages);
    // Marginal rate measured over the next $100 of wages, which also catches
    // New York's recapture phase-in.
    const up = { ...i, incomeTaxWages: i.incomeTaxWages + 100, ficaWages: i.ficaWages + 100, federalTaxable: i.federalTaxable + 100 };
    const next = bracketTax(rule, i.status, pick(up), up.incomeTaxWages);
    return { tax: now.tax, taxable: now.taxable, marginalPct: Math.round((next.tax - now.tax) * 100) / 100 };
  }
  const base = rule.base === "wages" ? i.incomeTaxWages : rule.base === "wagesBefore401k" ? i.ficaWages : i.federalTaxable;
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
  ],
};
