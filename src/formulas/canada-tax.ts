// Canada take-home pay for the 2026 tax year (1 January to 31 December 2026):
// federal and provincial income tax, Canada Pension Plan (CPP and CPP2) and
// Employment Insurance (EI) for an employee in any province or territory except
// Quebec. Shared by the Canada take-home pay calculator and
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
//   (basic amount 300). BC figures corrected 2026-12-10 from the BC government
//   pages (BC Budget 2026): lowest rate 5.60% for 2026 (5.06% was the 2025
//   rate), BC tax reduction 690 for 2026 to 2030, reduced by 3.56% of net
//   income over 25,570, nil from 44,952:
//   https://www2.gov.bc.ca/gov/content/taxes/income-taxes/personal/tax-rates
//   https://www2.gov.bc.ca/gov/content/taxes/income-taxes/personal/credits/basic
//   T4127 (Jan 2026 edition, below) still had 5.06% and 575:
//   https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jan/t4127-01-26e.pdf
// - Manitoba, Saskatchewan, Nova Scotia, New Brunswick, Newfoundland and
//   Labrador, Prince Edward Island, Yukon, Northwest Territories and Nunavut
//   (added 2026-12-10): rates and thresholds from T4127 122nd edition Table
//   8.1 (2026), checked against T4127 124th edition (effective 1 January 2027,
//   revision 26/11) Table 8.22 "Rates ... for 2026", which holds the final
//   2026 values, and against the CRA's 2026 tax-return rates page. Two 2026
//   changes made after January appear only in the later sources and are used
//   here: Prince Edward Island's 20% bracket over 200,000 (124th edition
//   Table 8.22 and the CRA rates page) and the Newfoundland and Labrador basic
//   personal amount of 13,094 (124th edition "What's new" and Table 8.23; the
//   122nd edition had 11,188). Basic personal amounts from Table 8.2 / 8.23:
//   MB 15,780 (BPAMB formula: full to net income 200,000, zero from 400,000),
//   SK 20,381, NS 11,932 (flat: the 2026 edition removed the income-tested
//   BPANS formula), NB 13,664, NL 13,094, PE 15,000, NT 18,198, NU 19,659,
//   YT = the federal amount (BPAYT formula). Yukon also has a Canada
//   employment amount of 1,501 credited at 6.4% (Yukon factor K4P, Table 8.2
//   CEA column). The KP constants of each table were recomputed from the
//   rates and thresholds as a transcription check. Manitoba: thresholds
//   47,000 / 100,000 and BPA 15,780 are not indexed from 2025 (122nd edition
//   "What's new"; Manitoba Finance personal income tax page; Manitoba Budget
//   2026 has no bracket change). The CRA 2026 rates page shows 47,564 /
//   101,200 for Manitoba instead; both T4127 editions and the province say
//   47,000 / 100,000, which are used here.
//   https://www.gov.mb.ca/finance/personal/ptaxes.html
//   https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jan/t4127-01-27e.pdf
//   https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html
//
// Method: the annual version of the T4127 formulas for an employee with
// only salary, claiming the basic personal amount (no other credits). Alberta's
// supplemental credit (factor K5P) is zero with only these credits, so it is
// not modelled. For the nine provinces and territories added on 2026-12-10,
// T4127 applies no surtax, health premium or tax reduction: provincial tax is
// brackets minus credits at the lowest rate. Left out: low-income tax
// reductions and family benefits that some of them give only on the tax
// return (outside the payroll formulas), so tax at low salaries can be
// overstated there. Labour-sponsored funds credits (LCP) are not modelled.
// Quebec (own income tax, QPP and QPIP) is left out: its rules were not
// verified from Revenu Quebec.

export const TAX_YEAR = 2026;

export type Province = "on" | "bc" | "ab" | "mb" | "sk" | "ns" | "nb" | "nl" | "pe" | "yt" | "nt" | "nu";

export const PROVINCE_LABELS: Record<Province, string> = {
  on: "Ontario",
  bc: "British Columbia",
  ab: "Alberta",
  mb: "Manitoba",
  sk: "Saskatchewan",
  ns: "Nova Scotia",
  nb: "New Brunswick",
  nl: "Newfoundland and Labrador",
  pe: "Prince Edward Island",
  yt: "Yukon",
  nt: "Northwest Territories",
  nu: "Nunavut",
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
    { from: 0, rate: 5.6 },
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
  mb: [
    { from: 0, rate: 10.8 },
    { from: 47000, rate: 12.75 },
    { from: 100000, rate: 17.4 },
  ],
  sk: [
    { from: 0, rate: 10.5 },
    { from: 54532, rate: 12.5 },
    { from: 155805, rate: 14.5 },
  ],
  ns: [
    { from: 0, rate: 8.79 },
    { from: 30995, rate: 14.95 },
    { from: 61991, rate: 16.67 },
    { from: 97417, rate: 17.5 },
    { from: 157124, rate: 21 },
  ],
  nb: [
    { from: 0, rate: 9.4 },
    { from: 52333, rate: 14 },
    { from: 104666, rate: 16 },
    { from: 193861, rate: 19.5 },
  ],
  nl: [
    { from: 0, rate: 8.7 },
    { from: 44678, rate: 14.5 },
    { from: 89354, rate: 15.8 },
    { from: 159528, rate: 17.8 },
    { from: 223340, rate: 19.8 },
    { from: 285319, rate: 20.8 },
    { from: 570638, rate: 21.3 },
    { from: 1141275, rate: 21.8 },
  ],
  pe: [
    { from: 0, rate: 9.5 },
    { from: 33928, rate: 13.47 },
    { from: 65820, rate: 16.6 },
    { from: 106890, rate: 17.62 },
    { from: 142520, rate: 19 },
    { from: 200000, rate: 20 },
  ],
  yt: [
    { from: 0, rate: 6.4 },
    { from: 58523, rate: 9 },
    { from: 117045, rate: 10.9 },
    { from: 181440, rate: 12.8 },
    { from: 500000, rate: 15 },
  ],
  nt: [
    { from: 0, rate: 5.9 },
    { from: 53003, rate: 8.6 },
    { from: 106009, rate: 12.2 },
    { from: 172346, rate: 14.05 },
  ],
  nu: [
    { from: 0, rate: 4 },
    { from: 55801, rate: 7 },
    { from: 111602, rate: 9 },
    { from: 181439, rate: 11.5 },
  ],
};

/**
 * Provincial or territorial basic personal amount. For Manitoba and Yukon this
 * is the maximum: Manitoba's falls to zero between net income 200,000 and
 * 400,000 (MB_BPA) and Yukon's follows the federal amount (FEDERAL_BPA).
 * Use provincialBpa() for the amount at a given income.
 */
export const PROVINCE_BPA: Record<Province, number> = {
  on: 12989,
  bc: 13216,
  ab: 22769,
  mb: 15780,
  sk: 20381,
  ns: 11932,
  nb: 13664,
  nl: 13094,
  pe: 15000,
  yt: 16452,
  nt: 18198,
  nu: 19659,
};

/** Manitoba basic personal amount: full up to `from`, zero from `to`, straight line between. */
export const MB_BPA = { max: 15780, from: 200000, to: 400000 } as const;
/** Yukon Canada employment amount (credit at the lowest Yukon rate, up to this amount of employment income). */
export const YT_EMPLOYMENT_AMOUNT = 1501;

/** Ontario surtax: percent of basic Ontario tax above each threshold (the two add up). */
export const ON_SURTAX = [
  { over: 5818, rate: 20 },
  { over: 7446, rate: 36 },
] as const;
/** Ontario tax reduction basic amount (no dependants): reduction = 2 x 300 - (tax + surtax). */
export const ON_REDUCTION_BASIC = 300;
/** BC tax reduction: up to 690, reduced by 3.56% of income over 25,570 (zero from 44,952). */
export const BC_REDUCTION = { max: 690, from: 25570, rate: 3.56 } as const;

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

/** Provincial or territorial basic personal amount for a net income. */
export function provincialBpa(province: Province, netIncome: number): number {
  if (province === "yt") return federalBpa(netIncome);
  if (province === "mb") {
    const { max, from, to } = MB_BPA;
    if (netIncome <= from) return max;
    if (netIncome >= to) return 0;
    return max - ((netIncome - from) * max) / (to - from);
  }
  return PROVINCE_BPA[province];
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

function provincialTax(province: Province, taxable: number, creditBase: number, gross: number): ProvincialParts {
  const brackets = PROVINCE_BRACKETS[province];
  const low = brackets[0].rate / 100;
  // Yukon alone has its own Canada employment amount (T4127 factor K4P).
  const employment = province === "yt" ? Math.min(gross, YT_EMPLOYMENT_AMOUNT) : 0;
  const basic = Math.max(0, bracketTax(taxable, brackets) - low * (provincialBpa(province, taxable) + creditBase + employment));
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

  const provincial = provincialTax(province, taxableIncome, cppBase + ei, gross);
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
  review: { checked: "2026-12-10", by: "2026-12-31", rates: "Canadian federal and provincial rates for the 2026 tax year", years: ["2026"] },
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
    {
      label: "T4127 Payroll Deductions Formulas, 124th edition, Tables 8.22 and 8.23 (final 2026 provincial and territorial rates and amounts)",
      publisher: "Canada Revenue Agency",
      url: "https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jan/t4127-01-27e.pdf",
    },
    {
      label: "Tax rates and income brackets for 2026 (federal, provincial and territorial)",
      publisher: "Canada Revenue Agency",
      url: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html",
    },
  ],
};
