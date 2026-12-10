// Rent vs buy: the net cost of buying a home and of renting one over the same
// stay, year by year. Used by the Rent vs Buy Calculator and its figure script
// (tools/figures/rent-vs-buy-calculator.mts), so the article's numbers are the
// calculator's numbers.
//
// Method (also explained in the article):
// - Both paths spend the same money each month. The buyer pays the deposit and
//   buying costs on day one, then the mortgage payment and owner costs; the
//   renter pays rent. Whoever spends less in a month invests the difference.
//   The renter also invests, on day one, the deposit and buying costs they did
//   not spend.
// - Net cost of buying after year y = deposit + buying costs + mortgage
//   payments + owner costs - (home value - loan balance - selling costs) -
//   growth on the buyer's invested savings.
// - Net cost of renting after year y = rent paid - growth on the renter's
//   invested savings.
// - Each year is measured as if the home were sold at the end of that year.
//
// Timing: rent and owner costs are fixed within a year and rise once a year;
// owner costs are a % of the home's value at the start of the year. Home
// value grows once a year. The mortgage is the usual fixed monthly payment
// (src/formulas/loan.ts). Invested money grows monthly at the rate that gives
// the yearly return entered; the month's saving is added at the end of the
// month. The defaults are example assumptions, not forecasts.

import { amortizationSchedule, amortizingLoan } from "./loan.ts";

export type RentBuyInput = {
  homePrice: number;
  deposit: number;
  /** Mortgage interest rate, % a year. */
  ratePct: number;
  /** Rent per month in the first year. */
  monthlyRent: number;
  /** Years you plan to stay (whole years). */
  years: number;
  /** Mortgage term in years. */
  termYears: number;
  /** Home price growth, % a year. */
  homeGrowthPct: number;
  /** Rent increase, % a year. */
  rentIncreasePct: number;
  /** Return on invested money, % a year. */
  investReturnPct: number;
  /** Buying costs, % of the price, paid on day one. */
  buyingCostsPct: number;
  /** Selling costs, % of the home's value when sold. */
  sellingCostsPct: number;
  /** Maintenance, insurance and property tax, % of the home's value a year. */
  ownerCostsPct: number;
};

export type RentBuyYear = {
  year: number;
  /** Rent paid in this year. */
  rent: number;
  /** Mortgage payments in this year. */
  mortgage: number;
  /** Owner costs in this year. */
  ownerCosts: number;
  homeValue: number;
  loanBalance: number;
  sellingCosts: number;
  /** Home value - loan balance - selling costs, if sold at the end of the year. */
  equity: number;
  /** Value of the renter's invested savings (deposit, buying costs and monthly savings, plus growth). */
  renterInvestments: number;
  /** Value of the buyer's invested monthly savings, plus growth. */
  buyerInvestments: number;
  /** Totals from the start to the end of this year. */
  totalRent: number;
  totalMortgage: number;
  totalOwnerCosts: number;
  renterGrowth: number;
  buyerGrowth: number;
  /** Net cost of each path so far. */
  rentNetCost: number;
  buyNetCost: number;
};

export type RentBuyResult = {
  loan: number;
  monthlyPayment: number;
  buyingCosts: number;
  rows: RentBuyYear[];
  /** The last row: the whole stay. */
  final: RentBuyYear;
  /** rentNetCost - buyNetCost at the end of the stay: above zero means buying is cheaper. */
  buyingSaves: number;
  /** First year in which buying has the lower net cost, or null if none within the stay. */
  breakEvenYear: number | null;
};

/** Monthly growth rate that compounds to `yearlyPct` over 12 months. */
export const monthlyRate = (yearlyPct: number) => Math.pow(1 + yearlyPct / 100, 1 / 12) - 1;

export function rentVsBuy(i: RentBuyInput): RentBuyResult {
  const years = Math.max(0, Math.floor(i.years));
  const term = Math.max(0, Math.floor(i.termYears));
  const loan = Math.max(0, i.homePrice - i.deposit);
  const monthlyPayment = amortizingLoan(loan, i.ratePct, term).payment;
  const schedule = amortizationSchedule(loan, i.ratePct, term);
  const buyingCosts = (i.homePrice * i.buyingCostsPct) / 100;
  const m = monthlyRate(i.investReturnPct);

  let renterInv = i.deposit + buyingCosts;
  let renterIn = renterInv;
  let buyerInv = 0;
  let buyerIn = 0;
  let totalRent = 0, totalMortgage = 0, totalOwner = 0;
  const rows: RentBuyYear[] = [];

  for (let y = 1; y <= years; y++) {
    const rentMonth = i.monthlyRent * Math.pow(1 + i.rentIncreasePct / 100, y - 1);
    const valueStart = i.homePrice * Math.pow(1 + i.homeGrowthPct / 100, y - 1);
    const ownerYear = (valueStart * i.ownerCostsPct) / 100;
    const payMonth = y <= term ? monthlyPayment : 0;
    const buyMonth = payMonth + ownerYear / 12;
    const diff = buyMonth - rentMonth;
    for (let k = 0; k < 12; k++) {
      renterInv = renterInv * (1 + m) + Math.max(0, diff);
      buyerInv = buyerInv * (1 + m) + Math.max(0, -diff);
    }
    renterIn += 12 * Math.max(0, diff);
    buyerIn += 12 * Math.max(0, -diff);
    totalRent += 12 * rentMonth;
    totalMortgage += 12 * payMonth;
    totalOwner += ownerYear;

    const homeValue = i.homePrice * Math.pow(1 + i.homeGrowthPct / 100, y);
    const loanBalance = y <= term ? Math.max(0, schedule[y - 1]?.balance ?? 0) : 0;
    const sellingCosts = (homeValue * i.sellingCostsPct) / 100;
    const equity = homeValue - loanBalance - sellingCosts;
    const renterGrowth = renterInv - renterIn;
    const buyerGrowth = buyerInv - buyerIn;
    rows.push({
      year: y,
      rent: 12 * rentMonth,
      mortgage: 12 * payMonth,
      ownerCosts: ownerYear,
      homeValue,
      loanBalance,
      sellingCosts,
      equity,
      renterInvestments: renterInv,
      buyerInvestments: buyerInv,
      totalRent,
      totalMortgage,
      totalOwnerCosts: totalOwner,
      renterGrowth,
      buyerGrowth,
      rentNetCost: totalRent - renterGrowth,
      buyNetCost: i.deposit + buyingCosts + totalMortgage + totalOwner - equity - buyerGrowth,
    });
  }

  const final = rows[rows.length - 1];
  const be = rows.find((r) => r.buyNetCost < r.rentNetCost);
  return {
    loan,
    monthlyPayment,
    buyingCosts,
    rows,
    final,
    buyingSaves: final ? final.rentNetCost - final.buyNetCost : 0,
    breakEvenYear: be ? be.year : null,
  };
}

/** Reason the inputs cannot be used, or null. */
export function rentBuyProblem(i: RentBuyInput): string | null {
  if (!(i.homePrice > 0)) return "Enter a home price above zero.";
  if (!(i.deposit >= 0) || i.deposit > i.homePrice) return "Enter a deposit between zero and the home price.";
  if (!(i.ratePct >= 0) || i.ratePct > 30) return "Enter a mortgage rate between 0% and 30%.";
  if (!(i.monthlyRent > 0)) return "Enter a monthly rent above zero.";
  if (!(i.years >= 1) || i.years > 40) return "Enter a stay of 1 to 40 years.";
  if (i.deposit < i.homePrice && (!(i.termYears >= 1) || i.termYears > 40)) return "Enter a mortgage term of 1 to 40 years.";
  for (const [v, name] of [
    [i.homeGrowthPct, "home price growth"],
    [i.rentIncreasePct, "rent increase"],
    [i.investReturnPct, "investment return"],
  ] as const) {
    if (!(v > -50) || v > 50) return `Enter a ${name} between -50% and 50% a year.`;
  }
  for (const [v, name] of [
    [i.buyingCostsPct, "buying costs"],
    [i.sellingCostsPct, "selling costs"],
    [i.ownerCostsPct, "yearly owner costs"],
  ] as const) {
    if (!(v >= 0) || v > 50) return `Enter ${name} between 0% and 50%.`;
  }
  return null;
}
