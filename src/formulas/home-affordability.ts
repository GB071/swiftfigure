// Home affordability ("how much house can I afford"), US version. Used by the
// Home Affordability Calculator and its figure script
// (tools/figures/home-affordability-calculator.mts).
//
// Method: the monthly housing cost at a home price is
//   principal & interest (src/formulas/loan.ts) + property tax + home
//   insurance + HOA + PMI (when the loan is above 80% of the price),
// and the largest price whose housing cost fits BOTH debt-to-income limits
// is found by bisection:
//   front-end limit: housing <= front% x gross monthly income
//   back-end limit:  housing + other monthly debts <= back% x gross monthly income
//
// Debt-to-income ratio definition (monthly debt payments divided by gross
// monthly income) from the CFPB, checked 2026-12-10:
//   https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/
// The CFPB page says limits differ by loan product and lender and names no
// figure. The default 28% / 36% limits are a common rule of thumb, NOT a law
// or an official guideline; the page and article say so and cite no source
// for them. Property tax, insurance, PMI and rate defaults are examples.
//
// PMI: charged as an annual % of the loan while the loan is above 80% of the
// home price, the same rule as src/formulas/mortgage.ts. The calculator looks
// at the first year's payment only, so PMI cancellation does not matter here.

import { amortizingLoan } from "./loan.ts";
import { annualPropertyTax } from "./mortgage.ts";

export type AffordInput = {
  /** Gross (before tax) income per year. */
  income: number;
  /** Other monthly debt payments: car, student loan, card minimums. */
  debts: number;
  /** Down payment in money. */
  down: number;
  ratePct: number;
  years: number;
  taxMode: "percent" | "amount";
  /** % of the price per year, or money per year. */
  taxValue: number;
  insuranceAnnual: number;
  hoaMonthly: number;
  /** PMI, annual % of the loan, charged when the down payment is below 20%. */
  pmiPct: number;
  /** Front-end (housing) limit, % of gross monthly income. */
  frontPct: number;
  /** Back-end (all debts) limit, % of gross monthly income. */
  backPct: number;
};

export type HousingCost = {
  price: number;
  loan: number;
  principalInterest: number;
  tax: number;
  insurance: number;
  hoa: number;
  pmi: number;
  /** Total monthly housing cost. */
  total: number;
};

/** Monthly housing cost of buying at `price` with the input's down payment. */
export function housingCost(i: AffordInput, price: number): HousingCost {
  const p = Math.max(0, price);
  const loan = Math.max(0, p - Math.max(0, i.down));
  const principalInterest = loan > 0 ? amortizingLoan(loan, i.ratePct, i.years).payment : 0;
  const tax = annualPropertyTax(i.taxMode, i.taxValue, p) / 12;
  const insurance = Math.max(0, i.insuranceAnnual) / 12;
  const hoa = Math.max(0, i.hoaMonthly);
  const pmi = i.pmiPct > 0 && loan > 0.8 * p ? (loan * i.pmiPct) / 100 / 12 : 0;
  return { price: p, loan, principalInterest, tax, insurance, hoa, pmi, total: principalInterest + tax + insurance + hoa + pmi };
}

export type AffordResult = {
  monthlyIncome: number;
  /** Most housing allowed by the front-end limit, per month. */
  frontLimit: number;
  /** Most housing allowed by the back-end limit after other debts, per month. */
  backLimit: number;
  /** The smaller of the two: the housing budget. */
  budget: number;
  /** Which limit sets the budget (front when they are equal). */
  binding: "front" | "back";
  /** Largest affordable price, rounded down to a whole dollar. 0 when nothing fits. */
  maxPrice: number;
  /** True when no price fits: the fixed costs or debts already use the budget. */
  none: boolean;
  /**
   * True when the price stops at the 20% down point because PMI above it
   * would push the payment over the budget.
   */
  pmiStep: boolean;
  /** Down payment actually used (never more than the price). */
  downUsed: number;
  downPct: number;
  cost: HousingCost;
  /** Housing / gross monthly income, %. */
  frontDti: number;
  /** (Housing + other debts) / gross monthly income, %. */
  backDti: number;
};

export function affordability(i: AffordInput): AffordResult {
  const monthlyIncome = Math.max(0, i.income) / 12;
  const frontLimit = (monthlyIncome * i.frontPct) / 100;
  const backLimit = (monthlyIncome * i.backPct) / 100 - Math.max(0, i.debts);
  const budget = Math.min(frontLimit, backLimit);
  const binding = frontLimit <= backLimit ? "front" : "back";
  const fits = (price: number) => housingCost(i, price).total <= budget + 1e-9;

  let maxPrice = 0;
  const none = !fits(0);
  if (!none) {
    // Housing cost never falls as the price rises (PMI only adds a step), so
    // the affordable prices form one range from 0: double to bracket the top,
    // then bisect to under a cent.
    let lo = 0;
    let hi = 1000;
    for (let k = 0; k < 60 && fits(hi); k++) {
      lo = hi;
      hi *= 2;
    }
    for (let k = 0; k < 200 && hi - lo > 0.001; k++) {
      const mid = (lo + hi) / 2;
      if (fits(mid)) lo = mid;
      else hi = mid;
    }
    maxPrice = Math.floor(lo + 1e-6);
  }

  const cost = housingCost(i, maxPrice);
  const pmiStep = !none && cost.pmi === 0 && housingCost(i, maxPrice + 1).pmi > 0 && !fits(maxPrice + 1);
  const downUsed = Math.min(Math.max(0, i.down), maxPrice);
  return {
    monthlyIncome,
    frontLimit,
    backLimit,
    budget,
    binding,
    maxPrice,
    none,
    pmiStep,
    downUsed,
    downPct: maxPrice > 0 ? (downUsed / maxPrice) * 100 : 0,
    cost,
    frontDti: monthlyIncome > 0 ? (cost.total / monthlyIncome) * 100 : 0,
    backDti: monthlyIncome > 0 ? ((cost.total + Math.max(0, i.debts)) / monthlyIncome) * 100 : 0,
  };
}

/** Rate changes shown in the "other rates" table, in percentage points. */
export const RATE_STEPS = [-1, -0.5, 0, 0.5, 1] as const;

/** Reason the inputs cannot be used, or null. */
export function affordProblem(i: AffordInput): string | null {
  if (!(i.income > 0)) return "Enter your yearly income before tax, above zero.";
  if (!(i.debts >= 0)) return "Monthly debt payments cannot be negative.";
  if (!(i.down >= 0)) return "The down payment cannot be negative.";
  if (!(i.ratePct >= 0) || i.ratePct > 30) return "Enter a mortgage rate between 0% and 30%.";
  if (!(i.years > 0) || i.years > 50) return "Enter a loan term between 1 and 50 years.";
  if (!(i.taxValue >= 0) || !(i.insuranceAnnual >= 0) || !(i.hoaMonthly >= 0) || !(i.pmiPct >= 0))
    return "Property tax, insurance, HOA and PMI cannot be negative.";
  if (i.taxMode === "percent" && i.taxValue > 20) return "Enter a property tax rate of 20% or less.";
  if (i.pmiPct > 10) return "Enter a PMI rate of 10% or less.";
  if (!(i.frontPct > 0) || i.frontPct > 100 || !(i.backPct > 0) || i.backPct > 100)
    return "Enter debt-to-income limits between 1% and 100%.";
  return null;
}

// Shown on the page as the article's Sources section.
export const HOME_AFFORDABILITY_SOURCES = {
  review: { checked: "2026-12-10", by: "2027-12-10" },
  note: "Debt-to-income definition from the Consumer Financial Protection Bureau, checked 10 December 2026. The 28% and 36% limits are a common rule of thumb, not a law or an official guideline; lenders set their own limits. The payment uses the standard loan amortization formula.",
  links: [
    {
      label: "What is a debt-to-income ratio?",
      publisher: "Consumer Financial Protection Bureau",
      url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/",
    },
  ],
};
