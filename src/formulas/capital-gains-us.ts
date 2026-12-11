// US federal capital gains tax on one sale, tax year 2026. Shared by
// src/calculators/financial/capital-gains-tax-calculator.tsx and
// tools/figures/capital-gains-tax-calculator.mts.
//
// Federal only: state income tax on gains is not included.
//
// Sources (checked 2026-12-10):
// - 0% / 15% / 20% breakpoints for 2026 ("maximum zero rate amount" and
//   "maximum 15 percent rate amount"): Rev. Proc. 2025-32, section 4.03,
//   https://www.irs.gov/pub/irs-drop/rp-25-32.pdf
// - Holding period (more than one year = long-term), short-term gains taxed
//   as ordinary income, the 28% / 25% special cases and the $3,000 loss limit:
//   IRS Topic 409, https://www.irs.gov/taxtopics/tc409
// - Net Investment Income Tax, 3.8% of the lesser of net investment income or
//   MAGI over $250,000 (married filing jointly) / $200,000 (single, head of
//   household): IRS Topic 559, https://www.irs.gov/taxtopics/tc559
// - Ordinary brackets and standard deductions for 2026 are imported from
//   src/formulas/us-tax.ts (Rev. Proc. 2025-32 sections 4.01 and 4.14).
//
// The long-term calculation follows the IRS Qualified Dividends and Capital
// Gain Tax Worksheet: the gain sits on top of ordinary taxable income, each
// slice is taxed at 0%, 15% or 20%, and the result is never more than the
// regular tax on all the income.

import { BRACKETS, STANDARD_DEDUCTION, TAX_YEAR, federalIncomeTax, type Bracket, type FilingStatus } from "./us-tax.ts";

export { TAX_YEAR, STANDARD_DEDUCTION, type FilingStatus };

/** Top of the 0% band and of the 15% band (taxable income), 2026, Rev. Proc. 2025-32 s. 4.03. */
export const LT_BREAKPOINTS: Record<FilingStatus, { zeroTop: number; fifteenTop: number }> = {
  single: { zeroTop: 49450, fifteenTop: 545500 },
  mfj: { zeroTop: 98900, fifteenTop: 613700 },
  hoh: { zeroTop: 66200, fifteenTop: 579600 },
};

/** Long-term rates as brackets on taxable income, built from the breakpoints. */
export function longTermBrackets(status: FilingStatus): Bracket[] {
  const b = LT_BREAKPOINTS[status];
  return [
    { from: 0, rate: 0 },
    { from: b.zeroTop, rate: 0.15 },
    { from: b.fifteenTop, rate: 0.2 },
  ];
}

export const NIIT_RATE = 0.038;
/** MAGI thresholds for the Net Investment Income Tax (IRS Topic 559). */
export const NIIT_THRESHOLD: Record<FilingStatus, number> = {
  single: 200000,
  mfj: 250000,
  hoh: 200000,
};

export type CgtInput = {
  /** What you paid, including buying costs (cost basis). */
  cost: number;
  /** What you received, after selling costs. */
  sale: number;
  /** Held more than one year. */
  longTerm: boolean;
  status: FilingStatus;
  /** Other income for the year (wages etc.) before deductions. */
  otherIncome: number;
  /** Itemized deductions; the larger of this and the standard deduction is used. */
  itemized?: number;
  /** Add the 3.8% Net Investment Income Tax. */
  niit?: boolean;
};

/** One slice of the gain: `amount` of it taxed at `rate`. */
export type GainSlice = { rate: number; from: number; to: number; amount: number; tax: number };

export type CgtResult = {
  gain: number;
  deduction: number;
  /** Ordinary taxable income without the gain. */
  ordinaryTaxable: number;
  /** Taxable income including the gain. */
  totalTaxable: number;
  /** Federal income tax caused by the gain. */
  incomeTax: number;
  /** Net Investment Income Tax on the gain (0 when not included). */
  niit: number;
  /** MAGI used for the NIIT: other income plus the gain. */
  magi: number;
  tax: number;
  /** Tax as % of the gain; null when there is no gain. */
  effectiveRate: number | null;
  /** Sale price minus the tax. */
  afterTax: number;
  /** How the gain is spread across the rate bands. */
  slices: GainSlice[];
  /** True when the regular-tax cap in the worksheet applied (long-term only). */
  regularTaxCap: boolean;
};

export function cgtProblem(i: CgtInput): string | null {
  const vals = [i.cost, i.sale, i.otherIncome, i.itemized ?? 0];
  if (vals.some((v) => !Number.isFinite(v))) return "Enter numbers only.";
  if (i.cost < 0) return "The purchase price cannot be negative.";
  if (i.sale < 0) return "The sale price cannot be negative.";
  if (i.otherIncome < 0) return "Other income cannot be negative.";
  if ((i.itemized ?? 0) < 0) return "Itemized deductions cannot be negative.";
  return null;
}

/** Split taxable income from `lo` to `hi` across brackets. */
export function slicesBetween(lo: number, hi: number, brackets: Bracket[]): GainSlice[] {
  const out: GainSlice[] = [];
  for (let k = 0; k < brackets.length; k++) {
    const from = Math.max(lo, brackets[k].from);
    const to = Math.min(hi, k + 1 < brackets.length ? brackets[k + 1].from : Infinity);
    if (to > from) out.push({ rate: brackets[k].rate, from, to, amount: to - from, tax: (to - from) * brackets[k].rate });
  }
  return out;
}

export function capitalGainsTax(i: CgtInput): CgtResult {
  const gain = i.sale - i.cost;
  const deduction = Math.max(STANDARD_DEDUCTION[i.status], i.itemized ?? 0);
  const ordinaryTaxable = Math.max(0, i.otherIncome - deduction);
  const positiveGain = Math.max(0, gain);
  // A deduction larger than the other income also shelters part of the gain.
  const totalTaxable = Math.max(0, i.otherIncome + positiveGain - deduction);
  const ordinaryTax = federalIncomeTax(ordinaryTaxable, i.status);
  const regularTotal = federalIncomeTax(totalTaxable, i.status);

  let slices: GainSlice[];
  let incomeTax: number;
  let regularTaxCap = false;
  if (!i.longTerm) {
    slices = slicesBetween(ordinaryTaxable, totalTaxable, BRACKETS[i.status]);
    incomeTax = regularTotal - ordinaryTax;
  } else {
    const ltSlices = slicesBetween(ordinaryTaxable, totalTaxable, longTermBrackets(i.status));
    const ltTax = ltSlices.reduce((s, x) => s + x.tax, 0);
    if (ordinaryTax + ltTax > regularTotal) {
      regularTaxCap = true;
      slices = slicesBetween(ordinaryTaxable, totalTaxable, BRACKETS[i.status]);
      incomeTax = regularTotal - ordinaryTax;
    } else {
      slices = ltSlices;
      incomeTax = ltTax;
    }
  }

  const magi = i.otherIncome + positiveGain;
  const niit = i.niit ? NIIT_RATE * Math.min(positiveGain, Math.max(0, magi - NIIT_THRESHOLD[i.status])) : 0;
  const tax = incomeTax + niit;
  return {
    gain,
    deduction,
    ordinaryTaxable,
    totalTaxable,
    incomeTax,
    niit,
    magi,
    tax,
    effectiveRate: positiveGain > 0 ? (tax / positiveGain) * 100 : null,
    afterTax: i.sale - tax,
    slices,
    regularTaxCap,
  };
}

export const CGT_SOURCES = {
  review: { checked: "2026-12-10", by: "2026-12-31", rates: "US federal tax rates for the 2026 tax year", years: ["2026"] },
  note: `US federal rates for tax year ${TAX_YEAR}, checked 10 December 2026. State income tax on capital gains is not included.`,
  links: [
    { label: "Revenue Procedure 2025-32 (2026 brackets, standard deductions and capital gains breakpoints)", publisher: "IRS", url: "https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" },
    { label: "Topic no. 409, Capital gains and losses", publisher: "IRS", url: "https://www.irs.gov/taxtopics/tc409" },
    { label: "Topic no. 559, Net investment income tax", publisher: "IRS", url: "https://www.irs.gov/taxtopics/tc559" },
  ],
};
