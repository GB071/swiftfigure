// Written for US readers on 2026-12-10. Every figure comes from
// tools/figures/mortgage-payoff-calculator.mts (which also prints the UK
// overpayment page's figures; both pages share src/formulas/mortgage-overpayment.ts).
// Balances and rates in the examples are labelled as examples, not market
// rates. The prepayment penalty limits are from 12 CFR 1026.43(g), source in
// US_PREPAYMENT_SOURCES. Mortgage recasting is left out: no official source
// on how lenders handle it was verified.
import type { ToolContent } from "@/site/types";
import { US_PREPAYMENT_SOURCES } from "@/formulas/mortgage-overpayment";

const content: ToolContent = {
  h1: "Mortgage Payoff Calculator",
  intro: "See how much sooner you could pay off your mortgage, and how much interest you would save, with extra monthly payments or a lump sum.",
  title: "Mortgage Payoff Calculator - Extra Payments and Lump Sums",
  description:
    "Free mortgage payoff calculator. See your new payoff date, the time saved and the interest you save by paying extra each month or a one-time lump sum.",
  keywords:
    "mortgage payoff calculator, pay off mortgage early calculator, extra mortgage payment calculator, mortgage payoff date, extra principal payment calculator, lump sum mortgage payment, early mortgage payoff",
  features:
    "New payoff date, time saved and interest saved; extra monthly principal payments; a one-time lump sum in any month; balance chart with and without extra payments; year-by-year table; in US dollars",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter what you owe", text: "Type the balance left on your mortgage, the interest rate and the years left on the loan." },
    { name: "Add an extra payment", text: "Enter the extra amount you could pay toward principal each month." },
    { name: "Add a lump sum (optional)", text: "Under More options, enter a one-time payment and the month you would make it." },
    { name: "Read the results", text: "See your new payoff date, the time and interest you save, and the balance by year with and without the extra." },
  ],
  body: [
    { h2: "What this mortgage payoff calculator shows", id: "what" },
    {
      lead: "Every extra dollar you pay toward principal stops earning interest for the lender for the rest of the loan. On an example <strong>$250,000</strong> balance at <strong>6.5%</strong> with <strong>25 years</strong> left, the normal payment is <strong>$1,688.02</strong> a month. Adding <strong>$200</strong> a month pays the loan off in <strong>19 years 6 months</strong>, <strong>5 years 6 months</strong> sooner, and saves <strong>$64,927.88</strong> in interest.",
    },
    {
      p: "The calculator compares two schedules for the loan you have today: the normal one, where you pay the required payment until the end of the term, and one where you add extra payments. It shows the new payoff date, how many months sooner you finish, the interest you save and the balance at the end of every year under both schedules.",
    },
    {
      takeaways: [
        "Extra principal payments shorten the loan; your required monthly payment stays the same.",
        "The earlier you pay extra, the more interest it saves.",
        "$200 a month on the example loan saves $64,927.88 for $46,600.00 of extra payments.",
        "Check your loan has no prepayment penalty, and tell your servicer the extra is for principal.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter the balance you owe today</strong>, not the amount you first borrowed. It is on your monthly mortgage statement.",
        "<strong>Enter your interest rate and the years left.</strong> A 30-year loan taken out five years ago has 25 years left.",
        "<strong>Enter an extra monthly payment.</strong> This is on top of your normal payment and goes straight to principal.",
        "<strong>Add a lump sum if you expect one.</strong> Open More options, enter the amount and the month you would pay it (1 is your next payment).",
        "<strong>Read the results and the table.</strong> The chart shows your balance falling faster than on the normal schedule.",
      ],
    },
    {
      callout: "The calculator covers principal and interest only. Property tax, homeowners insurance and PMI held in escrow are not part of the payoff and are left out. The rate and balance it opens with are examples; enter your own.",
    },

    { h2: "How the payoff is worked out", id: "formula" },
    {
      formula: "M = P × r(1 + r)<sup>n</sup> / ((1 + r)<sup>n</sup> - 1)<br><br>Each month: interest = B × r, then B = B + interest - M - extra",
      where: ["M = normal monthly payment", "P = balance today", "r = annual rate / 12 / 100", "n = months left", "B = balance", "extra = extra payment that month (monthly amount plus any lump sum)"],
    },
    {
      p: "The normal payment is the standard amortizing payment that clears the balance in the months left. The calculator then steps through the loan month by month. Each month's interest is charged on the balance, the normal payment is made, and the extra goes entirely to principal. The loan ends in the month the balance reaches zero; that month's payment is smaller.",
    },
    {
      p: "For the example loan, the first month's interest is $250,000 × 6.5% / 12 = $1,354.17, so $333.85 of the normal payment repays principal. With the $200 extra, $533.85 of principal is repaid that month instead, and the gap widens every month after, because less interest is charged on the lower balance.",
    },

    { h2: "What different extra payments save", id: "extra-table" },
    {
      p: "The example $250,000 balance at 6.5% with 25 years left, normally paid off in 300 payments with $256,405.37 of interest:",
    },
    {
      table: {
        head: ["Extra each month", "Paid off in", "Time saved", "Interest saved"],
        rows: [
          ["$50", "23 yr 4 mo", "1 yr 8 mo", "$20,508.29"],
          ["$100", "21 yr 11 mo", "3 yr 1 mo", "$37,671.20"],
          ["$200", "19 yr 6 mo", "5 yr 6 mo", "$64,927.88"],
          ["$300", "17 yr 8 mo", "7 yr 4 mo", "$85,737.48"],
          ["$500", "14 yr 11 mo", "10 yr 1 mo", "$115,668.35"],
          ["$1,000", "10 yr 10 mo", "14 yr 2 mo", "$157,724.25"],
        ],
        num: [0, 3],
        note: "Example loan, not a quote. Interest saved is the difference in total interest between the normal schedule and paying the extra every month.",
      },
    },

    { h2: "Paying a lump sum", id: "lump-sum" },
    {
      p: "A bonus, tax refund or inheritance can go toward the mortgage in one payment. On the same example loan, with no monthly extra, a lump sum paid with the 12th payment saves:",
    },
    {
      table: {
        head: ["Lump sum in month 12", "Paid off in", "Time saved", "Interest saved"],
        rows: [
          ["$5,000", "23 yr 11 mo", "1 yr 1 mo", "$17,897.27"],
          ["$10,000", "22 yr 10 mo", "2 yr 2 mo", "$34,232.00"],
          ["$25,000", "20 yr 1 mo", "4 yr 11 mo", "$75,678.92"],
        ],
        num: [0, 3],
      },
    },
    {
      p: "Timing matters. $10,000 paid with the first payment saves <strong>$36,746.77</strong>; paid in month 60 it saves <strong>$24,666.09</strong>, because the interest on that money has already been paid for five years. Combine $200 a month with $10,000 in month 12 and the loan is paid off in 18 years 2 months, saving <strong>$86,677.61</strong>.",
    },

    { h2: "Worked examples", id: "examples" },
    { h3: "One extra payment a year" },
    {
      p: "Paying a 13th monthly payment each year is a common way to pay ahead. Spreading it across the year means adding a twelfth of the payment each month: $1,688.02 / 12 = $140.67. On the example loan that pays it off in 20 years 10 months, 4 years 2 months sooner, and saves <strong>$49,727.73</strong>.",
    },
    { h3: "A new 30-year mortgage" },
    {
      p: "An example $400,000 loan at 7% over 30 years has a payment of $2,661.21. An extra $250 a month pays it off in 23 years 3 months, 6 years 9 months early, and saves <strong>$148,714.94</strong> in interest.",
    },

    { h2: "Before you pay extra", id: "before" },
    {
      ul: [
        "<strong>Check for a prepayment penalty.</strong> Your loan documents and Closing Disclosure say whether the loan has one. For loans applied for on or after 10 January 2014, federal rules (Regulation Z) allow a penalty only on a fixed-rate qualified mortgage that is not a higher-priced loan, never after the first three years, and at most 2% of the amount prepaid in the first two years and 1% in the third. On a $10,000 prepayment that is at most $200, then $100.",
        "<strong>Mark extra payments as principal.</strong> Ask your servicer how to make sure extra money reduces principal rather than being held for the next payment.",
        "<strong>Keep an emergency fund first.</strong> Money paid into a mortgage is hard to get back out without selling or borrowing again.",
        "<strong>Compare with other debts.</strong> Credit card or other debt at a higher rate usually costs more than the mortgage, so paying it first saves more.",
        "<strong>Your required payment does not change.</strong> Extra payments shorten the loan, but next month's payment is still due in full.",
      ],
    },
  ],
  sources: US_PREPAYMENT_SOURCES,
  faq: [
    {
      q: "How much sooner will I pay off my mortgage with extra payments?",
      a: "It depends on the balance, rate and years left. On an example $250,000 balance at 6.5% with 25 years left, $100 extra a month pays it off 3 years 1 month sooner and $200 a month 5 years 6 months sooner.",
    },
    {
      q: "Is it better to pay extra monthly or a lump sum?",
      a: "Money saves the most interest the earlier it is paid. A lump sum now beats the same amount spread over later months, but regular extra payments add up: $200 a month on the example loan saves $64,927.88, while a $10,000 lump sum in month 12 saves $34,232.00.",
    },
    {
      q: "Does paying extra lower my monthly payment?",
      a: "No. On a standard US mortgage, extra principal payments shorten the loan and cut the interest, but the required monthly payment stays the same until the loan is paid off.",
    },
    {
      q: "Is there a penalty for paying off a mortgage early?",
      a: "Not all mortgages have one, so check yours. For loans applied for since 10 January 2014, federal rules allow a prepayment penalty only on certain fixed-rate qualified mortgages, only in the first three years, and at most 2% of the amount prepaid in years one and two and 1% in year three.",
    },
    {
      q: "Does the calculator include taxes and insurance?",
      a: "No. It works on principal and interest. Property tax, homeowners insurance and PMI are paid alongside the mortgage and do not change how fast the loan itself is repaid.",
    },
    {
      q: "Why does the first extra payment save so much?",
      a: "Each dollar of principal you repay early stops being charged interest every month until the loan would have ended. A dollar paid in year one avoids interest for many more months than a dollar paid in year twenty.",
    },
  ],
  related: ["financial/mortgage-calculator",
    "financial/loan-calculator",
    "financial/credit-card-payoff-calculator",
    "financial/compound-interest-calculator",
    "financial/savings-goal-calculator", "financial/uk-mortgage-overpayment-calculator"],
};

export default content;
