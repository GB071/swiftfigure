// UK Capital Gains Tax for an individual, tax year 2026/27 (6 April 2026 to
// 5 April 2027). Used by the UK Capital Gains Tax Calculator and its figure
// script (tools/figures/uk-capital-gains-tax-calculator.mts).
//
// Sources (all fetched and checked 2026-12-10):
// - Rates for individuals from 6 April 2026: 18% on the part of taxable gains
//   that fits in the basic Income Tax band once added to taxable income, 24% on
//   the rest; higher and additional rate taxpayers pay 24%. Annual exempt
//   amount GBP 3,000 for 2026 to 2027; basic rate band GBP 37,700 for 2026 to 2027
//   (worked examples on the page: GBP 1,728 and GBP 10,842):
//   https://www.gov.uk/capital-gains-tax/rates
// - Annual exempt amount table (2026 to 2027: GBP 3,000 for individuals) and the
//   rates for 6 April 2026 onwards ("18% and 24% for individuals"); one set of
//   rates for all assets, so residential property is no longer taxed at a
//   different rate (page last updated 13 April 2026):
//   https://www.gov.uk/government/publications/rates-and-allowances-capital-gains-tax/capital-gains-tax-rates-and-annual-tax-free-allowances
// - Losses: same-year losses come off first; unused losses from earlier years
//   are only used while the gain is above the tax-free allowance and the rest
//   is carried forward. Deductible costs: fees, improvement costs (not normal
//   repairs), Stamp Duty Land Tax and VAT you cannot reclaim:
//   https://www.gov.uk/capital-gains-tax/losses
// - Reporting deadlines (60 days for UK residential property completed on or
//   after 27 October 2021; Self Assessment or real-time service otherwise) and
//   the GBP 50,000 proceeds reporting rule:
//   https://www.gov.uk/capital-gains-tax/reporting-and-paying-capital-gains-tax
//   https://www.gov.uk/capital-gains-tax/work-out-need-to-pay
// - Basic rate band extended by Gift Aid and relief-at-source pension
//   contributions (not modelled): HMRC manual CG21204
//   https://www.gov.uk/hmrc-internal-manuals/capital-gains-manual/cg21204
//
// Taxable income is income minus the Personal Allowance (gov.uk rates page).
// The basic rate band and the Personal Allowance taper come from uk-tax.ts,
// which holds the same 2026/27 figures (37,700 matches the CGT page above).
//
// Not modelled (stated in the article): Business Asset Disposal Relief and
// Investors' Relief, Private Residence Relief, trusts and personal
// representatives, non-residents, and a basic rate band extended by Gift Aid
// or pension contributions paid with relief at source.

import { BANDS, personalAllowance, TAX_YEAR_LABEL } from "./uk-tax.ts";

export const CGT_TAX_YEAR = TAX_YEAR_LABEL; // "2026/27"
export const ANNUAL_EXEMPT_AMOUNT = 3000;
/** Rates for individuals from 6 April 2026, percent. */
export const CGT_LOWER_RATE = 18;
export const CGT_HIGHER_RATE = 24;
/** Basic rate band on taxable income (the start of the rUK higher band). */
export const BASIC_RATE_BAND = BANDS.ruk[1].from; // 37,700

export const UK_CGT_SOURCES = {
  review: { checked: "2026-12-10", by: "2027-04-05", rates: "UK Capital Gains Tax rates for 2026/27 (6 April 2026 to 5 April 2027)" },
  note: "Capital Gains Tax rates, the tax-free allowance and the basic rate band for the 2026/27 tax year (6 April 2026 to 5 April 2027), checked 10 December 2026.",
  links: [
    { label: "Capital Gains Tax rates", publisher: "GOV.UK", url: "https://www.gov.uk/capital-gains-tax/rates" },
    {
      label: "Capital Gains Tax rates and allowances",
      publisher: "HM Revenue & Customs",
      url: "https://www.gov.uk/government/publications/rates-and-allowances-capital-gains-tax/capital-gains-tax-rates-and-annual-tax-free-allowances",
    },
    { label: "Capital Gains Tax: if you make a loss", publisher: "GOV.UK", url: "https://www.gov.uk/capital-gains-tax/losses" },
    { label: "Capital Gains Tax: what you pay it on", publisher: "GOV.UK", url: "https://www.gov.uk/capital-gains-tax/what-you-pay-it-on" },
    { label: "Capital Gains Tax: work out if you need to pay", publisher: "GOV.UK", url: "https://www.gov.uk/capital-gains-tax/work-out-need-to-pay" },
    { label: "Capital Gains Tax: market value", publisher: "GOV.UK", url: "https://www.gov.uk/capital-gains-tax/market-value" },
    {
      label: "CG21204: available basic rate band (Gift Aid and pension extensions)",
      publisher: "HMRC Capital Gains Manual",
      url: "https://www.gov.uk/hmrc-internal-manuals/capital-gains-manual/cg21204",
    },
    {
      label: "Reporting and paying Capital Gains Tax",
      publisher: "GOV.UK",
      url: "https://www.gov.uk/capital-gains-tax/reporting-and-paying-capital-gains-tax",
    },
  ],
} as const;

/** Taxable income: yearly income before tax minus the (tapered) Personal Allowance. */
export const taxableIncomeFrom = (income: number) => Math.max(0, income - personalAllowance(income));

export type CgtInput = {
  /** What you paid for the asset. */
  cost: number;
  /** What you sold it for. */
  proceeds: number;
  /** Yearly income before tax (salary, pension, rent and so on). */
  income: number;
  /** Buying and selling fees, improvement costs, SDLT. */
  costs: number;
  /** Unused losses from earlier tax years. */
  lossesBroughtForward: number;
};

export type Cgt = {
  /** Proceeds minus cost minus allowable costs (negative for a loss). */
  gain: number;
  /** Brought-forward losses used this year. */
  lossesUsed: number;
  /** Brought-forward losses left to carry to later years. */
  lossesLeft: number;
  /** Gain after brought-forward losses and the annual exempt amount. */
  taxableGain: number;
  taxableIncome: number;
  /** Basic rate band not used by income. */
  basicBandLeft: number;
  atLower: number;
  atHigher: number;
  taxAtLower: number;
  taxAtHigher: number;
  tax: number;
  /** Tax as a percentage of the gain (0 when there is no gain). */
  effectiveRate: number;
  /** What you keep: proceeds minus costs minus tax. */
  netProceeds: number;
};

/** CGT on a gain that is already worked out (used for the gain table). */
export function cgtOnGain(gain: number, income: number, lossesBroughtForward = 0) {
  const g = Math.max(0, gain);
  // Earlier losses only bring the gain down to the tax-free allowance.
  const lossesUsed = Math.min(Math.max(0, lossesBroughtForward), Math.max(0, g - ANNUAL_EXEMPT_AMOUNT));
  const taxableGain = Math.max(0, g - lossesUsed - ANNUAL_EXEMPT_AMOUNT);
  const taxableIncome = taxableIncomeFrom(income);
  const basicBandLeft = Math.max(0, BASIC_RATE_BAND - taxableIncome);
  const atLower = Math.min(taxableGain, basicBandLeft);
  const atHigher = taxableGain - atLower;
  const taxAtLower = (atLower * CGT_LOWER_RATE) / 100;
  const taxAtHigher = (atHigher * CGT_HIGHER_RATE) / 100;
  const tax = taxAtLower + taxAtHigher;
  return {
    lossesUsed,
    lossesLeft: Math.max(0, lossesBroughtForward) - lossesUsed,
    taxableGain,
    taxableIncome,
    basicBandLeft,
    atLower,
    atHigher,
    taxAtLower,
    taxAtHigher,
    tax,
    effectiveRate: g > 0 ? (tax / g) * 100 : 0,
  };
}

export function ukCgt(i: CgtInput): Cgt {
  const gain = i.proceeds - i.cost - i.costs;
  const r = cgtOnGain(gain, i.income, i.lossesBroughtForward);
  return { gain, ...r, netProceeds: i.proceeds - i.costs - r.tax };
}

/** Reason the inputs cannot be used, or null. */
export function cgtProblem(i: CgtInput): string | null {
  if (!(i.proceeds > 0)) return "Enter what you sold it for, above zero.";
  if (!(i.cost >= 0)) return "Enter what you paid, zero or more.";
  if (!(i.income >= 0)) return "Enter your yearly income, zero or more.";
  if (!(i.costs >= 0)) return "Enter costs of zero or more.";
  if (!(i.lossesBroughtForward >= 0)) return "Enter earlier losses of zero or more.";
  return null;
}
