// Savings goal maths: the monthly deposit needed to reach a target. Shared by
// the savings goal calculator and its article-figure script
// (tools/figures/savings-goal-calculator.mts).
//
// Deposits are made at the END of each month and interest compounds monthly
// at annual rate / 12. The functions in savings.ts and investment.ts assume
// deposits at the START of the month (they are ports of the old pages and
// parity tests depend on them), so they are not reused here.

export type SavingsGoalInput = {
  target: number;
  current: number;
  annualRatePct: number;
  /** Total months to save (years x 12 + extra months). */
  months: number;
};

/** Why these inputs cannot be used, or null when they can. */
export function savingsGoalProblem(x: SavingsGoalInput): string | null {
  if (!Number.isFinite(x.target) || x.target <= 0) return "Enter a savings target above zero.";
  if (!Number.isFinite(x.current) || x.current < 0) return "Enter current savings of zero or more.";
  if (!Number.isFinite(x.annualRatePct) || x.annualRatePct < 0 || x.annualRatePct > 50)
    return "The interest rate must be between 0% and 50%.";
  if (!Number.isFinite(x.months) || !Number.isInteger(x.months) || x.months < 1 || x.months > 1200)
    return "Choose a saving period of at least one month and at most 100 years, in whole months.";
  return null;
}

export type SavingsGoalResult = {
  /** Monthly deposit needed; 0 when current savings alone reach the target. */
  monthly: number;
  /** What current savings grow to on their own by the end. */
  currentGrown: number;
  /** Sum of the monthly deposits. */
  deposited: number;
  /** Balance at the end: the target, or more if no deposits are needed. */
  finalBalance: number;
  /** Interest earned: final balance - current savings - deposits. */
  interest: number;
  /** True when current savings alone reach the target. */
  onTrack: boolean;
};

/**
 * Monthly deposit D such that C(1+i)^n + D((1+i)^n - 1)/i = target,
 * with i = annual rate / 12 and n months; at 0% D = (target - C) / n.
 */
export function savingsGoal(x: SavingsGoalInput): SavingsGoalResult {
  const i = x.annualRatePct / 100 / 12;
  const n = x.months;
  const growth = Math.pow(1 + i, n);
  const currentGrown = x.current * growth;
  const gap = x.target - currentGrown;
  if (gap <= 0) {
    return { monthly: 0, currentGrown, deposited: 0, finalBalance: currentGrown, interest: currentGrown - x.current, onTrack: true };
  }
  const monthly = i === 0 ? gap / n : (gap * i) / (growth - 1);
  const deposited = monthly * n;
  return { monthly, currentGrown, deposited, finalBalance: x.target, interest: x.target - x.current - deposited, onTrack: false };
}

export type SavingsGoalRow = {
  /** Month number at the end of this row (12, 24, ... or the final month). */
  month: number;
  /** Total of monthly deposits so far (excluding starting savings). */
  deposited: number;
  /** Interest earned so far. */
  interest: number;
  balance: number;
};

/**
 * Month-by-month simulation with deposit `monthly` paid at the end of each
 * month, summarized at every 12th month and at the final month.
 */
export function savingsGoalSchedule(current: number, monthly: number, annualRatePct: number, months: number): SavingsGoalRow[] {
  const i = annualRatePct / 100 / 12;
  const rows: SavingsGoalRow[] = [];
  let balance = current;
  let deposited = 0;
  let interest = 0;
  for (let m = 1; m <= months; m++) {
    const earned = balance * i;
    interest += earned;
    balance += earned + monthly;
    deposited += monthly;
    if (m % 12 === 0 || m === months) rows.push({ month: m, deposited, interest, balance });
  }
  return rows;
}
