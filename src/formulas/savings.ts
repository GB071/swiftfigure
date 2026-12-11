// Deposit and savings growth maths: CD, regular savings, compound interest,
// mutual fund and retirement planning. Exact ports of the static pages'
// scripts (including their `|| 0` fallbacks and operation order), shared by
// the calculators and by any script that generates article figures.

/** CD maturity: P * (1 + r/n)^(n*t). `freq` falls back to 4 when 0. */
export function cdMaturity(principal: number, annualRatePct: number, years: number, freq: number) {
  const r = annualRatePct / 100;
  const n = freq || 4;
  const maturity = principal * Math.pow(1 + r / n, n * years);
  return { maturity, interest: maturity - principal };
}

/**
 * Regular monthly savings (the old RD page): each deposit is made at the
 * start of the month and compounds monthly. Months = round(years * 12), so
 * the deposits counted are the deposits made (the old page counted 30.6
 * deposits for 2.55 years but only made 30).
 */
export function regularSavings(monthly: number, annualRatePct: number, years: number) {
  const annual = annualRatePct / 100;
  const n = Math.max(0, Math.round(years * 12));
  const i = annual / 12;
  let maturity = 0;
  for (let k = 1; k <= n; k++) maturity += monthly * Math.pow(1 + i, n - k + 1);
  const deposited = monthly * n;
  return { maturity, deposited, interest: maturity - deposited };
}

export type CompoundMode = "lumpsum" | "both";

/**
 * Compound interest on a starting sum, compounded `freq` times a year
 * (falls back to 1 when 0). In "both" mode a monthly contribution is added at
 * the start of each month and grows at the equivalent monthly factor
 * (1 + r/n)^(n/12); months = round(years * 12).
 */
export function compoundInterest(mode: CompoundMode, principal: number, monthly: number, annualRatePct: number, years: number, freq: number) {
  const r = annualRatePct / 100;
  const n = freq || 1;
  let total = principal * Math.pow(1 + r / n, n * years);
  let deposited = principal;
  if (mode === "both" && monthly > 0) {
    const factor = Math.pow(1 + r / n, n / 12);
    const months = Math.round(years * 12);
    for (let k = 0; k < months; k++) total += monthly * Math.pow(factor, months - k);
    deposited += monthly * months;
  }
  return { total, deposited, interest: total - deposited };
}

/** Mutual fund monthly investment (annuity due, monthly compounding). */
export function mutualFundMonthly(monthly: number, annualRatePct: number, years: number) {
  const r = annualRatePct / 100 / 12;
  // Whole months, as in the savings and investment calculators.
  const n = Math.max(0, Math.round(years * 12));
  const fv = r === 0 ? monthly * n : monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
  return { fv, invested: monthly * n };
}

/** Mutual fund lump sum, compounded yearly. */
export function mutualFundLumpSum(amount: number, annualRatePct: number, years: number) {
  return { fv: amount * Math.pow(1 + annualRatePct / 100, years), invested: amount };
}

export type FundInput = {
  mode: "monthly" | "lumpsum";
  monthly: number;
  lump: number;
  /** Expected return before fees, % a year. */
  ratePct: number;
  years: number;
  /** Yearly fund fee (expense ratio / ongoing charge), % a year. */
  feePct: number;
};

/**
 * A fund after its costs. The yearly fee is taken off the return (7% before
 * fees with a 0.5% fee grows at 6.5%), the usual way fund costs are
 * illustrated. With no fee this is mutualFundMonthly/LumpSum.
 */
export function fundWithFees(i: FundInput) {
  const netRatePct = i.ratePct - i.feePct;
  if (i.mode === "monthly") {
    const { invested } = mutualFundMonthly(i.monthly, i.ratePct, i.years);
    return { fv: mutualFundMonthly(i.monthly, netRatePct, i.years).fv, invested, netRatePct };
  }
  return { fv: mutualFundLumpSum(i.lump, netRatePct, i.years).fv, invested: i.lump, netRatePct };
}

/** What the fee costs: value with no fee minus value after the fee. */
export function fundCostOf(i: FundInput) {
  return fundWithFees({ ...i, feePct: 0 }).fv - fundWithFees(i).fv;
}

export type RetirementInput = {
  age: number;
  retireAge: number;
  lifeExpectancy: number;
  monthlyExpense: number;
  saved: number;
  inflationPct: number;
  preReturnPct: number;
  postReturnPct: number;
};

/**
 * Savings needed at retirement (present value of an inflation-adjusted
 * annuity at the real post-retirement rate) and the monthly investment
 * (annuity due at the pre-retirement rate) that covers the shortfall after
 * existing savings grow.
 *
 * One convention for the pre-retirement return: it is an annual rate, and
 * monthly saving compounds at the equivalent monthly rate (1 + r)^(1/12) - 1,
 * so savings and monthly deposits both grow by exactly r a year (as on the
 * 401(k) page). Until 2026-12-11 monthly saving used r / 12, which made 7%
 * act as 7.23% for deposits but 7% for existing savings.
 */
export function retirementPlan(x: RetirementInput) {
  const infl = x.inflationPct / 100;
  const pre = x.preReturnPct / 100;
  const post = x.postReturnPct / 100;
  const yearsToRetire = Math.max(0, x.retireAge - x.age);
  const yearsInRetirement = Math.max(0, x.lifeExpectancy - x.retireAge);
  const futureExpense = x.monthlyExpense * Math.pow(1 + infl, yearsToRetire);
  const realRate = (1 + post) / (1 + infl) - 1;
  const needed =
    realRate === 0
      ? futureExpense * 12 * yearsInRetirement
      : (futureExpense * 12 * (1 - Math.pow(1 + realRate, -yearsInRetirement))) / realRate;
  const savedAtRetirement = x.saved * Math.pow(1 + pre, yearsToRetire);
  const shortfall = Math.max(0, needed - savedAtRetirement);
  const r = Math.pow(1 + pre, 1 / 12) - 1;
  const n = yearsToRetire * 12;
  let monthly = r === 0 ? (n ? shortfall / n : 0) : (shortfall * r) / ((Math.pow(1 + r, n) - 1) * (1 + r));
  if (!isFinite(monthly)) monthly = 0;
  const ownMoney = monthly * n + x.saved;
  return { needed, futureExpense, yearsInRetirement, yearsToRetire, monthly, ownMoney };
}

export type DividendInput = {
  mode: CompoundMode;
  principal: number;
  monthly: number;
  /** Interest rate or price growth, % a year. */
  ratePct: number;
  years: number;
  freq: number;
  /** Dividend yield, % a year (0 for a plain savings account). */
  dividendPct: number;
  /** true: dividends are added to the balance and compound with it. */
  reinvest: boolean;
};

/**
 * Dividends paid out (not reinvested) over the first `months` months: each
 * month pays one twelfth of the yearly yield on the balance at the start of
 * that month, after that month's contribution. The balance itself grows at
 * the interest rate only, exactly as in compoundInterest.
 */
export function dividendsPaidOut(i: DividendInput, months: number): number {
  const r = i.ratePct / 100;
  const n = i.freq || 1;
  const step = Math.pow(1 + r / n, n / 12);
  const addMonthly = i.mode === "both" && i.monthly > 0;
  let contributions = 0;
  let paid = 0;
  for (let k = 0; k < months; k++) {
    if (k > 0) contributions *= step;
    if (addMonthly) contributions += i.monthly;
    const balance = i.principal * Math.pow(step, k) + contributions;
    paid += (balance * i.dividendPct) / 100 / 12;
  }
  return paid;
}

/**
 * Compound interest with an optional dividend yield. Reinvested dividends
 * compound with the balance, so the yield is added to the rate. Dividends
 * that are paid out leave the balance growing at the rate alone and are
 * returned separately in `dividends` (counted over whole months,
 * round(years * 12)). With a yield of 0 this is exactly compoundInterest.
 */
export function compoundWithDividends(i: DividendInput) {
  if (i.reinvest || i.dividendPct === 0) {
    return { ...compoundInterest(i.mode, i.principal, i.monthly, i.ratePct + i.dividendPct, i.years, i.freq), dividends: 0 };
  }
  const base = compoundInterest(i.mode, i.principal, i.monthly, i.ratePct, i.years, i.freq);
  return { ...base, dividends: dividendsPaidOut(i, Math.max(0, Math.round(i.years * 12))) };
}

export type CompoundYear = {
  year: number;
  /** Money added during the year (the starting sum counts in year 1). */
  paidIn: number;
  /** Growth during the year: interest, plus dividends when reinvested. */
  interest: number;
  /** Dividends paid out during the year (0 when reinvested). */
  dividends: number;
  balance: number;
  totalPaidIn: number;
  totalInterest: number;
  totalDividends: number;
};

/**
 * Year-by-year view of compoundWithDividends: each row is the result at the
 * end of that year (the last row ends at `years` when it is not whole), so
 * the final row always matches the main result. At most 100 rows.
 */
export function compoundSchedule(i: DividendInput): CompoundYear[] {
  const rows: CompoundYear[] = [];
  if (!(i.years > 0)) return rows;
  const count = Math.min(100, Math.ceil(i.years));
  let prev = { total: 0, deposited: 0, interest: 0, dividends: 0 };
  for (let y = 1; y <= count; y++) {
    const end = Math.min(y, i.years);
    const cur = compoundWithDividends({ ...i, years: end });
    const paidIn = cur.deposited - prev.deposited;
    rows.push({
      year: y,
      paidIn,
      interest: cur.total - prev.total - paidIn,
      dividends: cur.dividends - prev.dividends,
      balance: cur.total,
      totalPaidIn: cur.deposited,
      totalInterest: cur.interest,
      totalDividends: cur.dividends,
    });
    prev = cur;
  }
  return rows;
}

/** One row of a year-by-year growth table: totals at the end of that year. */
export type GrowthYear = {
  /** Years from the start; the last row may be fractional (2.5). */
  year: number;
  /** Money put in so far. */
  paidIn: number;
  /** value - paidIn. */
  growth: number;
  value: number;
};

/**
 * Points to tabulate for a term: 1, 2, ... below `years`, then `years`
 * itself, so the last row is computed with exactly the page's inputs.
 */
export function yearPoints(years: number): number[] {
  if (!(years > 0)) return [];
  const pts: number[] = [];
  for (let y = 1; y < years - 1e-9; y++) pts.push(y);
  pts.push(years);
  return pts;
}

/** cdMaturity at the end of each year; the last row is cdMaturity itself. */
export function cdByYear(principal: number, annualRatePct: number, years: number, freq: number): GrowthYear[] {
  return yearPoints(years).map((year) => {
    const { maturity, interest } = cdMaturity(principal, annualRatePct, year, freq);
    return { year, paidIn: principal, growth: interest, value: maturity };
  });
}

/** regularSavings at the end of each year; the last row is regularSavings itself. */
export function regularSavingsByYear(monthly: number, annualRatePct: number, years: number): GrowthYear[] {
  return yearPoints(years).map((year) => {
    const { maturity, deposited, interest } = regularSavings(monthly, annualRatePct, year);
    return { year, paidIn: deposited, growth: interest, value: maturity };
  });
}

/* ---------------------------------------------------------- Drawdown */

/** The year-by-year projection stops at this age. */
export const DRAWDOWN_MAX_AGE = 100;

export type DrawdownInput = RetirementInput & {
  /** Saved each month until retirement; null = retirementPlan's required amount. */
  monthlySaving: number | null;
  /** Yearly withdrawal in today's money; null = monthly expenses × 12. */
  yearlyWithdrawal: number | null;
};

export type DrawdownRow = {
  /** Age at the end of the year. */
  age: number;
  phase: "saving" | "drawing";
  start: number;
  contributions: number;
  growth: number;
  withdrawal: number;
  end: number;
};

/**
 * Saving and drawing phases year by year, in whole years (ages are rounded).
 *
 * Saving: existing savings grow at the pre-retirement return once a year and
 * each monthly saving is made at the start of the month and compounds
 * monthly, exactly as in retirementPlan, so with the required monthly amount
 * the pot at retirement equals `needed`.
 *
 * Drawing: each year the balance earns the post-retirement return, then that
 * year's withdrawal is taken at the end of the year. The withdrawal is set in
 * today's money and rises with inflation every year, from today, so the
 * withdrawal at the end of retirement year k is W × (1 + inflation)^(years to
 * retire + k). This is the cash flow retirementPlan discounts, so a pot of
 * exactly `needed` pays every year to the life expectancy and no further.
 *
 * `lastsToAge` is the last age at which a full withdrawal is paid (null when
 * money is still left at DRAWDOWN_MAX_AGE). `sustainable` is the yearly
 * withdrawal in today's money that the pot pays exactly until the life
 * expectancy.
 */
export function retirementDrawdown(x: DrawdownInput) {
  const infl = x.inflationPct / 100;
  const pre = x.preReturnPct / 100;
  const post = x.postReturnPct / 100;
  const age = Math.round(x.age);
  const retireAge = Math.round(x.retireAge);
  const life = Math.round(x.lifeExpectancy);
  const yearsToRetire = Math.max(0, retireAge - age);
  const monthly = x.monthlySaving ?? retirementPlan(x).monthly;
  const withdrawalToday = x.yearlyWithdrawal ?? x.monthlyExpense * 12;
  const rows: DrawdownRow[] = [];

  let lump = x.saved;
  let added = 0;
  const r = Math.pow(1 + pre, 1 / 12) - 1; // the same monthly rate as retirementPlan
  for (let y = 1; y <= yearsToRetire; y++) {
    const start = lump + added;
    lump *= 1 + pre;
    for (let m = 0; m < 12; m++) added = (added + monthly) * (1 + r);
    const end = lump + added;
    rows.push({ age: age + y, phase: "saving", start, contributions: monthly * 12, growth: end - start - monthly * 12, withdrawal: 0, end });
  }
  const pot = lump + added;

  let balance = pot;
  let lastsToAge: number | null = null;
  for (let k = 1; retireAge + k <= DRAWDOWN_MAX_AGE; k++) {
    const due = withdrawalToday * Math.pow(1 + infl, yearsToRetire + k);
    const start = balance;
    const growth = balance * post;
    const available = balance + growth;
    // A tiny tolerance so a pot of exactly `needed` counts as paying the last year.
    const full = available >= due - Math.max(1e-9 * due, 1e-6);
    const withdrawal = full ? due : Math.max(0, available);
    balance = full ? Math.max(0, available - due) : 0;
    if (balance < 1e-6) balance = 0;
    rows.push({ age: retireAge + k, phase: "drawing", start, contributions: 0, growth, withdrawal, end: balance });
    if (!full) {
      lastsToAge = retireAge + k - 1;
      break;
    }
    if (balance === 0 && due > 0) {
      lastsToAge = retireAge + k;
      break;
    }
  }

  const yearsToLife = life - retireAge;
  let factor = 0;
  for (let k = 1; k <= yearsToLife; k++) factor += Math.pow((1 + infl) / (1 + post), k);
  const sustainable = yearsToLife > 0 ? pot / (Math.pow(1 + infl, yearsToRetire) * factor) : NaN;

  return { monthly, withdrawalToday, pot, rows, lastsToAge, sustainable, retireAge, life };
}

/** Official pages behind the facts quoted in the retirement article. */
export const RETIREMENT_SOURCES = {
  review: { checked: "2026-12-10", by: "2027-04-05" },
  note: "Facts on Roth IRAs, UK personal pensions (including SIPPs) and the UK new State Pension quoted in the article, checked 10 December 2026. The calculator itself applies no tax or pension rules.",
  links: [
    { label: "Roth IRAs", publisher: "IRS", url: "https://www.irs.gov/retirement-plans/roth-iras" },
    { label: "Personal pensions: how you can take your pension", publisher: "GOV.UK", url: "https://www.gov.uk/personal-pensions-your-rights/how-you-can-take-pension" },
    { label: "Pensions Tax Manual PTM028000: normal minimum pension age", publisher: "HMRC", url: "https://www.gov.uk/hmrc-internal-manuals/pensions-tax-manual/ptm028000" },
    { label: "The new State Pension: what you'll get", publisher: "GOV.UK", url: "https://www.gov.uk/new-state-pension/what-youll-get" },
    { label: "The new State Pension", publisher: "GOV.UK", url: "https://www.gov.uk/new-state-pension" },
  ],
} as const;
