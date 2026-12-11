// Written for UK readers on 2026-12-10. Every figure comes from
// tools/figures/mortgage-payoff-calculator.mts, which prints the figures for
// this page and the US Mortgage Payoff Calculator (both use
// src/formulas/mortgage-overpayment.ts). Balances and rates are labelled
// examples. The overpayment allowance and early repayment charge are user
// inputs (10% and 2% are examples): they are set by each lender, and no
// official source (FCA, MoneyHelper) could be fetched on 2026-12-10 to cite
// a general rule, so the article says to check the mortgage offer.
import type { ToolContent } from "@/site/types";
import { UK_OVERPAYMENT_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: UK_OVERPAYMENT_SOURCES,
  h1: "UK Mortgage Overpayment Calculator",
  intro: "See how much interest and time you could save by overpaying your mortgage each month or with a lump sum, and whether you would pay an early repayment charge.",
  title: "Mortgage Overpayment Calculator UK - Allowance and ERC",
  description:
    "Free UK mortgage overpayment calculator. See the interest and years you save, cut your term or payment, and check overpayments against your allowance.",
  keywords:
    "mortgage overpayment calculator, overpay mortgage calculator uk, mortgage overpayment calculator uk, early repayment charge calculator, 10% overpayment allowance, reduce mortgage term or payment, lump sum mortgage overpayment",
  features:
    "Monthly overpayments or a one-off lump sum; reduce the term or reduce the monthly payment; yearly overpayment allowance and early repayment charge as your own inputs; warning when a year goes over the allowance; balance chart and year-by-year table; in pounds",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter your mortgage", text: "Type the balance you still owe, your interest rate and the years left." },
    { name: "Choose how you will overpay", text: "Pick a monthly overpayment or a one-off lump sum and enter the amount." },
    { name: "For a lump sum, choose term or payment", text: "Decide whether the lump sum should shorten your mortgage or lower your monthly payment." },
    { name: "Check your allowance", text: "Under More options, enter the overpayment allowance, early repayment charge and years left on your deal from your mortgage offer." },
  ],
  body: [
    { h2: "What this overpayment calculator shows", id: "what" },
    {
      lead: "Overpaying means paying more than your monthly mortgage payment, and every pound of it comes straight off the balance. On an example <strong>£200,000</strong> mortgage at <strong>4.5%</strong> with <strong>25 years</strong> left, the monthly payment is <strong>£1,111.66</strong>. Overpaying <strong>£200</strong> a month clears it in <strong>18 years 11 months</strong>, <strong>6 years 1 month</strong> early, and saves <strong>£36,280.39</strong> in interest.",
    },
    {
      p: "The calculator compares your mortgage with and without overpayments and shows the time and interest you save, the date you would be mortgage-free and the balance at the end of each year. Because many UK fixed-rate and discounted deals limit how much you can overpay before an early repayment charge (ERC) applies, it also checks each year's overpayments against an allowance you enter and shows any charge.",
    },
    {
      takeaways: [
        "Overpayments cut both the interest you pay and the time it takes to clear the mortgage.",
        "Your lender sets how much you can overpay each year without a charge. The 10% here is an example: check your mortgage offer.",
        "Overpaying more than the allowance during your deal can trigger an early repayment charge on the excess.",
        "Reducing the term saves more interest than reducing the monthly payment.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter the balance you owe today.</strong> It is on your annual mortgage statement or your lender's app.",
        "<strong>Enter your interest rate and the years left.</strong> Use the rate you pay now. If your deal ends soon, the rate after it may differ, so treat later years as an estimate.",
        "<strong>Choose Monthly overpayment or One-off lump sum</strong> and enter the amount.",
        "<strong>For a lump sum, pick Reduce the term or Reduce the monthly payment.</strong> Many lenders let you choose.",
        "<strong>Open More options to check charges.</strong> Enter the allowance and the early repayment charge from your mortgage offer and the years left on your deal.",
      ],
    },
    {
      callout: "The calculator starts with a 10% yearly allowance, a 2% early repayment charge and 2 years left on the deal. These are examples, not your lender's terms. Your mortgage offer and your lender set out the real figures.",
      warn: true,
    },

    { h2: "Overpayment allowances and early repayment charges", id: "erc" },
    {
      p: "A fixed-rate, tracker or discounted deal usually comes with an early repayment charge for the length of the deal. Many such deals still let you overpay a set amount each year without the charge, often written as a percentage of the balance. Overpay more than that and the lender can charge a percentage of the excess. After a deal ends, on the lender's standard variable rate, there may be no charge, but check your terms.",
    },
    {
      p: "The calculator works the allowance out on the balance at the start of each year and only during the years left on your deal. With the example £200,000 and a 10% allowance, you could overpay up to <strong>£20,000.00</strong> in the first year. Overpaying £200 a month for the year is £2,400, well inside it. Some lenders measure the allowance against the balance at the start of the deal, or per calendar year, so check how yours does it.",
    },
    { h3: "Example: a lump sum over the allowance" },
    {
      p: "A £30,000 lump sum in the first month is <strong>£10,000</strong> over a 10% allowance of £20,000. At a 2% charge the ERC is <strong>£200.00</strong>. The lump sum still saves <strong>£50,174.85</strong> in interest and 6 years off the term, so the saving after the charge is <strong>£49,974.85</strong>. Paying £20,000 instead stays inside the allowance with no charge and saves £35,778.01. Waiting until the deal ends, in month 25, the full £30,000 carries no charge and saves £44,075.59.",
    },
    { h3: "Example: large regular overpayments" },
    {
      p: "Regular overpayments can go over the allowance too. Overpaying £2,000 a month adds up to £24,000 in the first year, £4,000 over the £20,000 allowance, for a 2% charge of <strong>£80.00</strong>. In the second year the allowance falls to £17,106.81 because the balance is lower, so £6,893.19 is over it and the charge is <strong>£137.86</strong>. The calculator flags each year that goes over.",
    },

    { h2: "Reduce the term or reduce the monthly payment?", id: "term-or-payment" },
    {
      p: "After a lump sum, lenders usually either keep your payment the same so the mortgage ends sooner (reduce the term), or recalculate a lower payment so it ends on the same date (reduce the monthly payment). The calculator recalculates the payment over the months left straight after the lump sum; your lender may do it at a different time.",
    },
    {
      table: {
        head: ["£10,000 lump sum in month 1", "Monthly payment", "Mortgage-free in", "Interest saved"],
        rows: [
          ["No overpayment", "£1,111.66", "25 yr 0 mo", "£0.00"],
          ["Reduce the term", "£1,111.66", "22 yr 10 mo", "£19,196.27"],
          ["Reduce the monthly payment", "£1,055.98", "25 yr 0 mo", "£6,649.50"],
        ],
        num: [1, 3],
        note: "Example £200,000 mortgage at 4.5% with 25 years left.",
      },
    },
    {
      p: "Reducing the term saves <strong>£12,546.77</strong> more interest here, because the balance falls faster. Reducing the payment lowers your monthly payment by <strong>£55.68</strong>, which helps if money is tight. Regular monthly overpayments are modeled as shortening the term.",
    },

    { h2: "What monthly overpayments save", id: "monthly-table" },
    {
      p: "The example £200,000 at 4.5% with 25 years left, normally repaid with £133,499.49 of interest:",
    },
    {
      table: {
        head: ["Overpayment each month", "Mortgage-free in", "Time saved", "Interest saved"],
        rows: [
          ["£100", "21 yr 6 mo", "3 yr 6 mo", "£21,141.79"],
          ["£200", "18 yr 11 mo", "6 yr 1 mo", "£36,280.39"],
          ["£500", "14 yr 0 mo", "11 yr 0 mo", "£63,886.72"],
          ["£1,000", "9 yr 10 mo", "15 yr 2 mo", "£85,960.59"],
        ],
        num: [0, 3],
        note: "Example mortgage, not a quote. None of these goes over a 10% allowance during a 2-year deal.",
      },
    },

    { h2: "How the calculation works", id: "formula" },
    {
      formula: "M = P × r(1 + r)<sup>n</sup> / ((1 + r)<sup>n</sup> - 1)<br><br>Allowance in a year = A% × balance at the start of the year<br>ERC = C% × (overpayments in the year - allowance), if above zero",
      where: ["M = monthly payment", "P = balance today", "r = annual rate / 12 / 100", "n = months left", "A = allowance percentage", "C = early repayment charge percentage"],
    },
    {
      p: "Interest is charged monthly on the balance. Each month the normal payment is made and the overpayment comes off the balance in full. The early repayment charge is shown as a separate cost; it does not reduce the overpayment. If your lender works out interest daily, an overpayment made early in the month can save slightly more than shown.",
    },

    { h2: "Before you overpay", id: "before" },
    {
      ul: [
        "<strong>Read your mortgage offer.</strong> It states the early repayment charge, how long it lasts and any overpayment allowance.",
        "<strong>Keep some savings you can reach.</strong> Overpayments are usually hard to take back unless your mortgage has a payment holiday or borrow-back feature.",
        "<strong>Compare with savings rates and other debts.</strong> Paying off a credit card or loan at a higher rate first usually saves more.",
        "<strong>Tell your lender what you want.</strong> Say whether a lump sum should reduce the term or the payment.",
        "<strong>Think about remortgaging.</strong> A lower balance can mean a lower loan-to-value when your deal ends.",
      ],
    },
  ],
  faq: [
    {
      q: "How much can I overpay my mortgage without a penalty?",
      a: "It depends on your lender and deal. Many fixed and discounted deals allow a set amount each year, often a percentage of the balance, without an early repayment charge. The figure is in your mortgage offer; the calculator's 10% is only an example.",
    },
    {
      q: "What is an early repayment charge?",
      a: "A fee some lenders charge if you repay more than allowed, or the whole mortgage, during a deal. It is usually a percentage of the amount repaid. With a 2% charge, overpaying £10,000 above your allowance would cost £200.",
    },
    {
      q: "Is it better to reduce my term or my monthly payment?",
      a: "Reducing the term saves more interest. On an example £200,000 mortgage at 4.5%, a £10,000 lump sum saves £19,196.27 when it shortens the term, against £6,649.50 when it lowers the payment by £55.68 a month.",
    },
    {
      q: "How much will overpaying £200 a month save?",
      a: "On an example £200,000 mortgage at 4.5% with 25 years left, £200 a month saves £36,280.39 in interest and clears the mortgage 6 years 1 month early.",
    },
    {
      q: "Does the allowance reset each year?",
      a: "Usually it applies per year of the deal, but lenders differ: some use the balance at the start of each year, some the balance when the deal began, some a calendar year. The calculator uses the balance at the start of each year.",
    },
    {
      q: "Can I overpay after my fixed rate ends?",
      a: "Often the early repayment charge only lasts as long as the deal, so once it ends you may be able to overpay more freely. Check your terms before making a large payment.",
    },
  ],
  related: ["financial/mortgage-calculator",
    "financial/stamp-duty-calculator",
    "financial/uk-take-home-pay-calculator",
    "financial/savings-calculator",
    "financial/rental-yield-calculator", "financial/mortgage-payoff-calculator", "financial/uk-mortgage-calculator"],
};

export default content;
