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
  const r = pre / 12;
  const n = yearsToRetire * 12;
  let monthly = r === 0 ? (n ? shortfall / n : 0) : (shortfall * r) / ((Math.pow(1 + r, n) - 1) * (1 + r));
  if (!isFinite(monthly)) monthly = 0;
  const ownMoney = monthly * n + x.saved;
  return { needed, futureExpense, yearsInRetirement, yearsToRetire, monthly, ownMoney };
}
