// Rental yield: the rent a property earns each year as a percentage of its
// price. Used by the Rental Yield Calculator and its figure script
// (tools/figures/rental-yield-calculator.mts).
//
//   gross yield    = yearly rent / price
//   net yield      = (rent collected - yearly costs) / price
//   cash-on-cash   = (net income - mortgage payments for the year) / cash put in
//
// Yearly rent is twelve months of rent. Rent collected leaves out the months
// the property stands empty, so empty months lower the net figures but not
// the gross yield (which is quoted on a full year's rent).

export type RentalInput = {
  /** Price paid or current value of the property. */
  price: number;
  monthlyRent: number;
  /** Insurance, repairs, letting fees, service charge, property tax... */
  yearlyCosts: number;
  /** Months per year with no tenant, 0-12. */
  emptyMonths: number;
  /** Deposit plus buying costs; 0 to skip cash-on-cash. */
  cashInvested: number;
  monthlyMortgage: number;
};

export function rentalYield(i: RentalInput) {
  const yearlyRent = i.monthlyRent * 12;
  const rentCollected = i.monthlyRent * (12 - i.emptyMonths);
  const netIncome = rentCollected - i.yearlyCosts;
  const yearlyMortgage = i.monthlyMortgage * 12;
  const cashFlow = netIncome - yearlyMortgage;
  return {
    yearlyRent,
    rentLost: yearlyRent - rentCollected,
    rentCollected,
    netIncome,
    yearlyMortgage,
    /** Net income after mortgage payments, for the year. */
    cashFlow,
    grossYield: i.price > 0 ? (yearlyRent / i.price) * 100 : 0,
    netYield: i.price > 0 ? (netIncome / i.price) * 100 : 0,
    /** Percent, or null when no cash invested is entered. */
    cashOnCash: i.cashInvested > 0 ? (cashFlow / i.cashInvested) * 100 : null,
  };
}

/** Gross yield in percent for a monthly rent at a price. */
export const grossYield = (monthlyRent: number, price: number) => (price > 0 ? ((monthlyRent * 12) / price) * 100 : 0);

/** Monthly rent needed for a target gross yield (percent). */
export const rentForYield = (yieldPct: number, price: number) => (price * yieldPct) / 100 / 12;

/** Reason the inputs cannot be used, or null. */
export function rentalProblem(i: RentalInput): string | null {
  if (!(i.price > 0)) return "Enter the property price above zero.";
  if (!(i.monthlyRent > 0)) return "Enter the monthly rent above zero.";
  if (!(i.yearlyCosts >= 0)) return "Yearly costs cannot be negative.";
  if (!(i.emptyMonths >= 0) || i.emptyMonths > 12) return "Empty months must be between 0 and 12.";
  if (!(i.cashInvested >= 0)) return "Cash you put in cannot be negative.";
  if (!(i.monthlyMortgage >= 0)) return "The mortgage payment cannot be negative.";
  return null;
}
