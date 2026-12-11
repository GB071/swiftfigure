// Australian take-home pay for the 2026-27 income year (1 July 2026 to
// 30 June 2027), for an Australian resident employee who claims the tax-free
// threshold from one employer. Shared by the Australia take-home pay
// calculator and tools/figures/australia-take-home-pay-calculator.mts.
//
// Sources, all on ato.gov.au, checked 2026-12-10 against the pages themselves
// (the owner saved each page as a PDF; ato.gov.au refuses automated fetches).
// When refreshing each July, open the pages in a browser:
// - Resident tax rates 2026-27: nil to 18,200; 15c per $1 over 18,200 to
//   45,000; 4,020 + 30c over 45,000 to 135,000; 31,020 + 37c over 135,000 to
//   190,000; 51,370 + 45c over 190,000. Rates exclude the 2% Medicare levy.
//   The 16% rate (2025-26) falls to 15% from 1 July 2026 (and 14% from 1 July
//   2027): the cumulative figures 4,020 / 31,020 / 51,370 follow from 15%.
//   https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents
//   https://www.ato.gov.au/about-ato/new-legislation/in-detail/individuals/personal-income-tax-new-tax-cuts-for-every-australian-taxpayer
// - Low income tax offset: $700 up to 37,500; minus 5c per $1 over 37,500 to
//   45,000 (= $325); then $325 minus 1.5c per $1 over 45,000, nil from 66,667.
//   Non-refundable (cannot reduce tax below zero or reduce the Medicare levy).
//   https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/tax-offsets/low-income-tax-offset
// - Medicare levy 2% of taxable income. Low-income reduction for singles: no
//   levy at or below 28,011, full levy above 35,013. These are the 2025-26
//   thresholds; the ATO had not published 2026-27 ones on 2026-12-10. Between
//   the thresholds the levy is 10% of income above the lower threshold, the
//   straight line that meets the full 2% at the upper threshold
//   (35,013 = 28,011 x 1.25).
//   https://www.ato.gov.au/individuals-and-families/medicare-and-private-health-insurance/medicare-levy/medicare-levy-reduction/medicare-levy-reduction-for-low-income-earners
// - Medicare levy surcharge 2026-27, singles: base tier up to 105,000 (0%),
//   tier 1 to 123,000 (1%), tier 2 to 164,000 (1.25%), tier 3 above (1.5%),
//   charged on the whole income for people without private hospital cover.
//   https://www.ato.gov.au/individuals-and-families/medicare-and-private-health-insurance/medicare-levy-surcharge/medicare-levy-surcharge-income-thresholds-and-rates
// - Super guarantee 12% (unchanged from 2025-26); maximum contribution base
//   2026-27 $270,830 a year (concessional cap $32,500 / 12%, rounded).
//   https://www.ato.gov.au/tax-rates-and-codes/key-superannuation-rates-and-thresholds/super-guarantee
//   https://www.ato.gov.au/businesses-and-organisations/super-for-employers/paying-super-on-payday/what-payments-are-qualifying-earnings/maximum-contributions-base
//
// Left out on purpose: HELP and other study loan repayments (the ATO pages
// showed two different 2026-27 threshold sets on 2026-12-10), foreign
// resident and working holiday maker rates, family Medicare thresholds,
// the seniors and pensioners offset, and salary sacrifice.

export const AU_INCOME_YEAR = "2026-27";

/** One bracket: `rate` (percent) applies to taxable income above `from` up to the next bracket's `from`. */
export type Bracket = { from: number; rate: number };

export const AU_BRACKETS: Bracket[] = [
  { from: 0, rate: 0 },
  { from: 18200, rate: 15 },
  { from: 45000, rate: 30 },
  { from: 135000, rate: 37 },
  { from: 190000, rate: 45 },
];

export const LITO = { max: 700, firstStep: 37500, secondStep: 45000, firstRate: 5, secondRate: 1.5 } as const;

export const MEDICARE = { rate: 2, lower: 28011, upper: 35013, shadeIn: 10 } as const;

/** Medicare levy surcharge tiers for singles: rate (percent) for income above `from`. */
export const MLS_TIERS: { from: number; rate: number }[] = [
  { from: 0, rate: 0 },
  { from: 105000, rate: 1 },
  { from: 123000, rate: 1.25 },
  { from: 164000, rate: 1.5 },
];

export const SUPER_GUARANTEE = 12;
export const MAX_CONTRIBUTION_BASE = 270830;

/** Income tax on taxable income before offsets. */
export function auIncomeTax(taxable: number): number {
  let tax = 0;
  for (let i = 0; i < AU_BRACKETS.length; i++) {
    const lo = AU_BRACKETS[i].from;
    const hi = i + 1 < AU_BRACKETS.length ? AU_BRACKETS[i + 1].from : Infinity;
    tax += (Math.max(0, Math.min(taxable, hi) - lo) * AU_BRACKETS[i].rate) / 100;
  }
  return tax;
}

/** Low income tax offset before it is limited to the tax payable. */
export function lowIncomeOffset(taxable: number): number {
  const { max, firstStep, secondStep, firstRate, secondRate } = LITO;
  if (taxable <= firstStep) return max;
  if (taxable <= secondStep) return max - ((taxable - firstStep) * firstRate) / 100;
  const atSecond = max - ((secondStep - firstStep) * firstRate) / 100; // 325
  return Math.max(0, atSecond - ((taxable - secondStep) * secondRate) / 100);
}

/** Medicare levy for a single person with no dependants. */
export function medicareLevy(taxable: number): number {
  const full = (taxable * MEDICARE.rate) / 100;
  if (taxable <= MEDICARE.lower) return 0;
  if (taxable <= MEDICARE.upper) return Math.min(((taxable - MEDICARE.lower) * MEDICARE.shadeIn) / 100, full);
  return full;
}

/** Medicare levy surcharge rate (percent) for a single person's income. */
export function mlsRate(income: number): number {
  let rate = 0;
  for (const t of MLS_TIERS) if (income > t.from) rate = t.rate;
  return rate;
}

export function medicareSurcharge(income: number): number {
  return (income * mlsRate(income)) / 100;
}

/** Employer super guarantee on a salary (ordinary time earnings). */
export function superGuarantee(salary: number): number {
  return (Math.min(salary, MAX_CONTRIBUTION_BASE) * SUPER_GUARANTEE) / 100;
}

/** Salary when a package figure includes the employer's super. */
export function salaryFromPackage(pkg: number): number {
  const capPackage = MAX_CONTRIBUTION_BASE * (1 + SUPER_GUARANTEE / 100);
  if (pkg <= capPackage) return pkg / (1 + SUPER_GUARANTEE / 100);
  return pkg - (MAX_CONTRIBUTION_BASE * SUPER_GUARANTEE) / 100;
}

export type AuTakeHomeInput = {
  /** The amount entered: salary, or salary plus super when includesSuper. */
  amount: number;
  includesSuper: boolean;
  /** No private hospital cover, so the Medicare levy surcharge applies. */
  surcharge: boolean;
};

export type AuTakeHome = {
  /** Salary before tax, excluding super. Taxable income here. */
  salary: number;
  super: number;
  /** Salary + super. */
  pkg: number;
  taxBeforeOffsets: number;
  /** Offset actually used (limited to the tax). */
  offset: number;
  incomeTax: number;
  medicare: number;
  surcharge: number;
  /** incomeTax + medicare + surcharge. */
  totalTax: number;
  takeHome: number;
  /** totalTax / salary, percent. */
  effectiveRate: number;
  /** Tax, levy and surcharge on the next $1 of salary, percent. */
  marginalRate: number;
};

export function auTakeHomeProblem(amount: number): string | null {
  if (!Number.isFinite(amount) || amount < 0) return "Enter a salary of zero or more.";
  return null;
}

function bracketRateAt(taxable: number): number {
  let rate = 0;
  for (const b of AU_BRACKETS) if (taxable >= b.from) rate = b.rate;
  return rate;
}

export function auTakeHome(input: AuTakeHomeInput): AuTakeHome {
  const salary = input.includesSuper ? salaryFromPackage(input.amount) : input.amount;
  const sup = superGuarantee(salary);
  const taxBeforeOffsets = auIncomeTax(salary);
  const offset = Math.min(lowIncomeOffset(salary), taxBeforeOffsets);
  const incomeTax = taxBeforeOffsets - offset;
  const medicare = medicareLevy(salary);
  const surcharge = input.surcharge ? medicareSurcharge(salary) : 0;
  const totalTax = incomeTax + medicare + surcharge;
  const takeHome = salary - totalTax;

  // Marginal rate on the next dollar of salary.
  let marginalTax = 0;
  if (taxBeforeOffsets > lowIncomeOffset(salary)) {
    marginalTax = bracketRateAt(salary);
    if (salary >= LITO.firstStep && salary < LITO.secondStep) marginalTax += LITO.firstRate;
    else if (salary >= LITO.secondStep && lowIncomeOffset(salary) > 0) marginalTax += LITO.secondRate;
  }
  let marginalMedicare = 0;
  if (salary >= MEDICARE.upper) marginalMedicare = MEDICARE.rate;
  else if (salary >= MEDICARE.lower)
    marginalMedicare = ((salary - MEDICARE.lower) * MEDICARE.shadeIn) / 100 < (salary * MEDICARE.rate) / 100 ? MEDICARE.shadeIn : MEDICARE.rate;
  const marginalSurcharge = input.surcharge ? mlsRate(salary) : 0;

  return {
    salary,
    super: sup,
    pkg: salary + sup,
    taxBeforeOffsets,
    offset,
    incomeTax,
    medicare,
    surcharge,
    totalTax,
    takeHome,
    effectiveRate: salary > 0 ? (totalTax / salary) * 100 : 0,
    marginalRate: marginalTax + marginalMedicare + marginalSurcharge,
  };
}

// Shown on the page as the article's Sources section. Keep in step with the
// source notes at the top of this file when the rates are refreshed.
export const AU_TAX_SOURCES = {
  review: { checked: "2026-12-10", by: "2027-06-30", rates: "Australian tax rates for 2026-27 (1 July 2026 to 30 June 2027)", years: ["2026-27"] },
  note: "Australian resident tax rates, low income tax offset, Medicare levy surcharge and super guarantee for the 2026-27 income year (1 July 2026 to 30 June 2027), checked 10 December 2026. The Medicare levy low-income thresholds are the 2025-26 figures, the latest the ATO had published on that date.",
  links: [
    { label: "Tax rates - Australian residents", publisher: "Australian Taxation Office", url: "https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents" },
    { label: "Personal income tax - new tax cuts for every Australian taxpayer", publisher: "Australian Taxation Office", url: "https://www.ato.gov.au/about-ato/new-legislation/in-detail/individuals/personal-income-tax-new-tax-cuts-for-every-australian-taxpayer" },
    { label: "Low income tax offset", publisher: "Australian Taxation Office", url: "https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/tax-offsets/low-income-tax-offset" },
    { label: "Medicare levy reduction for low-income earners", publisher: "Australian Taxation Office", url: "https://www.ato.gov.au/individuals-and-families/medicare-and-private-health-insurance/medicare-levy/medicare-levy-reduction/medicare-levy-reduction-for-low-income-earners" },
    { label: "Medicare levy surcharge income, thresholds and rates", publisher: "Australian Taxation Office", url: "https://www.ato.gov.au/individuals-and-families/medicare-and-private-health-insurance/medicare-levy-surcharge/medicare-levy-surcharge-income-thresholds-and-rates" },
    { label: "Super guarantee", publisher: "Australian Taxation Office", url: "https://www.ato.gov.au/tax-rates-and-codes/key-superannuation-rates-and-thresholds/super-guarantee" },
    { label: "Maximum contribution base", publisher: "Australian Taxation Office", url: "https://www.ato.gov.au/businesses-and-organisations/super-for-employers/paying-super-on-payday/what-payments-are-qualifying-earnings/maximum-contributions-base" },
  ],
};
