// Ireland take-home pay for the 2027 tax year (1 January to 31 December
// 2027), for a PAYE employee paying Class A PRSI: income tax (standard rate
// band and tax credits for single and married/civil partner taxpayers), the
// Universal Social Charge (USC), employee PRSI and an optional pension
// contribution. Shared by the Ireland take-home pay calculator and
// tools/figures/ireland-take-home-pay-calculator.mts.
//
// Sources, all checked 2026-12-10:
// - Budget 2027 income tax and USC for 2027 (Department of Finance, "Budget
//   2027 Tax Policy Changes", October 2026, section 2.1): standard rate
//   cut-off point single 46,500, married/civil partners one income 55,500,
//   two incomes 55,500 plus the lower earner's income up to 37,500; Personal
//   Tax Credit 2,125 and Employee Tax Credit 2,125; USC exempt at 13,000 or
//   less, otherwise 0.5% to 12,012, 2% to 30,300, 3% to 70,044, 8% above,
//   from 1 January 2027. The same document's Table 3 implies the married
//   person's credit of 4,250 (twice the personal credit). Rates of 20% and 40%:
//   https://assets.gov.ie/static/documents/c6792805/20261012_Budget_2027_Tax_Policy_Changes_Book.pdf
//   https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/tax-relief-charts/index.aspx
// - Employee PRSI Class A: 4.35% from 1 October 2026; no employee PRSI on
//   weekly pay of 352 or less; between 352.01 and 424 a week the charge is
//   reduced by a PRSI credit of 12 minus one-sixth of pay above 352.01; no
//   upper limit; no PRSI relief on employee pension contributions
//   (Department of Social Protection, Advance Notice effective from
//   1 October 2026):
//   https://assets.gov.ie/static/documents/64de05a7/20260623_20250620_Mid_Year_Advance_Notice_-_June_2026_final.pdf_FINAL_3.pdf
// - The employee rate rises to 4.5% from 1 October 2027 (Budget 2027 Tax
//   Policy Changes, notes to Tables 2 and 3). So 2027 is 39 weeks at 4.35%
//   and 13 weeks at 4.5%, as the Department of Finance tables assume.
// - USC is charged on income before pension contributions, and there is no
//   USC or PRSI relief on employee pension contributions:
//   https://www.revenue.ie/en/jobs-and-pensions/usc/index.aspx
//   https://www.revenue.ie/en/jobs-and-pensions/pension/relief/index.aspx
// - Pension income tax relief at the marginal rate, on contributions up to an
//   age-related percentage of earnings (15% under 30, 20% 30-39, 25% 40-49,
//   30% 50-54, 35% 55-59, 40% 60 or over), with earnings capped at 115,000:
//   https://www.revenue.ie/en/jobs-and-pensions/pension/relief/tax-relief-limits.aspx
//
// Left out (not verified for 2027): the Single Person Child Carer Credit and
// its band, the Home Carer Credit conditions, the reduced USC rates for
// medical card holders and people over 70, and any 2027 change to the
// employee PRSI weekly thresholds (the October 2026 rules are used).
//
// Simplifications (stated in the article): annual calculation, PAYE income
// only; PRSI is worked out on the yearly pay divided by 52.

export const TAX_YEAR_LABEL = "2027";

export type Status = "single" | "married1" | "married2";

export const STATUS_LABELS: Record<Status, string> = {
  single: "Single",
  married1: "Married or civil partners, one income",
  married2: "Married or civil partners, two incomes",
};

export const RATES = { standard: 20, higher: 40 } as const;

/** Standard rate cut-off point (income taxed at 20%). */
export const BAND = { single: 46500, married: 55500, maxIncrease: 37500 } as const;

export const CREDITS = { personal: 2125, married: 4250, employee: 2125 } as const;

/**
 * Employee Tax Credit for one earner: the full credit, or 20% of their PAYE
 * income if that is less (Revenue: "If your PAYE income is below €10,000,
 * then the amount of the credit is capped at 20% of this income", 2026
 * credit €2,000; the cap scales with the credit). Added 2026-12-11.
 */
export const EMPLOYEE_CREDIT_CAP_PCT = 20;
export const employeeCredit = (paye: number) => Math.max(0, Math.min(CREDITS.employee, (paye * EMPLOYEE_CREDIT_CAP_PCT) / 100));

export const USC_EXEMPT_LIMIT = 13000;
/** USC: `rate` applies to income above `from` up to the next band's `from`. */
export const USC_BANDS: { from: number; rate: number }[] = [
  { from: 0, rate: 0.5 },
  { from: 12012, rate: 2 },
  { from: 30300, rate: 3 },
  { from: 70044, rate: 8 },
];

export const PRSI = {
  /** Employee rate before / from 1 October 2027. */
  rateEarly: 4.35,
  rateLate: 4.5,
  weeksEarly: 39,
  weeksLate: 13,
  /** No employee PRSI on weekly pay up to and including this. */
  weeklyExempt: 352,
  /** Top of the PRSI credit band. */
  weeklyCreditEnd: 424,
  maxCredit: 12,
} as const;

export type AgeBand = "u30" | "30" | "40" | "50" | "55" | "60";
export const AGE_LABELS: Record<AgeBand, string> = {
  u30: "Under 30",
  "30": "30 to 39",
  "40": "40 to 49",
  "50": "50 to 54",
  "55": "55 to 59",
  "60": "60 or over",
};
/** Most of earnings (percent) that can get pension tax relief, by age. */
export const PENSION_LIMIT_PCT: Record<AgeBand, number> = { u30: 15, "30": 20, "40": 25, "50": 30, "55": 35, "60": 40 };
export const PENSION_EARNINGS_CAP = 115000;

/** USC on one person's yearly income. */
export function usc(income: number): number {
  if (income <= USC_EXEMPT_LIMIT) return 0;
  let total = 0;
  for (let i = 0; i < USC_BANDS.length; i++) {
    const lo = USC_BANDS[i].from;
    const hi = i + 1 < USC_BANDS.length ? USC_BANDS[i + 1].from : Infinity;
    total += (Math.max(0, Math.min(income, hi) - lo) * USC_BANDS[i].rate) / 100;
  }
  return total;
}

function prsiCredit(weekly: number): number {
  if (weekly <= PRSI.weeklyExempt || weekly > PRSI.weeklyCreditEnd) return 0;
  return Math.max(0, PRSI.maxCredit - (weekly - 352.01) / 6);
}

/** Employee PRSI for one week of pay at `rate` percent. */
export function weeklyPrsi(weekly: number, rate: number): number {
  if (weekly <= PRSI.weeklyExempt) return 0;
  return Math.max(0, (weekly * rate) / 100 - prsiCredit(weekly));
}

/** Employee Class A PRSI for 2027 on one person's yearly pay. */
export function prsi(income: number): number {
  const w = income / 52;
  return PRSI.weeksEarly * weeklyPrsi(w, PRSI.rateEarly) + PRSI.weeksLate * weeklyPrsi(w, PRSI.rateLate);
}

/** Pension contribution that gets income tax relief. */
export function pensionRelief(gross: number, contribution: number, age: AgeBand): number {
  return Math.min(contribution, (Math.min(gross, PENSION_EARNINGS_CAP) * PENSION_LIMIT_PCT[age]) / 100);
}

export type IeInput = {
  status: Status;
  /** Your gross yearly pay. */
  gross: number;
  /** Partner's gross yearly pay (two incomes only). */
  partnerGross: number;
  /** Employee pension contribution, percent of each salary. */
  pensionPct: number;
  age: AgeBand;
};

export type IeResult = {
  /** Household gross pay (both salaries for two incomes). */
  gross: number;
  pension: number;
  /** Contributions that get tax relief. */
  pensionRelieved: number;
  /** Income after pension relief, taxed at 20%/40%. */
  taxable: number;
  band: number;
  credits: number;
  /** Income tax before credits. */
  grossTax: number;
  incomeTax: number;
  usc: number;
  prsi: number;
  takeHome: number;
  /** (income tax + USC + PRSI) / gross, percent. */
  effectiveRate: number;
  /** Income tax on your next euro, percent. */
  marginalTax: number;
  /** Income tax + USC + PRSI on your next euro, percent. */
  marginalTotal: number;
};

export function ieProblem(gross: number, partnerGross: number, status: Status, pensionPct: number): string | null {
  if (!Number.isFinite(gross) || gross < 0) return "Enter a salary of zero or more.";
  if (status === "married2" && (!Number.isFinite(partnerGross) || partnerGross < 0)) return "Enter your partner's salary (zero or more).";
  if (!Number.isFinite(pensionPct) || pensionPct < 0 || pensionPct > 100) return "The pension contribution must be between 0% and 100%.";
  return null;
}

function marginalUsc(income: number): number {
  if (income <= USC_EXEMPT_LIMIT) return 0;
  let rate = 0;
  for (const b of USC_BANDS) if (income >= b.from) rate = b.rate;
  return rate;
}

function marginalPrsi(income: number): number {
  const w = income / 52;
  if (w <= PRSI.weeklyExempt) return 0;
  const taper = w <= PRSI.weeklyCreditEnd ? 100 / 6 : 0;
  return (PRSI.weeksEarly * (PRSI.rateEarly + taper) + PRSI.weeksLate * (PRSI.rateLate + taper)) / 52;
}

export function ieTakeHome(input: IeInput): IeResult {
  const { status, pensionPct, age } = input;
  const earners = status === "married2" ? [input.gross, input.partnerGross] : [input.gross];
  const gross = earners.reduce((s, g) => s + g, 0);
  const contributions = earners.map((g) => (g * pensionPct) / 100);
  const relieved = earners.map((g, i) => pensionRelief(g, contributions[i], age));
  const pension = contributions.reduce((s, c) => s + c, 0);
  const pensionRelieved = relieved.reduce((s, c) => s + c, 0);
  const incomes = earners.map((g, i) => g - relieved[i]);
  const taxable = incomes.reduce((s, x) => s + x, 0);

  let band: number;
  let credits: number;
  if (status === "single") {
    band = BAND.single;
    credits = CREDITS.personal + employeeCredit(earners[0]);
  } else if (status === "married1") {
    band = BAND.married;
    credits = CREDITS.married + employeeCredit(earners[0]);
  } else {
    band = BAND.married + Math.min(BAND.maxIncrease, Math.min(incomes[0], incomes[1]));
    credits = CREDITS.married + employeeCredit(earners[0]) + employeeCredit(earners[1]);
  }
  const grossTax = (Math.min(taxable, band) * RATES.standard + Math.max(0, taxable - band) * RATES.higher) / 100;
  const incomeTax = Math.max(0, grossTax - credits);
  const uscTotal = earners.reduce((s, g) => s + usc(g), 0);
  const prsiTotal = earners.reduce((s, g) => s + prsi(g), 0);
  const takeHome = gross - pension - incomeTax - uscTotal - prsiTotal;
  const effectiveRate = gross > 0 ? ((incomeTax + uscTotal + prsiTotal) / gross) * 100 : 0;

  // Next euro of your own pay, holding the pension amount fixed. For two
  // incomes, if you are the lower earner (and under the 37,500 cap) your
  // extra euro also widens the band, so it stays at 20%.
  let marginalTax = 0;
  if (grossTax >= credits) {
    let r: number = taxable >= band ? RATES.higher : RATES.standard;
    if (status === "married2" && r === RATES.higher && incomes[0] < incomes[1] && incomes[0] < BAND.maxIncrease) r = RATES.standard;
    // Below the cap, each extra euro of your pay also raises your Employee Tax Credit by 20c.
    if (employeeCredit(earners[0]) < CREDITS.employee) r = Math.max(0, r - EMPLOYEE_CREDIT_CAP_PCT);
    marginalTax = r;
  }
  const marginalTotal = marginalTax + marginalUsc(input.gross) + marginalPrsi(input.gross);

  return {
    gross,
    pension,
    pensionRelieved,
    taxable,
    band,
    credits,
    grossTax,
    incomeTax,
    usc: uscTotal,
    prsi: prsiTotal,
    takeHome,
    effectiveRate,
    marginalTax,
    marginalTotal,
  };
}

// Shown on the page as the article's Sources section. Keep in step with the
// source notes at the top of this file when the rates are refreshed.
export const IE_TAX_SOURCES = {
  review: { checked: "2026-12-10", by: "2027-12-31", rates: "Irish tax rates for the 2027 tax year (Budget 2027)", years: ["2027"] },
  note: "Income tax, USC and PRSI for the 2027 tax year as announced in Budget 2027 (October 2026), with the PRSI rules in force from 1 October 2026. Checked 10 December 2026.",
  links: [
    { label: "Budget 2027 Tax Policy Changes", publisher: "Department of Finance, gov.ie", url: "https://assets.gov.ie/static/documents/c6792805/20261012_Budget_2027_Tax_Policy_Changes_Book.pdf" },
    { label: "PRSI Advance Notice effective from 1 October 2026", publisher: "Department of Social Protection, gov.ie", url: "https://assets.gov.ie/static/documents/64de05a7/20260623_20250620_Mid_Year_Advance_Notice_-_June_2026_final.pdf_FINAL_3.pdf" },
    { label: "Tax rates, bands and reliefs", publisher: "Revenue", url: "https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/tax-relief-charts/index.aspx" },
    { label: "Universal Social Charge (USC)", publisher: "Revenue", url: "https://www.revenue.ie/en/jobs-and-pensions/usc/index.aspx" },
    { label: "Tax relief limits on pension contributions", publisher: "Revenue", url: "https://www.revenue.ie/en/jobs-and-pensions/pension/relief/tax-relief-limits.aspx" },
  ],
};
