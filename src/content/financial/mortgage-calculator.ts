// Converted from the static site on 2026-11-30. This file is now the source.
// Rewritten 2026-11-30 for the home price, tax, insurance, PMI, HOA and
// extra payment options. Every figure comes from
// tools/figures/mortgage-calculator.mts. PMI rules and sources: see
// src/formulas/mortgage.ts.
import type { ToolContent } from "@/site/types";
import { MORTGAGE_SOURCES } from "@/formulas/mortgage";

const content: ToolContent = {
  "h1": "Mortgage Calculator",
  "intro": "Estimate your full monthly mortgage payment with property tax, insurance, PMI and HOA, and see how extra payments shorten the loan.",
  "title": "Mortgage Calculator with PMI, Taxes and Extra Payments",
  "description": "Free mortgage calculator with down payment, property tax, insurance, PMI and HOA. See your full monthly payment and what extra payments save.",
  "keywords": "mortgage calculator, mortgage payment calculator, mortgage calculator with pmi, mortgage calculator with taxes and insurance, mortgage overpayment calculator, extra payment mortgage calculator, amortization schedule, piti calculator",
  "features": "Home price and down payment as an amount or percentage, principal and interest, property tax, homeowners insurance, PMI with the US 78% and 80% removal rules, HOA fee, extra monthly payments with months and interest saved, payoff date, year-by-year amortization schedule, works in dollars, pounds, euros and other currencies",
  "appCategory": "FinanceApplication",
  "howto": [
    {
      "name": "Enter the home price and down payment",
      "text": "Type the purchase price and your down payment, as a percentage or an amount. The loan amount is the difference; you can also type the loan amount directly."
    },
    {
      "name": "Enter the rate and term",
      "text": "Use the annual interest rate from your mortgage offer and the number of years, up to 30."
    },
    {
      "name": "Add tax, insurance, PMI and HOA",
      "text": "Enter property tax as a percentage of the home price or a yearly amount, your yearly homeowners insurance, a PMI rate if your down payment is under 20%, and any monthly HOA fee."
    },
    {
      "name": "Try an extra monthly payment",
      "text": "Check the extra payment box and enter an amount to see how many months and how much interest it saves. The schedule updates to match."
    }
  ],
  "body": [
    {
      "h2": "What this mortgage calculator shows",
      "id": "what"
    },
    {
      "lead": "The calculator works out the full monthly cost of a mortgage, not just the loan repayment: principal and interest, plus property tax, homeowners insurance, private mortgage insurance (PMI) and any HOA fee. With the default inputs - a $400,000 home, 10% down, 6.5% over 30 years - principal and interest is <strong>$2,275</strong> a month, and with tax, insurance and PMI the payment is <strong>$2,884</strong>. PMI stops after 109 payments, after which the payment falls to <strong>$2,734</strong>."
    },
    {
      "p": "It also shows the total interest over the life of the loan, when the loan will be paid off, and a year-by-year amortization schedule. Add an extra monthly payment and it shows how many months and how much interest you save. The currency picker changes the symbol only, so the calculator works the same for a mortgage in dollars, pounds or euros."
    },
    {
      "takeaways": [
        "In the US, tax, insurance and PMI can add hundreds a month on top of principal and interest.",
        "With less than 20% down, PMI is usually charged until the loan is scheduled to reach 78% of the home price.",
        "A modest extra payment every month can take years off a 30-year mortgage.",
        "Early payments are mostly interest; the balance falls slowly for the first decade.",
        "Every figure is an estimate: your lender, tax bill and insurance quote set the real numbers."
      ]
    },
    {
      "h2": "How to use the calculator",
      "id": "how-to-use"
    },
    {
      "steps": [
        "<strong>Home price and down payment.</strong> Enter the price, then the down payment (a deposit in the UK) as a percentage or an amount using the tabs. The loan amount is the price minus the down payment. If you already know the loan amount, type it in: the down payment stays the same and the home price adjusts.",
        "<strong>Interest rate and term.</strong> Use the rate from your mortgage offer and the number of years. US mortgages are often 15 or 30 years; in the UK, 25 years is a common starting point.",
        "<strong>Property tax.</strong> Enter it as a yearly percentage of the home price or as a yearly amount from the tax bill or listing. The default of 1% is an example, not an average; rates vary widely between states, counties and towns.",
        "<strong>Homeowners insurance.</strong> Enter the yearly premium from a quote. The $1,500 default is a placeholder.",
        "<strong>PMI.</strong> Enter the yearly rate from your loan estimate. It is only charged when the loan is more than 80% of the home price. Choose whether PMI stops automatically at 78% or when you ask at 80% (see below).",
        "<strong>HOA fee.</strong> Add the monthly fee if the home is in a homeowners association or has a service charge. Leave it at zero otherwise.",
        "<strong>Extra payment.</strong> Check the box and enter an amount paid toward principal every month to see the time and interest saved.",
        "<strong>Uncheck the tax and insurance box</strong> to see principal and interest only, for example for a UK mortgage."
      ]
    },
    {
      "h2": "How the monthly payment is worked out",
      "id": "formula"
    },
    {
      "p": "The loan part of the payment is the standard fixed-rate amortization formula:"
    },
    {
      "formula": "M = P × r × (1 + r)<sup>n</sup> / ((1 + r)<sup>n</sup> - 1)",
      "where": [
        "M = monthly principal and interest",
        "P = loan amount = home price - down payment",
        "r = monthly interest rate = annual rate ÷ 12 ÷ 100",
        "n = number of monthly payments = years × 12"
      ]
    },
    {
      "p": "The other parts are added on top:"
    },
    {
      "ul": [
        "<strong>Property tax</strong> = home price × tax rate ÷ 12 (or the yearly amount ÷ 12)",
        "<strong>Insurance</strong> = yearly premium ÷ 12",
        "<strong>PMI</strong> = loan amount × PMI rate ÷ 12, only while PMI applies",
        "<strong>HOA</strong> = the monthly fee as entered"
      ]
    },
    {
      "p": "In the US, the tax and insurance parts are often collected by the lender with the mortgage payment and held in an escrow account, which is why the total is sometimes called PITI (principal, interest, taxes and insurance). Each row in the results is rounded on its own, so the rows can add up to a dollar less or more than the rounded total."
    },
    {
      "h2": "Worked example: the default mortgage",
      "id": "example"
    },
    {
      "p": "A $400,000 home with 10% down ($40,000), so a loan of $360,000 at 6.5% over 30 years. Property tax is 1% of the price a year, insurance $1,500 a year, PMI 0.5% of the loan a year and no HOA fee."
    },
    {
      "ul": [
        "Principal and interest: <strong>$2,275</strong>",
        "Property tax: $4,000 a year = <strong>$333</strong> a month",
        "Insurance: $1,500 a year = <strong>$125</strong> a month",
        "PMI: $360,000 × 0.5% ÷ 12 = <strong>$150</strong> a month",
        "Total monthly payment: <strong>$2,884</strong>",
        "After PMI stops: <strong>$2,734</strong>",
        "Total interest over 30 years: <strong>$459,160</strong>; total of loan payments $819,160"
      ]
    },
    {
      "p": "In the first month, interest is $360,000 × 0.065 ÷ 12 = <strong>$1,950</strong>, so only about <strong>$325</strong> of the $2,275 loan payment reduces the balance."
    },
    {
      "h2": "PMI: when it applies and when it stops",
      "id": "pmi"
    },
    {
      "p": "Private mortgage insurance protects the lender, not you. On a US conventional loan it is usually required when the down payment is less than 20%, meaning the loan is more than 80% of the home's value. The calculator charges PMI only in that case, at the yearly rate you enter times the original loan amount."
    },
    {
      "p": "When PMI must end is set by the federal Homeowners Protection Act for loans on a principal residence closed on or after July 29, 1999. According to the Consumer Financial Protection Bureau and the text of the Act (12 U.S.C. 4901-4902):"
    },
    {
      "ul": [
        "<strong>Automatic termination at 78%.</strong> The servicer must end PMI on the date the balance is first scheduled to reach 78% of the home's original value, based on the original amortization schedule, provided you are current on payments. Because it uses the original schedule, extra payments do not bring this date forward. The 78% and 80% rules do not apply to loans the lender classes as high risk; on those, PMI must still end at the midpoint of the loan term.",
        "<strong>Cancellation on request at 80%.</strong> You can ask in writing to cancel PMI once the balance is scheduled to reach 80% of the original value, or earlier if extra payments bring the actual balance down to 80%. You need a good payment history, and the lender can require evidence that the home has not lost value and that there are no second liens.",
        "<strong>Final termination at the midpoint.</strong> PMI must end the month after the midpoint of the loan's amortization period, for example after 15 years of a 30-year loan, even if the balance is still above 78%."
      ]
    },
    {
      "p": "\"Original value\" is the lower of the purchase price and the appraised value at the time of the loan; the calculator uses the home price. The <em>PMI stops</em> setting chooses between the automatic 78% rule and the 80% request rule, and the midpoint limit always applies. FHA and VA loans have their own mortgage insurance rules and are not modeled."
    },
    {
      "p": "For the default loan, PMI is included in 109 payments (9 years 1 month) under the automatic rule, $16,350 in total. Asking at 80% instead stops it after 95 payments, $14,250 in total. With an extra $200 a month and a request at 80%, it stops after 64 payments, $9,600 in total."
    },
    {
      "table": {
        "head": ["Down payment", "Loan", "Monthly payment", "After PMI", "PMI payments", "Total PMI"],
        "num": [1, 2, 3, 4, 5],
        "rows": [
          ["3% ($12,000)", "$388,000", "$3,072", "$2,911", "144", "$23,280"],
          ["5% ($20,000)", "$380,000", "$3,019", "$2,860", "135", "$21,375"],
          ["10% ($40,000)", "$360,000", "$2,884", "$2,734", "109", "$16,350"],
          ["15% ($60,000)", "$340,000", "$2,749", "$2,607", "75", "$10,625"],
          ["20% ($80,000)", "$320,000", "$2,481", "$2,481", "0", "$0"],
          ["25% ($100,000)", "$300,000", "$2,355", "$2,355", "0", "$0"]
        ],
        "note": "$400,000 home, 6.5% over 30 years, property tax 1%, insurance $1,500 a year, PMI 0.5% of the loan a year ending automatically at 78%. The same PMI rate is used in every row; real rates typically depend on the down payment and your credit score, so ask lenders for quotes."
      }
    },
    {
      "h2": "Extra payments and overpayments",
      "id": "overpayments"
    },
    {
      "p": "Money paid on top of the required payment goes straight to principal, so the next month's interest is charged on a smaller balance and the loan ends sooner. The calculator adds the extra amount to every monthly payment from the first month and keeps the required payment the same. On the default $360,000 loan:"
    },
    {
      "table": {
        "head": ["Extra each month", "Paid off in", "Time saved", "Total interest", "Interest saved"],
        "num": [3, 4],
        "rows": [
          ["None", "30 yr", "-", "$459,160", "-"],
          ["$100", "26 yr 7 mo", "3 yr 5 mo", "$396,252", "$62,908"],
          ["$200", "23 yr 11 mo", "6 yr 1 mo", "$350,243", "$108,917"],
          ["$500", "18 yr 9 mo", "11 yr 3 mo", "$263,030", "$196,131"],
          ["$1,000", "14 yr", "16 yr", "$188,556", "$270,604"]
        ],
        "note": "$360,000 at 6.5% over 30 years, principal and interest $2,275 a month plus the extra payment."
      }
    },
    {
      "p": "The amortization schedule under the calculator reflects the extra payment: principal paid includes it, and the table ends in the year the loan is repaid. With $200 a month extra, the default loan's balance at the end of year 10 is $271,513 instead of $305,194, and the last payment falls in year 24."
    },
    {
      "callout": "<strong>Check your mortgage terms first.</strong> Many mortgages can be prepaid without a penalty, but some carry prepayment penalties, and your servicer may need to be told that extra money is for principal. In the UK many fixed-rate deals let you overpay up to a set limit each year, commonly 10% of the balance, and charge an early repayment charge above it. Limits vary by lender, so read your offer."
    },
    {
      "h2": "Using the calculator for a UK mortgage",
      "id": "uk"
    },
    {
      "p": "For a UK repayment mortgage, pick pounds and uncheck the tax and insurance box. PMI is a US product, and council tax and buildings insurance are usually paid separately rather than through the mortgage, so principal and interest is the figure to compare with a lender's quote. The extra payment option then works as an overpayment calculator."
    },
    {
      "p": "For example, a £250,000 mortgage at 4.5% over 25 years costs <strong>£1,390</strong> a month and <strong>£166,874</strong> in interest. Overpaying £200 a month repays it in 19 years 11 months, 5 years 1 month sooner, and saves <strong>£38,458</strong> of interest. That is £2,400 a year, well within a 10% annual allowance on this balance (£25,000 in the first year)."
    },
    {
      "table": {
        "head": ["Overpayment each month", "Paid off in", "Time saved", "Interest saved"],
        "num": [3],
        "rows": [
          ["£100", "22 yr 2 mo", "2 yr 10 mo", "£21,871"],
          ["£200", "19 yr 11 mo", "5 yr 1 mo", "£38,458"],
          ["£500", "15 yr 4 mo", "9 yr 8 mo", "£70,831"]
        ],
        "note": "£250,000 at 4.5% over 25 years, one rate for the whole term. UK fixed rates often last only a few years, so treat this as an illustration."
      }
    },
    {
      "h2": "Reading the amortization schedule",
      "id": "schedule"
    },
    {
      "p": "The table under the calculator lists every year of the loan. Selected rows for the default $360,000 loan with no extra payment:"
    },
    {
      "table": {
        "head": ["Year", "Principal paid", "Interest paid", "Balance"],
        "num": [1, 2, 3],
        "rows": [
          ["1", "$4,024", "$23,282", "$355,976"],
          ["5", "$5,215", "$22,090", "$337,000"],
          ["10", "$7,211", "$20,094", "$305,194"],
          ["15", "$9,972", "$17,333", "$261,213"],
          ["20", "$13,789", "$13,516", "$200,395"],
          ["25", "$19,068", "$8,237", "$116,295"],
          ["30", "$26,368", "$938", "$0"]
        ],
        "note": "$360,000 at 6.5% a year over 30 years. Balance is at the end of each year."
      }
    },
    {
      "p": "In year 1, 85.3% of what you pay on the loan is interest, and principal does not overtake interest until year 20. This is normal for a long amortizing loan: interest is charged on what you owe, and for many years you owe most of it. It is also why extra payments early in a mortgage are so effective."
    },
    {
      "h2": "How the term and rate change the cost",
      "id": "term"
    },
    {
      "p": "For the same $360,000 loan at 6.5% (principal and interest only):"
    },
    {
      "table": {
        "head": ["Loan term", "Monthly payment", "Total interest", "Total repaid"],
        "num": [1, 2, 3],
        "rows": [
          ["15 years", "$3,136", "$204,478", "$564,478"],
          ["20 years", "$2,684", "$284,175", "$644,175"],
          ["25 years", "$2,431", "$369,224", "$729,224"],
          ["30 years", "$2,275", "$459,160", "$819,160"]
        ],
        "note": "$360,000 at 6.5% in every row. Lenders often charge different rates for different terms."
      }
    },
    {
      "p": "A 15-year term costs $861 a month more than a 30-year term but saves $254,682 in interest. The rate matters as much as the term: over 30 years, the same loan at 6.0% instead of 6.5% costs $117 a month less and $42,143 less in interest."
    },
    {
      "table": {
        "head": ["Interest rate", "Monthly payment", "Total interest", "Total repaid"],
        "num": [1, 2, 3],
        "rows": [
          ["5.0%", "$1,933", "$335,721", "$695,721"],
          ["5.5%", "$2,044", "$375,855", "$735,855"],
          ["6.0%", "$2,158", "$417,017", "$777,017"],
          ["6.5%", "$2,275", "$459,160", "$819,160"],
          ["7.0%", "$2,395", "$502,232", "$862,232"],
          ["7.5%", "$2,517", "$546,182", "$906,182"]
        ],
        "note": "$360,000 over 30 years in every row. Example rates, not current market rates."
      }
    },
    {
      "h2": "What the calculator does not cover",
      "id": "excluded"
    },
    {
      "ul": [
        "<strong>Closing costs and fees</strong>: origination or arrangement fees, appraisal or valuation, title or conveyancing costs, and purchase taxes such as UK stamp duty or transfer taxes.",
        "<strong>Changes in tax and insurance.</strong> Property tax and premiums usually change over time; the calculator holds them at the figures you enter.",
        "<strong>Rate changes.</strong> The rate is fixed for the whole term. For an adjustable rate or a fixed deal that ends, re-run the calculator with the balance from the schedule, the new rate and the years left.",
        "<strong>FHA, VA and other government-backed loans</strong>, which have their own insurance or funding fees, and <strong>interest-only mortgages</strong>.",
        "<strong>Lump-sum overpayments.</strong> The extra payment is the same every month from the first payment.",
        "<strong>PMI conditions.</strong> The calculator assumes you meet the conditions for PMI to end; a missed payment, a fall in value or a second lien can delay it."
      ]
    }
  ],
  sources: MORTGAGE_SOURCES,
  "faq": [
    {
      "q": "What is the monthly payment on a $400,000 house?",
      "a": "With 10% down at 6.5% over 30 years, principal and interest on the $360,000 loan is $2,275 a month. Adding property tax at 1%, $1,500 a year of insurance and PMI at 0.5% brings it to $2,884, falling to $2,734 once PMI stops."
    },
    {
      "q": "When does PMI come off my mortgage?",
      "a": "Under the US Homeowners Protection Act, the servicer must end PMI automatically when the balance is scheduled to reach 78% of the home's original value, if you are current. You can ask to cancel it earlier, at 80%, including when extra payments get you there sooner, subject to conditions. It must also end after the midpoint of the loan term. The 78% and 80% rules do not apply to loans classed as high risk, but the midpoint rule does."
    },
    {
      "q": "Do extra payments remove PMI sooner?",
      "a": "Only if you ask. Automatic termination at 78% follows the original schedule, so extra payments do not move it. But you can request cancellation once your actual balance reaches 80%. On the default loan, $200 a month extra and a request at 80% end PMI after 64 payments instead of 109."
    },
    {
      "q": "How much does paying an extra $200 a month save?",
      "a": "On a $360,000 mortgage at 6.5% over 30 years, an extra $200 a month repays it in 23 years 11 months, 6 years 1 month early, and saves $108,917 in interest."
    },
    {
      "q": "Does this calculator include property tax and insurance?",
      "a": "Yes. Enter property tax as a percentage of the home price or a yearly amount, and the yearly insurance premium. Uncheck the box to see principal and interest only."
    },
    {
      "q": "Can I use it for a UK mortgage?",
      "a": "Yes. Choose pounds and uncheck the tax and insurance box, since PMI does not apply and council tax and buildings insurance are usually paid separately. The extra payment option works as an overpayment calculator; check your deal's yearly overpayment limit, commonly 10% of the balance on fixed rates."
    },
    {
      "q": "Should I choose a 15-year or a 30-year mortgage?",
      "a": "A 15-year mortgage has a higher payment but far less interest. On $360,000 at 6.5% it costs $861 a month more than a 30-year loan and saves $254,682 in interest. Taking the 30-year loan and overpaying when you can is a middle path, if your loan allows it."
    },
    {
      "q": "Why does my balance go down so slowly at first?",
      "a": "Interest is charged on the balance you owe, which is largest at the start. On a $360,000 loan at 6.5%, the first month's interest is $1,950 of a $2,275 payment, so only $325 reduces the balance."
    }
  ],
  "related": [
    "financial/loan-calculator",
    "financial/stamp-duty-calculator",
    "financial/compound-interest-calculator",
    "financial/uk-mortgage-calculator",
    "financial/mortgage-payoff-calculator",
    "financial/home-affordability-calculator",
    "financial/rent-vs-buy-calculator"
  ]
};

export default content;
