// Written for US readers on 2026-12-10. Every figure comes from
// tools/figures/closing-costs-calculator.mts. All fees, rates and prices in
// the examples are labelled as examples, never as typical or market figures.
// Loan Estimate and Closing Disclosure facts come only from the CFPB pages in
// CLOSING_COSTS_SOURCES, checked 10 December 2026.
import type { ToolContent } from "@/site/types";
import { CLOSING_COSTS_SOURCES } from "@/formulas/closing-costs";

const content: ToolContent = {
  h1: "Closing Costs Calculator",
  intro: "Add up the fees and prepaid items due when you buy a home in the US and see the cash you need at closing.",
  title: "Closing Costs Calculator - Cash Needed to Close on a Home",
  description:
    "US closing costs calculator. Add lender fees, title, transfer tax and prepaid tax, insurance and interest to see total closing costs and cash to close.",
  keywords:
    "closing costs calculator, cash to close calculator, home closing costs, buyer closing costs, how much are closing costs, prepaid interest calculator, mortgage closing costs, loan estimate",
  features:
    "Total closing costs from home price, down payment and rate; lender origination fee as a percent of the loan; appraisal, title insurance and recording fees; transfer tax as a percent of the price; prepaid property tax, homeowners insurance and daily interest; total as a percent of the price; cash needed at closing; itemized breakdown table",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter the home price and down payment", text: "Type the price you expect to pay and your down payment. The loan amount is worked out for you." },
    { name: "Enter the mortgage rate", text: "The rate sets the prepaid interest you pay from the closing day to the end of that month." },
    { name: "Replace the example costs", text: "Open More options and enter the fees from your Loan Estimate or your own quotes, including any transfer tax in your state and county." },
    { name: "Read the cash to close", text: "See total closing costs, their share of the price and the cash needed at closing, with every item in the table." },
  ],
  body: [
    { h2: "What this closing costs calculator shows", id: "what" },
    {
      lead: "Buying a home costs more than the down payment. At closing you also pay lender fees, title and government charges, and some costs in advance. In the default example, a <strong>$400,000</strong> home with <strong>$80,000</strong> down has closing costs of <strong>$9,104.79</strong>, which is <strong>2.28%</strong> of the price, so the cash needed at closing is <strong>$89,104.79</strong>.",
    },
    {
      p: "The calculator adds up each cost, shows the total as a percentage of the home price and adds the down payment to give the cash you need to bring to closing. The table below the result lists every item and how it was worked out.",
    },
    {
      callout: "Every starting amount in the calculator is an example, not a typical or average figure. Fees, transfer taxes and property taxes vary by lender, state and county. Replace the examples with the figures on your Loan Estimate or with your own quotes.",
    },
    {
      takeaways: [
        "Cash needed at closing = down payment + total closing costs.",
        "The lender origination fee is a percent of the loan amount, so a bigger down payment lowers it.",
        "Transfer tax, if your state or county charges one, is a percent of the price.",
        "Prepaid items (property tax, insurance and interest) are part of the cash you bring, even though they are not fees.",
        "Your lender must give you a Loan Estimate within three business days of receiving your application.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter the home price and down payment.</strong> The loan amount appears under the down payment.",
        "<strong>Enter your mortgage rate.</strong> It is used for the prepaid interest only.",
        "<strong>Open More options.</strong> Enter the lender fee, appraisal, title insurance, recording fees and transfer tax from your Loan Estimate or quotes. Enter your yearly property tax as a percent of the price or in dollars, and how many months are collected at closing.",
        "<strong>Read the results.</strong> The headline is the total closing costs. Cash needed at closing adds your down payment. The breakdown table shows each cost and its share of the total.",
      ],
    },

    { h2: "The closing costs formula", id: "formula" },
    {
      formula:
        "Loan = Price - Down payment<br>Lender fee = Loan × origination %<br>Transfer tax = Price × transfer tax %<br>Prepaid tax = Yearly property tax × months / 12<br>Prepaid insurance = Yearly insurance × months / 12<br>Prepaid interest = Days × Loan × rate / 365<br><br>Total = sum of every cost<br>Cash at closing = Down payment + Total",
      where: ["Price = the home price", "rate = the mortgage interest rate per year", "Days = days from closing to the end of that month"],
    },
    {
      p: "In the default example the loan is $400,000 - $80,000 = <strong>$320,000</strong>. A 1% lender fee is <strong>$3,200.00</strong>. Property tax of 1% of the price is $4,000.00 a year, so three months is <strong>$1,000.00</strong>. Twelve months of a $1,800 insurance premium is <strong>$1,800.00</strong>. Interest at 6.5% on $320,000 is <strong>$56.99</strong> a day, so 15 days is <strong>$854.79</strong> (the calculator keeps every decimal until the end). With an appraisal of $600, title insurance of $1,500, recording fees of $150 and no transfer tax, the total is <strong>$9,104.79</strong>.",
    },

    { h2: "The default example, item by item", id: "breakdown" },
    {
      p: "Every figure here is an example. Your own costs will be different.",
    },
    {
      table: {
        head: ["Cost", "Example input", "Amount", "Share of total"],
        rows: [
          ["Lender origination fee", "1% of the $320,000 loan", "$3,200.00", "35.15%"],
          ["Appraisal", "$600", "$600.00", "6.59%"],
          ["Title insurance", "$1,500", "$1,500.00", "16.47%"],
          ["Recording fees", "$150", "$150.00", "1.65%"],
          ["Transfer tax", "0% of the price", "$0.00", "0.00%"],
          ["Prepaid property tax", "3 months of $4,000 a year", "$1,000.00", "10.98%"],
          ["Prepaid homeowners insurance", "12 months of $1,800 a year", "$1,800.00", "19.77%"],
          ["Prepaid interest", "15 days at 6.5%", "$854.79", "9.39%"],
          ["<strong>Total closing costs</strong>", "2.28% of the price", "<strong>$9,104.79</strong>", "100%"],
        ],
        num: [2, 3],
        note: "Cash needed at closing: $80,000 down payment + $9,104.79 = $89,104.79.",
      },
    },

    { h2: "Closing costs and the down payment", id: "down-payment" },
    {
      p: "A smaller down payment means a bigger loan, so the lender fee and the prepaid interest go up, while the cash you need at closing goes down. On the same $400,000 home with the same example costs:",
    },
    {
      table: {
        head: ["Down payment", "Loan amount", "Closing costs", "Cash needed at closing"],
        rows: [
          ["3.5% ($14,000)", "$386,000", "$9,941.10", "$23,941.10"],
          ["5% ($20,000)", "$380,000", "$9,865.07", "$29,865.07"],
          ["10% ($40,000)", "$360,000", "$9,611.64", "$49,611.64"],
          ["20% ($80,000)", "$320,000", "$9,104.79", "$89,104.79"],
        ],
        num: [1, 2, 3],
        note: "Example costs only. A smaller down payment may also bring mortgage insurance, which this calculator does not include; add it under Other costs if your Loan Estimate shows an upfront amount.",
      },
    },

    { h2: "Prepaid interest and the closing date", id: "prepaid-interest" },
    {
      p: "Prepaid interest covers the days from closing to the end of that month. On the default $320,000 loan at 6.5%, each day costs $56.99, so the closing date changes the cash you need:",
    },
    {
      table: {
        head: ["Days of prepaid interest", "Prepaid interest"],
        rows: [
          ["1", "$56.99"],
          ["5", "$284.93"],
          ["10", "$569.86"],
          ["15", "$854.79"],
          ["20", "$1,139.73"],
          ["25", "$1,424.66"],
          ["30", "$1,709.59"],
        ],
        num: [0, 1],
        note: "This calculator divides the yearly rate by 365. Your lender's figure on the Loan Estimate or Closing Disclosure is the one that counts.",
      },
    },

    { h2: "The Loan Estimate and the Closing Disclosure", id: "loan-estimate" },
    {
      p: "Two forms from your lender show your closing costs. The Consumer Financial Protection Bureau (CFPB) describes them like this:",
    },
    {
      ul: [
        "<strong>Loan Estimate.</strong> A three-page form you receive after applying for a mortgage. The lender must provide it within three business days of receiving your application. It shows the estimated interest rate, monthly payment and total closing costs for the loan, and the estimated costs of taxes and insurance.",
        "<strong>Closing Disclosure.</strong> A five-page form with the final details of the mortgage you chose, including the loan terms, your projected monthly payments and how much you will pay in fees and other closing costs. The lender must give it to you at least three business days before you close, which gives you time to compare the final terms and costs with the Loan Estimate.",
      ],
    },
    {
      p: "The CFPB lists appraisal fees, tax service fees, title insurance, government taxes and prepaid expenses such as property taxes, homeowners insurance and interest until your first payment among the costs paid at closing. It also notes that a seller or lender credit is not free: the seller may raise the price, and a lender may raise the loan amount or the interest rate. Enter the numbers from your own Loan Estimate here to see them added up with your down payment.",
    },

    { h2: "Worked examples", id: "examples" },
    { h3: "A $300,000 home with a transfer tax" },
    {
      p: "A buyer puts 10% ($30,000) down on a $300,000 home, so the loan is $270,000 at an example rate of 7%. With a 1% lender fee ($2,700.00), a $600 appraisal, $1,500 title insurance, $150 recording fees, a 1% transfer tax ($3,000.00), two months of a $3,600 yearly property tax ($600.00), a $1,500 yearly insurance premium and 20 days of interest ($1,035.62), closing costs are <strong>$11,085.62</strong>, or <strong>3.70%</strong> of the price. Cash needed at closing is <strong>$41,085.62</strong>.",
    },
    { h3: "A $650,000 home closing near the end of the month" },
    {
      p: "With 25% ($162,500) down the loan is $487,500 at an example rate of 6%. A 0.5% lender fee ($2,437.50), a $750 appraisal, $2,500 title insurance, $200 recording fees, a 0.4% transfer tax ($2,600.00), six months of property tax at 1.2% of the price ($3,900.00), a $2,400 insurance premium, only 5 days of interest ($400.68) and $1,200 of other costs add up to <strong>$16,388.18</strong>, or <strong>2.52%</strong> of the price. Cash needed at closing is <strong>$178,888.18</strong>.",
    },

    { h2: "What the calculator leaves out", id: "limits" },
    {
      ul: [
        "<strong>State and county rules.</strong> There is no table of transfer taxes or property tax rates. Enter your own from your county, your Loan Estimate or your agent.",
        "<strong>Mortgage insurance and points.</strong> Add any upfront mortgage insurance or discount points under Other costs.",
        "<strong>Credits.</strong> Seller or lender credits lower the cash you bring. Subtract them yourself, keeping in mind that the CFPB notes they are often paid for through a higher price, loan amount or rate.",
      ],
    },
  ],
  sources: CLOSING_COSTS_SOURCES,
  faq: [
    {
      q: "How do I work out my closing costs?",
      a: "Add the lender fees, appraisal, title insurance, recording fees, any transfer tax and the prepaid property tax, insurance and interest. In the default example on a $400,000 home with $80,000 down, these come to $9,104.79, which is 2.28% of the price.",
    },
    {
      q: "What is the cash needed at closing?",
      a: "Your down payment plus your total closing costs. In the default example that is $80,000 + $9,104.79 = $89,104.79. Any seller or lender credits lower the amount you bring on the day.",
    },
    {
      q: "When do I get a Loan Estimate?",
      a: "According to the CFPB, the lender must provide a Loan Estimate within three business days of receiving your mortgage application. It shows the estimated rate, monthly payment and total closing costs.",
    },
    {
      q: "When do I get the Closing Disclosure?",
      a: "The CFPB says the lender must give you the Closing Disclosure at least three business days before you close, so you have time to compare the final terms and costs with your Loan Estimate.",
    },
    {
      q: "How is prepaid interest worked out?",
      a: "The loan amount times the yearly rate, divided by 365, gives the interest for one day. Multiply by the days from closing to the end of the month. On a $320,000 loan at 6.5% that is $56.99 a day, or $854.79 for 15 days.",
    },
    {
      q: "Are the starting amounts typical closing costs?",
      a: "No. They are examples so the calculator shows a result straight away. Fees and taxes vary by lender, state and county, so enter the figures from your Loan Estimate or your own quotes.",
    },
    {
      q: "Does the calculator know my state's transfer tax?",
      a: "No. Whether a transfer tax applies, and at what rate, depends on where the home is, so enter the rate that applies to you as a percent of the price, or 0 if there is none.",
    },
  ],
  related: [
    "financial/mortgage-calculator",
    "financial/home-affordability-calculator",
    "financial/rent-vs-buy-calculator",
    "financial/mortgage-payoff-calculator",
    "financial/stamp-duty-calculator",
  ],
};

export default content;
