// Canada take-home pay for the 2026 tax year (1 January to 31 December 2026):
// federal and provincial income tax, Canada Pension Plan (CPP and CPP2) and
// Employment Insurance (EI) for an employee in Ontario, British Columbia or
// Alberta. Shared by the Canada take-home pay calculator and
// tools/figures/canada-take-home-pay-calculator.mts.
//
// Sources, all for 2026 (checked 2026-12-10):
// - Federal bracket thresholds (58,523 / 117,045 / 181,440 / 258,482), basic
//   personal amount (16,452, falling to 14,829 between net income 181,440 and
//   258,482) and the Canada employment amount (1,501):
//   https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html
// - CPP 2026: maximum pensionable earnings 74,600, basic exemption 3,500,
//   employee rate 5.95%, maximum employee contribution 4,230.45:
//   https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html
// - EI 2026 (outside Quebec): maximum insurable earnings 68,900, employee rate
//   1.63%, maximum employee premium 1,123.07:
//   https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html
// - CRA T4127 Payroll Deductions Formulas, 122nd edition, effective
//   1 January 2026 (revision 26/05): the 14% lowest federal rate for 2026 and
//   the federal rates; CPP2 (second ceiling 85,000, rate 4%, maximum 416);
//   the base/first-additional CPP split (credit on 4.95/5.95 of the
//   contribution, deduction for 1/5.95 plus CPP2); Table 8.1 provincial rates
//   and thresholds; Table 8.2 provincial basic personal amounts (ON 12,989,
//   BC 13,216, AB 22,769); Ontario surtax (20% of basic Ontario tax over
//   5,818 plus 36% over 7,446), Ontario Health Premium, Ontario tax reduction
//   (basic amount 300); BC tax reduction (575, reduced by 3.56% of income
//   over 25,570):
//   https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jan/t4127-01-26e.pdf
//
// Method: the annual version of the T4127 formulas for an employee with
// only salary, claiming the basic personal amount (no other credits). Alberta's
// supplemental credit (factor K5P) is zero with only these credits, so it is
// not modelled. Quebec (own income tax, QPP and QPIP) and the other provinces
// and territories are left out: their low-income tax reductions on the tax
// return were not verified.

export const TAX_YEAR = 2026;

export type Province = "on" | "bc" | "ab";

export const PROVINCE_LABELS: Record<Province, string> = {
  on: "Ontario",
  bc: "British Columbia",
  ab: "Alberta",
};

/** One bracket: `rate` (percent) applies to taxable income above `from` up to the next bracket's `from`. */
export type Bracket = { from: number; rate: number };

export const FEDERAL_BRACKETS: Bracket[] = [
  { from: 0, rate: 14 },
  { from: 58523, rate: 20.5 },
  { from: 117045, rate: 26 },
  { from: 181440, rate: 29 },
  { from: 258482, rate: 33 },
];

/** Federal basic personal amount: full up to `from`, minimum from `to`, straight line between. */
export const FEDERAL_BPA = { max: 16452, min: 14829, from: 181440, to: 258482 } as const;
/** Canada employment amount (federal credit on employment income, up to this amount). */
export const CANADA_EMPLOYMENT_AMOUNT = 1501;

export const CPP = { maxPensionable: 74600, exemption: 3500, rate: 5.95, baseRate: 4.95, maxContribution: 4230.45 } as const;
export const CPP2 = { ceiling: 85000, rate: 4, maxContribution: 416 } as const;
export const EI = { maxInsurable: 68900, rate: 1.63, maxPremium: 1123.07 } as const;

export const PROVINCE_BRACKETS: Record<Province, Bracket[]> = {
  on: [
    { from: 0, rate: 5.05 },
    { from: 53891, rate: 9.15 },
    { from: 107785, rate: 11.16 },
    { from: 150000, rate: 12.16 },
    { from: 220000, rate: 13.16 },
  ],
  bc: [
    { from: 0, rate: 5.06 },
    { from: 50363, rate: 7.7 },
    { from: 100728, rate: 10.5 },
    { from: 115648, rate: 12.29 },
    { from: 140430, rate: 14.7 },
    { from: 190405, rate: 16.8 },
    { from: 265545, rate: 20.5 },
  ],
  ab: [
    { from: 0, rate: 8 },
    { from: 61200, rate: 10 },
    { from: 154259, rate: 12 },
    { from: 185111, rate: 13 },
    { from: 246813, rate: 14 },
    { from: 370220, rate: 15 },
  ],
};

export const PROVINCE_BPA: Record<Province, number> = { on: 12989, bc: 13216, ab: 22769 };

/** Ontario surtax: percent of basic Ontario tax above each threshold (the two add up). */
export const ON_SURTAX = [
  { over: 5818, rate: 20 },
  { over: 7446, rate: 36 },
] as const;
/** Ontario tax reduction basic amount (no dependants): reduction = 2 x 300 - (tax + surtax). */
export const ON_REDUCTION_BASIC = 300;
/** BC tax reduction: up to 575, reduced by 3.56% of income over 25,570 (zero from 41,722). */
export const BC_REDUCTION = { max: 575, from: 25570, rate: 3.56 } as const;

/** Tax on `income` by brackets (before credits). */
export function bracketTax(income: number, brackets: Bracket[]): number {
  let tax = 0;
  for (let i = 0; i < brackets.length; i++) {
    const lo = brackets[i].from;
    const hi = i + 1 < brackets.length ? brackets[i + 1].from : Infinity;
    tax += (Math.max(0, Math.min(income, hi) - lo) * brackets[i].rate) / 100;
  }
  return tax;
}

/** Rate (percent) of the bracket the next dollar of income falls in. */
export function bracketRateAt(income: number, brackets: Bracket[]): number {
  let rate = brackets[0].rate;
  for (const b of brackets) if (income >= b.from) rate = b.rate;
  return rate;
}

/** Federal basic personal amount for a net income. */
export function federalBpa(netIncome: number): number {
  const { max, min, from, to } = FEDERAL_BPA;
  if (netIncome <= from) return max;
  if (netIncome >= to) return min;
  return max - ((netIncome - from) * (max - min)) / (to - from);
}

/** Employee CPP (base plus first additional) on annual salary. */
export function cppContribution(gross: number): number {
  return (Math.max(0, Math.min(gross, CPP.maxPensionable) - CPP.exemption) * CPP.rate) / 100;
}

/** Employee CPP2 on salary between the first and second ceilings. */
export function cpp2Contribution(gross: number): number {
  return (Math.max(0, Math.min(gross, CPP2.ceiling) - CPP.maxPensionable) * CPP2.rate) / 100;
}

/** Employee EI premium on annual salary (outside Quebec). */
export function eiPremium(gross: number): number {
  return (Math.min(Math.max(gross, 0), EI.maxInsurable) * EI.rate) / 100;
}

/** Ontario Health Premium on taxable income. */
export function ontarioHealthPremium(income: number): number {
  if (income <= 20000) return 0;
  if (income <= 36000) return Math.min(300, 0.06 * (income - 20000));
  if (income <= 48000) return Math.min(450, 300 + 0.06 * (income - 36000));
  if (income <= 72000) return Math.min(600, 450 + 0.25 * (income - 48000));
  if (income <= 200000) return Math.min(750, 600 + 0.25 * (income - 72000));
  return Math.min(900, 750 + 0.25 * (income - 200000));
}

/** Ontario surtax on basic Ontario tax. */
export function ontarioSurtax(basicTax: number): number {
  return ON_SURTAX.reduce((s, t) => s + (Math.max(0, basicTax - t.over) * t.rate) / 100, 0);
}

export type CanadaInput = {
  /** Gross annual salary. */
  gross: number;
  province: Province;
  /** RRSP contributions for the year, taken through payroll (deducted from taxable income). */
  rrsp: number;
};

export type ProvincialParts = {
  /** Basic provincial tax after the basic personal amount and CPP/EI credits. */
  basic: number;
  /** Ontario only. */
  surtax: number;
  /** Ontario only. */
  healthPremium: number;
  /** Ontario or BC tax reduction. */
  reduction: number;
  /** basic + surtax + healthPremium - reduction. */
  total: number;
};

export type CanadaTakeHome = {
  gross: number;
  rrsp: number;
  cpp: number;
  cpp2: number;
  ei: number;
  /** Enhanced CPP (1/5.95 of the CPP contribution) plus CPP2: deducted from income. */
  cppDeduction: number;
  /** CPP base part (4.95/5.95 of the contribution): a tax credit. */
  cppBase: number;
  /** Gross - RRSP - enhanced CPP deduction. */
  taxableIncome: number;
  federalBpa: number;
  federalBeforeCredits: number;
  federalCredits: number;
  federalTax: number;
  provincial: ProvincialParts;
  provincialTax: number;
  /** Federal + provincial income tax. */
  incomeTax: number;
  /** cpp + cpp2 + ei. */
  payrollDeductions: number;
  /** Gross - RRSP - income tax - CPP - CPP2 - EI. */
  takeHome: number;
  /** (Income tax + CPP + CPP2 + EI) / gross, percent. */
  effectiveRate: number;
  /** Income tax on the next dollar of salary, percent. */
  marginalTax: number;
  /** Income tax + CPP + CPP2 + EI on the next dollar of salary, percent. */
  marginalTotal: number;
};

/** Why the inputs cannot be used, or null. */
export function canadaProblem(gross: number, rrsp: number): string | null {
  if (!Number.isFinite(gross) || gross < 0) return "Enter a salary of zero or more.";
  if (!Number.isFinite(rrsp) || rrsp < 0) return "The RRSP contribution must be zero or more.";
  if (rrsp > gross) return "The RRSP contribution cannot be more than your salary.";
  return null;
}

function provincialTax(province: Province, taxable: number, creditBase: number): ProvincialParts {
  const brackets = PROVINCE_BRACKETS[province];
  const low = brackets[0].rate / 100;
  const basic = Math.max(0, bracketTax(taxable, brackets) - low * (PROVINCE_BPA[province] + creditBase));
  let surtax = 0;
  let healthPremium = 0;
  let reduction = 0;
  if (province === "on") {
    surtax = ontarioSurtax(basic);
    healthPremium = ontarioHealthPremium(taxable);
    reduction = Math.max(0, Math.min(basic + surtax, 2 * ON_REDUCTION_BASIC - (basic + surtax)));
  } else if (province === "bc") {
    const cap = Math.max(0, BC_REDUCTION.max - (Math.max(0, taxable - BC_REDUCTION.from) * BC_REDUCTION.rate) / 100);
    reduction = Math.min(basic, cap);
  }
  return { basic, surtax, healthPremium, reduction, total: basic + surtax + healthPremium - reduction };
}

/** Everything except the marginal rates. */
function compute(input: CanadaInput) {
  const { gross, province, rrsp } = input;
  const cpp = cppContribution(gross);
  const cpp2 = cpp2Contribution(gross);
  const ei = eiPremium(gross);
  const cppBase = (cpp * CPP.baseRate) / CPP.rate;
  const cppDeduction = cpp - cppBase + cpp2;
  const taxableIncome = Math.max(0, gross - rrsp - cppDeduction);

  const bpa = federalBpa(taxableIncome);
  const federalBeforeCredits = bracketTax(taxableIncome, FEDERAL_BRACKETS);
  const fedLow = FEDERAL_BRACKETS[0].rate / 100;
  const federalCredits = fedLow * (bpa + cppBase + ei + Math.min(gross, CANADA_EMPLOYMENT_AMOUNT));
  const federalTax = Math.max(0, federalBeforeCredits - federalCredits);

  const provincial = provincialTax(province, taxableIncome, cppBase + ei);
  const incomeTax = federalTax + provincial.total;
  const payrollDeductions = cpp + cpp2 + ei;
  const takeHome = gross - rrsp - incomeTax - payrollDeductions;
  return {
    gross,
    rrsp,
    cpp,
    cpp2,
    ei,
    cppDeduction,
    cppBase,
    taxableIncome,
    federalBpa: bpa,
    federalBeforeCredits,
    federalCredits,
    federalTax,
    provincial,
    provincialTax: provincial.total,
    incomeTax,
    payrollDeductions,
    takeHome,
  };
}

export function canadaTakeHome(input: CanadaInput): CanadaTakeHome {
  const r = compute(input);
  // Marginal rates over the next dollar of salary, with the RRSP amount held
  // fixed. Every part is a straight line between thresholds, so a one-dollar
  // step gives the exact rate except within a dollar of a threshold.
  const next = compute({ ...input, gross: input.gross + 1 });
  const marginalTax = Math.max(0, next.incomeTax - r.incomeTax) * 100;
  const marginalTotal = (next.incomeTax + next.payrollDeductions - r.incomeTax - r.payrollDeductions) * 100;
  const effectiveRate = r.gross > 0 ? ((r.incomeTax + r.payrollDeductions) / r.gross) * 100 : 0;
  return { ...r, effectiveRate, marginalTax: round1(marginalTax), marginalTotal: round1(marginalTotal) };
}

const round1 = (x: number) => Math.round(x * 10) / 10;

// Shown on the page as the article's Sources section. Keep in step with the
// source notes at the top of this file when the rates are refreshed.
export const CANADA_TAX_SOURCES = {
  review: { checked: "2026-12-10", by: "2026-12-31", rates: "Canadian federal and provincial rates for the 2026 tax year" },
  note: "Federal and provincial income tax, CPP and EI figures for the 2026 tax year (1 January to 31 December 2026), checked 10 December 2026.",
  links: [
    {
      label: "Adjustment of personal income tax and benefit amounts (2026 brackets, basic personal amount, Canada employment amount)",
      publisher: "Canada Revenue Agency",
      url: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html",
    },
    {
      label: "CPP contribution rates, maximums and exemptions",
      publisher: "Canada Revenue Agency",
      url: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html",
    },
    {
      label: "EI premium rates and maximums",
      publisher: "Canada Revenue Agency",
      url: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html",
    },
    {
      label: "T4127 Payroll Deductions Formulas, 122nd edition, effective January 1, 2026 (provincial rates, CPP2, Ontario and BC rules)",
      publisher: "Canada Revenue Agency",
      url: "https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jan/t4127-01-26e.pdf",
    },
  ],
};
