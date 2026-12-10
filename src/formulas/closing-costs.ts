// US home purchase closing costs: the one-off fees and prepaid items a buyer
// pays at closing, on top of the down payment. Used by the Closing Costs
// Calculator and its figure script (tools/figures/closing-costs-calculator.mts).
//
//   loan amount       = home price - down payment
//   lender fee        = loan amount × origination %
//   transfer tax      = home price × transfer tax %   (entered by the user;
//                       it varies by state and county, so there is no table)
//   prepaid tax       = yearly property tax × months / 12
//   prepaid insurance = yearly homeowners insurance × months / 12
//   prepaid interest  = days × loan amount × yearly rate / 365
//   total             = every item added together
//   cash at closing   = down payment + total
//
// Every default amount in the calculator is an example, not a market figure.
// The page cites the CFPB only for the Loan Estimate and Closing Disclosure
// rules (CLOSING_COSTS_SOURCES below).

export type TaxMode = "pct" | "usd";

export type ClosingInput = {
  price: number;
  downPayment: number;
  /** Mortgage interest rate, % a year. */
  rate: number;
  /** Lender origination fee, % of the loan amount. */
  originationPct: number;
  appraisal: number;
  titleInsurance: number;
  recording: number;
  /** Transfer tax, % of the home price. */
  transferPct: number;
  /** Yearly property tax: % of price ("pct") or dollars a year ("usd"). */
  taxMode: TaxMode;
  taxValue: number;
  taxMonths: number;
  /** Homeowners insurance, dollars a year. */
  insuranceYearly: number;
  insuranceMonths: number;
  /** Days of interest paid at closing, up to the end of that month. */
  interestDays: number;
  /** Anything else: inspection, attorney, HOA transfer, survey... */
  other: number;
};

export type ClosingItem = { key: string; label: string; amount: number };

export const dailyInterest = (loan: number, rate: number) => (loan * rate) / 100 / 365;

export function closingCosts(i: ClosingInput) {
  const loan = Math.max(0, i.price - i.downPayment);
  const yearlyTax = i.taxMode === "pct" ? (i.price * i.taxValue) / 100 : i.taxValue;
  const daily = dailyInterest(loan, i.rate);
  const items: ClosingItem[] = [
    { key: "lender", label: "Lender origination fee", amount: (loan * i.originationPct) / 100 },
    { key: "appraisal", label: "Appraisal", amount: i.appraisal },
    { key: "title", label: "Title insurance", amount: i.titleInsurance },
    { key: "recording", label: "Recording fees", amount: i.recording },
    { key: "transfer", label: "Transfer tax", amount: (i.price * i.transferPct) / 100 },
    { key: "tax", label: "Prepaid property tax", amount: (yearlyTax * i.taxMonths) / 12 },
    { key: "insurance", label: "Prepaid homeowners insurance", amount: (i.insuranceYearly * i.insuranceMonths) / 12 },
    { key: "interest", label: "Prepaid interest", amount: daily * i.interestDays },
    { key: "other", label: "Other costs", amount: i.other },
  ];
  const total = items.reduce((s, x) => s + x.amount, 0);
  return {
    loan,
    yearlyTax,
    dailyInterest: daily,
    items,
    total,
    /** Total closing costs as % of the home price. */
    pctOfPrice: i.price > 0 ? (total / i.price) * 100 : 0,
    cashToClose: i.downPayment + total,
  };
}

/** Reason the inputs cannot be used, or null. */
export function closingProblem(i: ClosingInput): string | null {
  if (!(i.price > 0)) return "Enter a home price above zero.";
  if (!(i.downPayment >= 0)) return "Enter a down payment of zero or more.";
  if (i.downPayment > i.price) return "The down payment cannot be more than the home price.";
  if (!(i.rate >= 0) || i.rate > 30) return "Enter an interest rate between 0% and 30%.";
  if (!(i.originationPct >= 0) || i.originationPct > 10) return "Enter a lender fee between 0% and 10% of the loan.";
  if (!(i.transferPct >= 0) || i.transferPct > 10) return "Enter a transfer tax between 0% and 10% of the price.";
  if (i.taxMode === "pct" && (!(i.taxValue >= 0) || i.taxValue > 10)) return "Enter a property tax between 0% and 10% of the price.";
  if (!(i.taxMonths >= 0) || i.taxMonths > 24) return "Enter between 0 and 24 months of property tax.";
  if (!(i.insuranceMonths >= 0) || i.insuranceMonths > 24) return "Enter between 0 and 24 months of insurance.";
  if (!(i.interestDays >= 0) || i.interestDays > 31) return "Enter between 0 and 31 days of prepaid interest.";
  const money = [i.appraisal, i.titleInsurance, i.recording, i.insuranceYearly, i.other, i.taxMode === "usd" ? i.taxValue : 0];
  if (money.some((x) => !(x >= 0))) return "Enter costs of zero or more.";
  return null;
}

/** Checked 10 December 2026 on consumerfinance.gov. */
export const CLOSING_COSTS_SOURCES = {
  review: { checked: "2026-12-10", by: "2027-12-10" },
  note: "Loan Estimate and Closing Disclosure rules and the list of closing fees, checked on consumerfinance.gov on 10 December 2026. The cost amounts in the calculator are examples you replace with your own quotes.",
  links: [
    { label: "What is a Loan Estimate?", publisher: "Consumer Financial Protection Bureau", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-loan-estimate-en-1995/" },
    { label: "What is a Closing Disclosure?", publisher: "Consumer Financial Protection Bureau", url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-closing-disclosure-en-1983/" },
    {
      label: "What fees or charges are paid when closing on a mortgage and who pays them?",
      publisher: "Consumer Financial Protection Bureau",
      url: "https://www.consumerfinance.gov/ask-cfpb/what-fees-or-charges-are-paid-when-closing-on-a-mortgage-and-who-pays-them-en-1845/",
    },
  ],
};
