// Written for US readers on 2026-12-10. Every figure comes from
// tools/figures/home-affordability-calculator.mts. The mortgage rate, property
// tax, insurance and PMI in the examples are labelled as examples, and the
// 28% / 36% limits as a rule of thumb, never as official limits.
import type { ToolContent } from "@/site/types";
import { HOME_AFFORDABILITY_SOURCES } from "@/formulas/home-affordability";

const content: ToolContent = {
  h1: "Home Affordability Calculator",
  intro: "See how much house you can afford from your income, monthly debts, down payment and mortgage rate, with the full monthly payment.",
  title: "Home Affordability Calculator - How Much House Can I Afford?",
  description:
    "Free US home affordability calculator. Enter income, debts, down payment and rate to see the home price you can afford and your debt-to-income ratios.",
  keywords:
    "home affordability calculator, how much house can i afford, house affordability calculator, mortgage affordability calculator, debt to income ratio calculator, 28/36 rule, how much mortgage can i afford",
  features:
    "Maximum home price from income, debts, down payment and rate; property tax, home insurance, HOA and PMI in the payment; front-end and back-end debt-to-income limits you can change; shows which limit sets the price; price at other mortgage rates; shareable link",
  appCategory: "FinanceApplication",
  howto: [
    { name: "Enter your income", text: "Type your yearly income before tax. For a joint mortgage, add both incomes." },
    { name: "Add your monthly debts", text: "Enter what you pay each month on car loans, student loans and credit card minimums." },
    { name: "Enter the down payment and rate", text: "Type the cash you will put down and the mortgage rate you expect." },
    { name: "Read the price", text: "See the highest home price that fits both debt-to-income limits, the monthly payment and the price at other rates." },
  ],
  body: [
    { h2: "What this home affordability calculator shows", id: "what" },
    {
      lead: "The calculator finds the highest home price whose full monthly payment fits within two debt-to-income limits. With an income of <strong>$90,000</strong>, <strong>$500</strong> a month of other debts, a <strong>$40,000</strong> down payment and an example rate of <strong>6.5%</strong>, the answer is a home of about <strong>$296,471</strong>, with a monthly payment of <strong>$2,099.99</strong>.",
    },
    {
      p: "The monthly payment counts everything a lender looks at for housing: principal and interest, property tax, home insurance, HOA fees and private mortgage insurance (PMI) when you put down less than 20%. The calculator shows the loan amount, each part of the payment, both debt-to-income ratios at that price and which limit stopped the price going higher. A table below the result shows how the price changes if the rate is half a point or a point lower or higher.",
    },
    {
      callout: "This is an estimate, not a loan offer. Lenders set their own limits by loan type and also look at your credit history, savings and job. Use the result as a starting point before you talk to a lender.",
    },
    {
      takeaways: [
        "Debt-to-income ratio = monthly debt payments / gross monthly income.",
        "Front-end ratio: housing payment only. Back-end ratio: housing plus all other debts.",
        "28% front-end and 36% back-end is a common rule of thumb, not a law.",
        "The lower of the two limits sets the price.",
        "On the example, a rate 1 point lower raises the price by $23,797.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Enter your yearly income before tax.</strong> Use gross income, the figure before tax and other deductions. For a joint mortgage, add both incomes.",
        "<strong>Enter your monthly debt payments.</strong> Car loans, student loans, personal loans and the minimum payment on each credit card. Do not include rent you will stop paying, or bills such as utilities and phone.",
        "<strong>Enter your down payment.</strong> The cash you will put toward the price. Keep closing costs separate.",
        "<strong>Enter the mortgage rate.</strong> The rate opens at an example of 6.5%. Use a rate a lender has quoted you if you have one.",
        "<strong>Open More options</strong> to change the loan term, property tax, home insurance, HOA fees, PMI rate and the two debt-to-income limits.",
      ],
    },

    { h2: "Debt-to-income ratio explained", id: "dti" },
    {
      p: "The Consumer Financial Protection Bureau defines your debt-to-income ratio (DTI) as all your monthly debt payments divided by your gross monthly income. In its example, $2,000 of monthly debts on a gross monthly income of $6,000 is a DTI of 33%. Some lenders and loan programs look at two versions:",
    },
    {
      ul: [
        "<strong>Front-end ratio (housing ratio):</strong> the monthly housing payment alone, as a share of gross monthly income.",
        "<strong>Back-end ratio (total debt ratio):</strong> the housing payment plus every other monthly debt payment, as a share of gross monthly income.",
      ],
    },
    {
      p: "A common rule of thumb is to keep the front-end ratio at or below <strong>28%</strong> and the back-end ratio at or below <strong>36%</strong>. These are the calculator's starting limits. They are not a law or an official guideline: the CFPB notes that different loan products and lenders have different limits. Change them in More options to match what your lender tells you.",
    },
    {
      p: "On a $90,000 income, gross monthly income is $7,500. The 28% limit allows a housing payment of $2,100.00 a month. The 36% limit allows $2,700.00 for all debts, so with $500 of other debts it leaves $2,200.00 for housing. The lower figure, $2,100.00, is the budget, and the front-end limit sets the price.",
    },

    { h2: "How the calculator works", id: "formula" },
    {
      formula:
        "Budget = min( F × I, B × I - D )<br><br>Housing(P) = P&amp;I(P - DP) + T(P) + H + A + PMI(P)<br><br>Price = highest P with Housing(P) ≤ Budget",
      where: [
        "I = gross monthly income (yearly income / 12)",
        "F, B = front-end and back-end limits (28% and 36% by default)",
        "D = other monthly debt payments",
        "P = home price, DP = down payment",
        "P&amp;I = monthly principal and interest on the loan P - DP",
        "T = property tax per month, H = home insurance per month, A = HOA fees per month",
        "PMI = loan × PMI rate / 12, only while the loan is above 80% of the price",
      ],
    },
    {
      p: "Principal and interest use the standard loan payment formula: loan × r / (1 - (1 + r)<sup>-n</sup>), where r is the yearly rate / 12 and n is the number of monthly payments. Because the property tax and PMI also grow with the price, there is no simple formula for the answer. The calculator searches for it by halving the range of possible prices until it is within a cent, then rounds down to a whole dollar.",
    },
    {
      p: "On the example, the $296,471 home needs a loan of $256,471 (the down payment is 13.5% of the price). The payment is $1,621.07 principal and interest, $247.06 property tax at an example 1% a year, $125.00 insurance at an example $1,500 a year and $106.86 PMI at an example 0.5% a year: <strong>$2,099.99</strong>. That is a front-end ratio of 28.0% and a back-end ratio of 34.7%.",
    },

    { h2: "Price you can afford at other rates", id: "rates" },
    {
      p: "The same example ($90,000 income, $500 debts, $40,000 down, 30 years, 1% property tax, $1,500 insurance, 0.5% PMI) at other mortgage rates. The rates are examples, not current market rates.",
    },
    {
      table: {
        head: ["Mortgage rate", "Home price", "Loan amount", "Monthly payment"],
        rows: [
          ["5.50%", "$320,268", "$280,268", "$2,100.00"],
          ["6.00%", "$307,982", "$267,982", "$2,100.00"],
          ["6.50%", "$296,471", "$256,471", "$2,099.99"],
          ["7.00%", "$285,686", "$245,686", "$2,100.00"],
          ["7.50%", "$275,577", "$235,577", "$2,099.99"],
        ],
        num: [0, 1, 2, 3],
        note: "The payment stays at the $2,100 budget; the price is what changes. A rate 1 point lower adds $23,797 to the price and 1 point higher takes off $20,894.",
      },
    },

    { h2: "Worked examples", id: "examples" },
    { h3: "When other debts set the price" },
    {
      p: "Raise the example's other debts from $500 to $900 a month. The 36% limit now leaves $2,700.00 - $900 = $1,800.00 for housing, less than the $2,100.00 front-end limit, so the back-end limit binds. The price falls to <strong>$256,845</strong>, $39,626 less. The payment is $1,370.61 principal and interest, $214.04 tax, $125.00 insurance and $90.35 PMI, $1,800.00 in all: a front-end ratio of 24.0% and a back-end ratio of 36.0%.",
    },
    { h3: "A couple with an HOA" },
    {
      p: "Two borrowers earn $150,000 a year between them ($12,500 a month), pay $1,200 a month on car and student loans and have $80,000 for the down payment. The home has HOA fees of $250 a month and an example property tax of 1.2%. The 28% limit allows $3,500.00, but the 36% limit leaves only $3,300.00 after their debts, so it binds. They can afford about <strong>$447,697</strong> with a loan of $367,697. The $3,300.00 payment is $2,324.10 principal and interest, $447.70 tax, $125.00 insurance, $250.00 HOA and $153.21 PMI.",
    },
    { h3: "A 15-year loan" },
    {
      p: "On a 15-year term instead of 30, the example's price drops to <strong>$234,925</strong>, $61,546 less, because principal and interest take $1,698.01 of the $2,100 budget. The loan is repaid in half the time with far less interest, which is the trade-off.",
    },
    { h3: "When the price stops at 20% down" },
    {
      p: "With a $65,000 down payment, the example stops at exactly <strong>$325,000</strong>, where the down payment is 20% and no PMI is due. The payment there is $2,039.21, under the $2,100 budget, but a dollar more would add PMI and push the payment over the limit. The calculator says when this happens. With $75,000 down, the price rises to $342,332 with no PMI at all.",
    },

    { h2: "What changes the answer most", id: "levers" },
    {
      ul: [
        "<strong>The mortgage rate.</strong> On the example, each half point between 5.5% and 7.5% moves the price by $10,109 to $12,286.",
        "<strong>Other monthly debts.</strong> Every dollar of debt payment comes straight out of the back-end budget once that limit binds. Paying off a car loan can raise the price more than a raise in pay would.",
        "<strong>The down payment.</strong> It adds to the price dollar for dollar, and reaching 20% removes PMI.",
        "<strong>PMI, property tax and insurance.</strong> With PMI set to 0, the example's price rises by $14,938. Property tax varies a lot by state and county, so use the figure from a listing or your county's tax office. Entering a fixed $4,000 a year instead of 1% gives $283,666 on the example.",
      ],
    },
    {
      callout:
        "Affording a payment on paper is not the same as being comfortable with it. The limits leave nothing for repairs, savings or a change in income. Many buyers aim below the maximum and keep an emergency fund after closing costs.",
      warn: true,
    },

    { h2: "UK and other countries", id: "uk" },
    {
      p: "This calculator follows US lending: debt-to-income ratios, property tax, PMI and HOA fees. UK lenders usually start from a multiple of your income and check affordability in their own way, so a UK version would work differently and is not covered here.",
    },
  ],
  sources: HOME_AFFORDABILITY_SOURCES,
  faq: [
    {
      q: "How much house can I afford on $90,000 a year?",
      a: "With $500 a month of other debts, $40,000 down, an example 6.5% rate on 30 years, 1% property tax, $1,500 a year insurance and 0.5% PMI, about $296,471 under the 28% / 36% rule of thumb. Your own debts, down payment and rate change this a lot.",
    },
    {
      q: "What is the 28/36 rule?",
      a: "A common rule of thumb: spend no more than 28% of gross monthly income on housing and no more than 36% on housing plus all other debts. It is not a law; lenders set their own limits for each loan type.",
    },
    {
      q: "What is a good debt-to-income ratio for a mortgage?",
      a: "There is no single figure. The CFPB notes that limits differ between loan products and lenders. Lower is better: it leaves more room in your budget and gives lenders more confidence. Ask your lender which limits apply to the loan you want.",
    },
    {
      q: "Which debts count in the debt-to-income ratio?",
      a: "Monthly payments on debts such as car loans, student loans, personal loans and credit card minimums, plus the new housing payment. Everyday bills such as utilities, phone and groceries are not usually counted.",
    },
    {
      q: "Is income before or after tax?",
      a: "Before tax. Debt-to-income ratios use gross monthly income, your pay before taxes and other deductions.",
    },
    {
      q: "Does the calculator include PMI?",
      a: "Yes. When the loan is above 80% of the price, it adds PMI at the rate in More options (0.5% of the loan a year as an example). Set it to 0 if your loan has no PMI.",
    },
    {
      q: "Does the price include closing costs?",
      a: "No. The down payment is the cash toward the price only. Keep separate savings for closing costs and moving.",
    },
  ],
  related: [
    "financial/mortgage-calculator",
    "financial/paycheck-calculator",
    "financial/savings-goal-calculator",
    "financial/credit-card-payoff-calculator",
    "financial/loan-calculator",
  ],
};

export default content;
