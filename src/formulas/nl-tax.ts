// Netherlands net salary for the 2026 tax year (1 January to 31 December
// 2026), for an employee below the Dutch state pension (AOW) age: box 1
// income tax and national insurance contributions (one combined rate in the
// first bracket), the general tax credit (algemene heffingskorting) and the
// labour tax credit (arbeidskorting), plus the optional 30% ruling and the
// 8% holiday allowance. Shared by the Netherlands net salary calculator and
// tools/figures/netherlands-net-salary-calculator.mts.
//
// Sources, all checked 2026-12-10:
// - Box 1 rates 2026, below AOW age: 35.75% up to EUR 38,883 (8.10% tax plus
//   27.65% national insurance), 37.56% from 38,883 to 78,426, 49.50% above:
//   https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/boxen_en_tarieven/box_1/box_1
// - General tax credit 2026, below AOW age: EUR 3,115 up to income of 29,736,
//   then 3,115 - 6.398% x (income - 29,736), zero from 78,427:
//   https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/algemene_heffingskorting/tabel-algemene-heffingskorting-2026
// - Labour tax credit 2026, below AOW age: 8.324% of labour income up to
//   11,965; 996 + 31.009% above 11,965 up to 25,845; 5,300 + 1.950% above
//   25,845 up to 45,592; 5,685 - 6.510% above 45,592 up to 132,920; zero above:
//   https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/arbeidskorting/tabel-arbeidskorting-2026
// - 30% ruling (expat scheme) 2026: the employer may pay up to 30% of salary
//   (including the allowance) untaxed; salary threshold EUR 48,013, or 36,497
//   under 30 with a master's degree, both excluding the allowance; maximum
//   untaxed allowance EUR 78,600 (reached at a salary of 262,000):
//   https://www.belastingdienst.nl/wps/wcm/connect/en/individuals/content/coming-to-work-in-the-netherlands-30-percent-facility
// - Holiday allowance at least 8% of gross annual salary:
//   https://www.rijksoverheid.nl/onderwerpen/vakantiedagen-en-vakantiegeld/vraag-en-antwoord/hoe-hoog-is-mijn-vakantiegeld
//
// Simplifications (stated in the article): an annual calculation on salary
// only. Labour income and the income the general credit is based on are both
// taken to be the taxable salary. No box 2 or box 3 income, no deductions
// (mortgage interest, pension premiums), no other credits, no health
// insurance premium paid to the insurer. Credits are capped at the tax and
// contributions due; the rule that pays some unused credit out is not modelled.

export const NL_TAX_YEAR = 2026;

/** One bracket: `rate` (percent, tax plus national insurance) applies above `from` up to the next bracket's `from`. */
export type NlBracket = { from: number; rate: number };

export const NL_BRACKETS: NlBracket[] = [
  { from: 0, rate: 35.75 },
  { from: 38883, rate: 37.56 },
  { from: 78426, rate: 49.5 },
];

/** National insurance part of the first bracket's 35.75% (the rest, 8.10%, is income tax). */
export const NL_NI_RATE = 27.65;
export const NL_NI_CEILING = 38883;

/** General tax credit (algemene heffingskorting). */
export const NL_GENERAL_CREDIT = { max: 3115, phaseOutFrom: 29736, phaseOutRate: 6.398 } as const;

/**
 * Labour tax credit (arbeidskorting): above `from`, credit = base + rate% x (income - from).
 * The last row's rate is negative (the phase-out). Zero from `NL_LABOUR_CREDIT_END`.
 */
export const NL_LABOUR_CREDIT: { from: number; base: number; rate: number }[] = [
  { from: 0, base: 0, rate: 8.324 },
  { from: 11965, base: 996, rate: 31.009 },
  { from: 25845, base: 5300, rate: 1.95 },
  { from: 45592, base: 5685, rate: -6.51 },
];
export const NL_LABOUR_CREDIT_END = 132920;

export const NL_RULING = { pct: 30, maxAllowance: 78600, threshold: 48013, thresholdUnder30: 36497 } as const;

export const NL_HOLIDAY_PCT = 8;

export type NlBandTax = { rate: number; amount: number; tax: number };

/** Tax plus national insurance on taxable income, bracket by bracket. */
export function nlTaxByBracket(taxable: number): NlBandTax[] {
  return NL_BRACKETS.map((b, i) => {
    const hi = i + 1 < NL_BRACKETS.length ? NL_BRACKETS[i + 1].from : Infinity;
    const amount = Math.max(0, Math.min(taxable, hi) - b.from);
    return { rate: b.rate, amount, tax: (amount * b.rate) / 100 };
  });
}

export function generalCredit(income: number): number {
  const c = NL_GENERAL_CREDIT;
  return Math.max(0, c.max - (Math.max(0, income - c.phaseOutFrom) * c.phaseOutRate) / 100);
}

export function labourCredit(labourIncome: number): number {
  if (labourIncome <= 0 || labourIncome > NL_LABOUR_CREDIT_END) return 0;
  let row = NL_LABOUR_CREDIT[0];
  for (const r of NL_LABOUR_CREDIT) if (labourIncome > r.from) row = r;
  return Math.max(0, row.base + ((labourIncome - row.from) * row.rate) / 100);
}

export type NlInput = {
  /** The yearly gross salary as the user entered it. */
  salary: number;
  /** True if `salary` already includes the 8% holiday allowance; false adds 8% on top. */
  includesHoliday: boolean;
  /** Apply the 30% ruling (untaxed allowance). */
  ruling: boolean;
};

export type NlNetSalary = {
  /** Total gross pay for the year, holiday allowance included. */
  gross: number;
  /** Holiday allowance part of `gross` (8% of the base salary). */
  holiday: number;
  /** Untaxed 30% ruling allowance. */
  rulingAllowance: number;
  /** Gross minus the ruling allowance. */
  taxable: number;
  brackets: NlBandTax[];
  /** Tax plus national insurance before credits. */
  taxBeforeCredits: number;
  /** National insurance part of `taxBeforeCredits`. */
  nationalInsurance: number;
  /** Income tax part of `taxBeforeCredits`. */
  incomeTax: number;
  generalCredit: number;
  labourCredit: number;
  /** Credits actually used: never more than `taxBeforeCredits`. */
  creditsUsed: number;
  /** True when the credits are larger than the tax and are capped. */
  creditsCapped: boolean;
  /** Tax plus national insurance after credits. */
  taxAfterCredits: number;
  net: number;
  /** taxAfterCredits / gross, percent. */
  effectiveRate: number;
  /** Tax and national insurance on the next EUR 1 of gross pay, after credits, percent. */
  marginalRate: number;
  /** True when the ruling is on but the taxable salary is below the lower threshold. */
  belowRulingThreshold: boolean;
};

export function nlProblem(salary: number): string | null {
  if (!Number.isFinite(salary) || salary < 0) return "Enter a salary of zero or more.";
  return null;
}

function bracketRateAt(taxable: number): number {
  let rate = NL_BRACKETS[0].rate;
  for (const b of NL_BRACKETS) if (taxable >= b.from) rate = b.rate;
  return rate;
}

/** How much the two credits fall (positive) or rise (negative) per extra EUR 1 of taxable income, percent. */
function creditSlopeLoss(taxable: number): number {
  const g = NL_GENERAL_CREDIT;
  let loss = taxable >= g.phaseOutFrom && taxable < g.phaseOutFrom + (g.max * 100) / g.phaseOutRate ? g.phaseOutRate : 0;
  if (taxable < NL_LABOUR_CREDIT_END) {
    let row = NL_LABOUR_CREDIT[0];
    for (const r of NL_LABOUR_CREDIT) if (taxable >= r.from) row = r;
    loss -= row.rate;
  }
  return loss;
}

export function nlNetSalary(input: NlInput): NlNetSalary {
  const { salary, includesHoliday, ruling } = input;
  const h = NL_HOLIDAY_PCT / 100;
  const gross = includesHoliday ? salary : salary * (1 + h);
  const holiday = includesHoliday ? (salary * h) / (1 + h) : salary * h;
  const rulingAllowance = ruling ? Math.min((gross * NL_RULING.pct) / 100, NL_RULING.maxAllowance) : 0;
  const taxable = gross - rulingAllowance;

  const brackets = nlTaxByBracket(taxable);
  const taxBeforeCredits = brackets.reduce((s, b) => s + b.tax, 0);
  const nationalInsurance = (Math.min(taxable, NL_NI_CEILING) * NL_NI_RATE) / 100;
  const incomeTax = taxBeforeCredits - nationalInsurance;
  const gc = generalCredit(taxable);
  const lc = labourCredit(taxable);
  const creditsCapped = gc + lc > taxBeforeCredits;
  const creditsUsed = Math.min(gc + lc, taxBeforeCredits);
  const taxAfterCredits = taxBeforeCredits - creditsUsed;
  const net = gross - taxAfterCredits;

  // Marginal rate per extra EUR 1 of gross pay. Below the allowance cap the
  // ruling leaves 70 cents of each extra euro taxable.
  let marginalRate = 0;
  if (!creditsCapped && taxable > 0) {
    const share = ruling && (gross * NL_RULING.pct) / 100 < NL_RULING.maxAllowance ? 1 - NL_RULING.pct / 100 : 1;
    marginalRate = (bracketRateAt(taxable) + creditSlopeLoss(taxable)) * share;
  }

  return {
    gross,
    holiday,
    rulingAllowance,
    taxable,
    brackets,
    taxBeforeCredits,
    nationalInsurance,
    incomeTax,
    generalCredit: gc,
    labourCredit: lc,
    creditsUsed,
    creditsCapped,
    taxAfterCredits,
    net,
    effectiveRate: gross > 0 ? (taxAfterCredits / gross) * 100 : 0,
    marginalRate,
    belowRulingThreshold: ruling && taxable < NL_RULING.thresholdUnder30,
  };
}

// Shown on the page as the article's Sources section. Keep in step with the
// source notes at the top of this file when the rates are refreshed.
export const NL_TAX_SOURCES = {
  review: { checked: "2026-12-10", by: "2026-12-31", rates: "Dutch tax rates for the 2026 tax year", years: ["2026"] },
  note: "Dutch box 1 rates, tax credits and 30% ruling figures for the 2026 tax year (1 January to 31 December 2026), and the statutory holiday allowance, checked 10 December 2026.",
  links: [
    { label: "Box 1: uitleg en tarieven (box 1 rates)", publisher: "Belastingdienst", url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/boxen_en_tarieven/box_1/box_1" },
    { label: "Tabel algemene heffingskorting 2026 (general tax credit)", publisher: "Belastingdienst", url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/algemene_heffingskorting/tabel-algemene-heffingskorting-2026" },
    { label: "Tabel arbeidskorting 2026 (labour tax credit)", publisher: "Belastingdienst", url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/arbeidskorting/tabel-arbeidskorting-2026" },
    { label: "Can I apply for the Expat Scheme (30% facility)?", publisher: "Belastingdienst", url: "https://www.belastingdienst.nl/wps/wcm/connect/en/individuals/content/coming-to-work-in-the-netherlands-30-percent-facility" },
    { label: "Hoe hoog is mijn vakantiegeld? (holiday allowance)", publisher: "Rijksoverheid", url: "https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/vakantiedagen-en-vakantiegeld/hoe-hoog-is-mijn-vakantiegeld" },
  ],
};
