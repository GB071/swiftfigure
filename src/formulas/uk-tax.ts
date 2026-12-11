// UK take-home pay for the 2026/27 tax year (6 April 2026 to 5 April 2027):
// Income Tax (rest of UK or Scottish rates), employee Class 1 National
// Insurance, student and postgraduate loan repayments and a workplace pension
// contribution. Shared by the UK take-home pay calculator and
// tools/figures/uk-take-home-pay-calculator.mts.
//
// Sources, all for tax year 2026 to 2027 (checked 2026-11-30):
// - Personal Allowance GBP 12,570, the GBP 100,000 income limit and the "GBP 1 for
//   every GBP 2" taper, rUK bands (basic up to 37,700, higher to 125,140,
//   additional above) and the Scottish bands and rates for 2026 to 2027:
//   https://www.gov.uk/government/publications/rates-and-allowances-income-tax/income-tax-rates-and-allowances-current-and-past
// - The same Income Tax figures as used by payroll, plus Class 1 NI (primary
//   threshold 12,570, upper earnings limit 50,270, employee rates 8% and 2%,
//   category A) and student loan thresholds (Plan 1 26,900, Plan 2 29,385,
//   Plan 4 33,795, Plan 5 25,000, Postgraduate 21,000) with the 9% student
//   loan and 6% postgraduate loan deduction rates:
//   https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027
//
// Simplifications (stated in the article): the calculation is annual, while
// payroll works per pay period (PAYE is cumulative, NI and student loans are
// worked out on each period's pay on its own). It assumes the standard tax
// code (1257L) with no other income, benefits in kind or tax-free allowances.

export const TAX_YEAR_LABEL = "2026/27";

export type Region = "ruk" | "scotland";
export type StudentPlan = "none" | "plan1" | "plan2" | "plan4" | "plan5";
/**
 * How the pension contribution is taken. Both reduce taxable pay; salary
 * sacrifice also reduces the pay that NI and student loans are charged on.
 */
export type PensionMethod = "sacrifice" | "netpay";

export const REGION_LABELS: Record<Region, string> = {
  ruk: "England, Wales and Northern Ireland",
  scotland: "Scotland",
};

export const PLAN_LABELS: Record<StudentPlan, string> = {
  none: "No student loan",
  plan1: "Plan 1",
  plan2: "Plan 2",
  plan4: "Plan 4 (Scotland)",
  plan5: "Plan 5",
};

export const PERSONAL_ALLOWANCE = 12570;
/** Above this adjusted net income the allowance falls by GBP 1 for every GBP 2. */
export const TAPER_START = 100000;
/** Where the tapered allowance reaches zero: 100,000 + 2 x 12,570. */
export const TAPER_END = TAPER_START + 2 * PERSONAL_ALLOWANCE;

/** One band: `rate` (percent) applies to taxable income above `from` up to the next band's `from`. */
export type Band = { from: number; rate: number; name: string };

/** Bands on taxable income (income after the Personal Allowance). */
export const BANDS: Record<Region, Band[]> = {
  ruk: [
    { from: 0, rate: 20, name: "Basic" },
    { from: 37700, rate: 40, name: "Higher" },
    { from: 125140, rate: 45, name: "Additional" },
  ],
  scotland: [
    { from: 0, rate: 19, name: "Starter" },
    { from: 3967, rate: 20, name: "Basic" },
    { from: 16956, rate: 21, name: "Intermediate" },
    { from: 31092, rate: 42, name: "Higher" },
    { from: 62430, rate: 45, name: "Advanced" },
    { from: 125140, rate: 48, name: "Top" },
  ],
};

/** Employee Class 1 NI, category A. */
export const NI = { primaryThreshold: 12570, upperEarningsLimit: 50270, mainRate: 8, upperRate: 2 } as const;

/** Annual repayment thresholds. */
export const STUDENT_LOAN_THRESHOLDS: Record<Exclude<StudentPlan, "none">, number> = {
  plan1: 26900,
  plan2: 29385,
  plan4: 33795,
  plan5: 25000,
};
export const STUDENT_LOAN_RATE = 9;
export const POSTGRAD_THRESHOLD = 21000;
export const POSTGRAD_RATE = 6;

/** Personal Allowance after the taper, for an adjusted net income. */
export function personalAllowance(adjustedNetIncome: number): number {
  const cut = Math.max(0, adjustedNetIncome - TAPER_START) / 2;
  return Math.max(0, PERSONAL_ALLOWANCE - cut);
}

export type BandTax = { name: string; rate: number; amount: number; tax: number };

/** Income Tax on taxable income (after the allowance), band by band. */
export function taxByBand(taxable: number, region: Region): BandTax[] {
  const bands = BANDS[region];
  const out: BandTax[] = [];
  for (let i = 0; i < bands.length; i++) {
    const lo = bands[i].from;
    const hi = i + 1 < bands.length ? bands[i + 1].from : Infinity;
    const amount = Math.max(0, Math.min(taxable, hi) - lo);
    out.push({ name: bands[i].name, rate: bands[i].rate, amount, tax: (amount * bands[i].rate) / 100 });
  }
  return out;
}

/** Employee Class 1 NI on annual earnings. */
export function employeeNI(earnings: number): number {
  const main = Math.max(0, Math.min(earnings, NI.upperEarningsLimit) - NI.primaryThreshold);
  const upper = Math.max(0, earnings - NI.upperEarningsLimit);
  return (main * NI.mainRate + upper * NI.upperRate) / 100;
}

/** Student loan repayment for one plan on annual earnings. */
export function studentLoan(earnings: number, plan: StudentPlan): number {
  if (plan === "none") return 0;
  return (Math.max(0, earnings - STUDENT_LOAN_THRESHOLDS[plan]) * STUDENT_LOAN_RATE) / 100;
}

export function postgradLoan(earnings: number): number {
  return (Math.max(0, earnings - POSTGRAD_THRESHOLD) * POSTGRAD_RATE) / 100;
}

export type TakeHomeInput = {
  /** Gross annual pay before any pension contribution. */
  gross: number;
  region: Region;
  /** Employee pension contribution, percent of gross pay. */
  pensionPct: number;
  pensionMethod: PensionMethod;
  plan: StudentPlan;
  postgrad: boolean;
};

export type TakeHome = {
  gross: number;
  pension: number;
  /** Pay after pension: the adjusted net income used for the taper. */
  adjustedNetIncome: number;
  allowance: number;
  taxable: number;
  bands: BandTax[];
  incomeTax: number;
  /** Pay that NI and student loans are charged on. */
  niEarnings: number;
  ni: number;
  studentLoan: number;
  postgradLoan: number;
  /** studentLoan + postgradLoan. */
  loans: number;
  takeHome: number;
  /** (Income Tax + NI + loans) / gross, percent. Pension is not a tax. */
  effectiveRate: number;
  /** Income Tax on the next GBP 1 of pay, percent (includes the taper). */
  marginalTax: number;
  /** Income Tax + NI + loans on the next GBP 1 of pay, percent. */
  marginalTotal: number;
};

/** Why the inputs cannot be used, or null. */
export function takeHomeProblem(gross: number, pensionPct: number): string | null {
  if (!Number.isFinite(gross) || gross < 0) return "Enter a salary of zero or more.";
  if (!Number.isFinite(pensionPct) || pensionPct < 0 || pensionPct > 100) return "The pension contribution must be between 0% and 100%.";
  return null;
}

/** Rate (percent) of the band the next pound of taxable income falls in. */
function bandRateAt(taxable: number, region: Region): number {
  const bands = BANDS[region];
  let rate = bands[0].rate;
  for (const b of bands) if (taxable >= b.from) rate = b.rate;
  return rate;
}

export function ukTakeHome(input: TakeHomeInput): TakeHome {
  const { gross, region, pensionPct, pensionMethod, plan, postgrad } = input;
  const pension = (gross * pensionPct) / 100;
  const adjustedNetIncome = gross - pension;
  const allowance = personalAllowance(adjustedNetIncome);
  const taxable = Math.max(0, adjustedNetIncome - allowance);
  const bands = taxByBand(taxable, region);
  const incomeTax = bands.reduce((s, b) => s + b.tax, 0);

  // Salary sacrifice lowers the contractual salary, so NI and student loans
  // (which follow NI earnings) are charged on the lower figure. A net pay
  // arrangement only gives tax relief.
  const niEarnings = pensionMethod === "sacrifice" ? adjustedNetIncome : gross;
  const ni = employeeNI(niEarnings);
  const sl = studentLoan(niEarnings, plan);
  const pg = postgrad ? postgradLoan(niEarnings) : 0;
  const loans = sl + pg;
  const takeHome = gross - pension - incomeTax - ni - loans;
  const effectiveRate = gross > 0 ? ((incomeTax + ni + loans) / gross) * 100 : 0;

  // Marginal rates on the next pound, holding the pension amount fixed.
  let marginalTax = 0;
  if (adjustedNetIncome >= allowance) {
    const r = bandRateAt(taxable, region);
    // In the taper each extra pound also removes 50p of allowance, which is
    // then taxed at the band rate: 40% becomes 60% (Scotland: 45% becomes 67.5%).
    const inTaper = adjustedNetIncome >= TAPER_START && adjustedNetIncome < TAPER_END;
    marginalTax = inTaper ? r * 1.5 : r;
  }
  const marginalNI =
    niEarnings >= NI.upperEarningsLimit ? NI.upperRate : niEarnings >= NI.primaryThreshold ? NI.mainRate : 0;
  let marginalLoans = 0;
  if (plan !== "none" && niEarnings >= STUDENT_LOAN_THRESHOLDS[plan]) marginalLoans += STUDENT_LOAN_RATE;
  if (postgrad && niEarnings >= POSTGRAD_THRESHOLD) marginalLoans += POSTGRAD_RATE;

  return {
    gross,
    pension,
    adjustedNetIncome,
    allowance,
    taxable,
    bands,
    incomeTax,
    niEarnings,
    ni,
    studentLoan: sl,
    postgradLoan: pg,
    loans,
    takeHome,
    effectiveRate,
    marginalTax,
    marginalTotal: marginalTax + marginalNI + marginalLoans,
  };
}

// Shown on the page as the article's Sources section. Keep in step with the
// source notes at the top of this file when the rates are refreshed.
export const UK_TAX_SOURCES = {
  review: { checked: "2026-11-30", by: "2027-04-05", rates: "UK tax rates for 2026/27 (6 April 2026 to 5 April 2027)", years: ["2026/27"] },
  note: "Income Tax, National Insurance and student loan rates for the 2026/27 tax year (6 April 2026 to 5 April 2027), checked 30 November 2026.",
  links: [
    { label: "Income Tax rates and allowances: current and past", publisher: "GOV.UK", url: "https://www.gov.uk/government/publications/rates-and-allowances-income-tax/income-tax-rates-and-allowances-current-and-past" },
    { label: "Rates and thresholds for employers 2026 to 2027", publisher: "GOV.UK", url: "https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027" },
  ],
};
