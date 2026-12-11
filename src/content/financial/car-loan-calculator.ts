// Converted from the static site on 2026-11-30. This file is now the source.
// Rewritten for US/UK/EU readers on 2026-11-30. Every figure comes from
// tools/figures/car-loan-calculator.mts.
import type { ToolContent } from "@/site/types";
import { CAR_LOAN_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: CAR_LOAN_SOURCES,
  "h1": "Car Loan Calculator",
  "intro": "Calculate your monthly car loan payment and the total cost of borrowing.",
  "title": "Car Loan Calculator - Monthly Car Payment",
  "ogTitle": "Car Loan Calculator - Monthly Car Payment &amp; Interest",
  "description": "Free car loan calculator. Find your monthly car payment, total interest and total cost for any loan amount, interest rate and term before you buy.",
  "keywords": "car loan calculator, auto loan calculator, car payment calculator, monthly car payment, car finance calculator, vehicle loan calculator, auto loan interest",
  "features": "Monthly car payment, total interest, total repaid, terms from 1 to 8 years, works in dollars, pounds, euros and other currencies",
  "appCategory": "FinanceApplication",
  "howto": [
    {
      "name": "Enter the vehicle price",
      "text": "Enter the agreed price. Under More options, add your down payment, trade-in, sales tax and fees; the calculator works out the amount financed."
    },
    {
      "name": "Enter the interest rate",
      "text": "Use the annual rate from the dealer or lender's offer."
    },
    {
      "name": "Set the loan term",
      "text": "Choose a term between 1 and 8 years."
    },
    {
      "name": "Read the result",
      "text": "The calculator shows the monthly payment, the total interest and the total amount repaid."
    }
  ],
  "body": [
    {
      "h2": "What this car loan calculator does",
      "id": "what"
    },
    {
      "lead": "Enter the amount you are borrowing for a car, the interest rate and the loan term, and the calculator shows your monthly payment, the total interest and the total you will repay. With the default inputs - $25,000 at 7% over 5 years - the payment is <strong>$495</strong> a month, with <strong>$4,702</strong> of interest and <strong>$29,702</strong> repaid in total."
    },
    {
      "p": "It works for any fixed-rate car loan with equal monthly payments: a bank or credit union auto loan, dealer financing, or a hire purchase agreement in the UK that is repaid in equal installments. It does not model a balloon payment at the end, so it is not suitable for a PCP deal or a balloon loan where a large final payment is left outstanding."
    },
    {
      "p": "Currency makes no difference to the math. Switch the symbol to pounds or euros with the currency picker; a 25,000 pound or euro loan on the same terms gives the same numbers."
    },
    {
      "takeaways": [
        "The payment depends on the amount financed: price plus sales tax and fees, minus your down payment and trade-in equity. More options works it out.",
        "Longer terms lower the payment but add interest, and leave you owing more on a car that is losing value.",
        "The rate matters as much as the price. Compare dealer finance with a bank or credit union quote.",
        "A 0% offer is not always the best deal if the alternative is a cash rebate.",
        "Insurance, running costs and add-ons such as warranties are not included in the result."
      ]
    },
    {
      "h2": "How to use the calculator",
      "id": "how-to-use"
    },
    {
      "steps": [
        "<strong>Work out the loan amount.</strong> Start with the agreed price, subtract your down payment and the value of any trade-in, and add anything rolled into the loan, such as taxes, fees or an extended warranty.",
        "<strong>Enter the annual interest rate</strong> from your loan offer. If you have more than one offer, run each.",
        "<strong>Choose the term.</strong> The slider runs from 1 to 8 years. Compare at least two terms before you decide.",
        "<strong>Read the monthly payment, total interest and total repaid.</strong> The total interest is the real price of borrowing.",
        "<strong>Add running costs.</strong> Insurance, fuel or charging, maintenance and parking all come on top of the loan payment."
      ]
    },
    {
      "h2": "How the car payment is calculated",
      "id": "formula"
    },
    {
      "formula": "M = P × r × (1 + r)<sup>n</sup> / ((1 + r)<sup>n</sup> - 1)",
      "where": [
        "M = monthly payment",
        "P = amount borrowed",
        "r = monthly interest rate = annual rate ÷ 12 ÷ 100",
        "n = number of monthly payments = years × 12"
      ]
    },
    {
      "p": "This is the standard formula for a fixed-rate amortizing loan, the same one behind the <a href=\"/financial/loan-calculator\">loan calculator</a> and the <a href=\"/financial/mortgage-calculator\">mortgage calculator</a>. Interest is charged monthly on the balance still owed, and the fixed payment is set so the balance reaches zero on the final payment."
    },
    {
      "h2": "Worked example",
      "id": "example"
    },
    {
      "p": "Borrow $25,000 at 7% a year over 5 years:"
    },
    {
      "ul": [
        "Monthly rate <em>r</em> = 7 ÷ 12 ÷ 100 ≈ 0.005833",
        "Number of payments <em>n</em> = 5 × 12 = 60",
        "Monthly payment = <strong>$495</strong>",
        "Total repaid = <strong>$29,702</strong>",
        "Total interest = <strong>$4,702</strong>"
      ]
    },
    {
      "p": "In the first month the interest is about <strong>$146</strong>, so around <strong>$349</strong> of the payment goes toward the balance. By year five the interest for the whole year is only $219. The year-by-year picture looks like this:"
    },
    {
      "table": {
        "head": ["Year", "Principal paid", "Interest paid", "Balance at year end"],
        "num": [1, 2, 3],
        "rows": [
          ["1", "$4,327", "$1,613", "$20,673"],
          ["2", "$4,640", "$1,300", "$16,032"],
          ["3", "$4,976", "$965", "$11,057"],
          ["4", "$5,335", "$605", "$5,721"],
          ["5", "$5,721", "$219", "$0"]
        ],
        "note": "$25,000 at 7% a year, 60 monthly payments. Year totals rounded to whole dollars."
      }
    },
    {
      "h2": "Longer terms: lower payments, higher cost",
      "id": "term"
    },
    {
      "p": "Lenders may offer terms of six, seven or even eight years to bring the monthly payment down. Here is what that does to $25,000 at 7%:"
    },
    {
      "table": {
        "head": ["Loan term", "Monthly payment", "Total interest", "Total repaid"],
        "num": [1, 2, 3],
        "rows": [
          ["3 years", "$772", "$2,789", "$27,789"],
          ["4 years", "$599", "$3,735", "$28,735"],
          ["5 years", "$495", "$4,702", "$29,702"],
          ["6 years", "$426", "$5,688", "$30,688"],
          ["7 years", "$377", "$6,695", "$31,695"],
          ["8 years", "$341", "$7,721", "$32,721"]
        ],
        "note": "$25,000 at 7% a year in every row. Lenders often charge higher rates on longer terms, which would widen the gap."
      }
    },
    {
      "p": "Moving from 5 years to 8 cuts the payment by $154 a month but adds $3,019 in interest. Going from 5 years to 7 saves $118 a month and costs $1,993 more."
    },
    {
      "callout": "<strong>Watch for negative equity.</strong> A car loses value fastest in its first few years, while a long loan pays down its balance slowly at the start. On a long term it is common to owe more than the car is worth for a while. That matters if the car is written off or you want to sell or trade it in early: you may have to pay the difference.",
      "warn": true
    },
    {
      "h2": "How the interest rate changes the cost",
      "id": "rate"
    },
    {
      "p": "Car loan rates vary widely with your credit history, the lender, whether the car is new or used, and any manufacturer promotions. For $25,000 over 5 years at a range of illustrative rates:"
    },
    {
      "table": {
        "head": ["Interest rate", "Monthly payment", "Total interest", "Total repaid"],
        "num": [1, 2, 3],
        "rows": [
          ["3%", "$449", "$1,953", "$26,953"],
          ["5%", "$472", "$3,307", "$28,307"],
          ["7%", "$495", "$4,702", "$29,702"],
          ["9%", "$519", "$6,138", "$31,138"],
          ["12%", "$556", "$8,367", "$33,367"],
          ["15%", "$595", "$10,685", "$35,685"],
          ["18%", "$635", "$13,090", "$38,090"]
        ],
        "note": "$25,000 repaid over 5 years in every row. Example rates only."
      }
    },
    {
      "p": "At 18% the interest is more than six times what it is at 3%, on exactly the same car. Getting a pre-approved quote from a bank or credit union before you visit the dealer gives you a figure to compare against the dealer's financing, and something to negotiate with."
    },
    {
      "h2": "How much the down payment saves",
      "id": "down-payment"
    },
    {
      "p": "On a $30,000 car financed at 7% over 5 years:"
    },
    {
      "table": {
        "head": ["Down payment", "Amount borrowed", "Monthly payment", "Total interest"],
        "num": [1, 2, 3],
        "rows": [
          ["None", "$30,000", "$594", "$5,642"],
          ["10% ($3,000)", "$27,000", "$535", "$5,078"],
          ["20% ($6,000)", "$24,000", "$475", "$4,514"]
        ],
        "note": "The same rate is assumed in every row; in practice a larger down payment can also help you qualify for a better rate."
      }
    },
    {
      "p": "A down payment also gives you a cushion against depreciation, which reduces the chance of owing more than the car is worth."
    },
    {
      "h2": "0% finance or a cash rebate?",
      "id": "zero-percent"
    },
    {
      "p": "Manufacturers sometimes offer a choice between 0% financing and a cash rebate off the price. The calculator can settle it. Suppose a $30,000 car, a 5-year term, and a choice between 0% finance or a $2,500 rebate with a loan from your own bank:"
    },
    {
      "ul": [
        "<strong>0% finance:</strong> $30,000 over 60 months is $500 a month, $30,000 in total.",
        "<strong>Rebate, then borrow $27,500 at 6%:</strong> $532 a month, $31,899 in total. The 0% deal wins.",
        "<strong>Rebate, then borrow $27,500 at 3%:</strong> $494 a month, $29,648 in total. The rebate wins."
      ]
    },
    {
      "p": "The answer depends on the rate you can get elsewhere and the size of the rebate, so run both cases with your own numbers. Compare the total repaid, not just the monthly payment."
    },
    {
      "h2": "What the calculator does not include",
      "id": "excluded"
    },
    {
      "ul": [
        "<strong>Fees paid in cash.</strong> Fees you enter are added to the loan; any you pay separately are not in the total.",
        "<strong>Lender fees charged as finance charges</strong>, which would raise the APR above the interest rate.",
        "<strong>Add-ons</strong> such as extended warranties, GAP insurance or service plans.",
        "<strong>Balloon payments</strong> of the kind used in PCP agreements and some US balloon loans.",
        "<strong>Leasing.</strong> A lease payment is calculated differently and is not a loan repayment.",
        "<strong>Running costs</strong>: insurance, fuel, maintenance, tires and depreciation."
      ]
    }
  ],
  "faq": [
    {
      "q": "What is the monthly payment on a $25,000 car loan?",
      "a": "At 7% over 5 years it is $495 a month, with $4,702 of interest in total. Over 3 years it is $772 a month with $2,789 of interest. Your own figure depends on the rate and term you are offered."
    },
    {
      "q": "How is a car loan payment calculated?",
      "a": "With the standard amortization formula: M = P × r × (1 + r)^n / ((1 + r)^n - 1), where P is the amount borrowed, r is the annual rate divided by 12 and by 100, and n is the number of monthly payments. The total interest is the payment times n, minus the amount borrowed."
    },
    {
      "q": "Is a 72 or 84-month car loan a good idea?",
      "a": "It lowers the payment but costs more interest and raises the risk of owing more than the car is worth. On $25,000 at 7%, a 7-year loan costs $377 a month and $6,695 in interest, against $495 a month and $4,702 over 5 years. Use the shortest term you can comfortably afford."
    },
    {
      "q": "How are sales tax and the trade-in handled?",
      "a": "Under More options, enter your sales tax rate and choose whether it is charged on the price minus the trade-in value (most US states) or on the full price (states that give no trade-in credit). If you still owe money on the trade-in, enter it: the remainder of its value reduces the loan, and negative equity is added to it. For example, a $30,000 car with $3,000 down, an $8,000 trade-in with $5,000 owed, 6% tax after the trade-in and $500 of fees means $1,320 of tax and $25,820 financed; at 6% over 5 years that is $499 a month and $35,950 in total for the car. With tax on the full price, the tax is $1,800 and the payment $508. In the UK and most of Europe VAT is already in the price, so leave the tax at 0."
    },
    {
      "q": "Is 0% financing better than a cash rebate?",
      "a": "Not always. On a $30,000 car over 5 years, 0% costs $30,000 in total, while a $2,500 rebate plus a 6% loan costs $31,899 and a rebate plus a 3% loan costs $29,648. Compare the total repaid for your own rebate and rate."
    },
    {
      "q": "Does a bigger down payment really help?",
      "a": "Yes. On a $30,000 car at 7% over 5 years, putting down $6,000 lowers the payment from $594 to $475 and cuts total interest from $5,642 to $4,514. It also reduces the risk of negative equity."
    },
    {
      "q": "Can I use this for a PCP or lease?",
      "a": "No. The calculator assumes equal monthly payments that repay the whole loan, with no balloon payment. PCP deals, balloon loans and leases are structured differently, so their payments will not match this result."
    },
    {
      "q": "Can I pay off a car loan early?",
      "a": "Many car loans allow it, and paying early saves interest because the balance stops accruing interest sooner. Check the agreement for an early repayment charge, and ask the lender for a settlement figure before you pay."
    },
    {
      "q": "Does the calculator include insurance or running costs?",
      "a": "No. It shows only the loan repayment. Insurance, fuel or charging, maintenance, tires and registration are separate, and together they can add a large amount to the monthly cost of owning a car."
    }
  ],
  "related": [
    "financial/loan-calculator",
    "financial/mortgage-calculator",
    "financial/personal-loan-calculator",
    "financial/compound-interest-calculator",
    "financial/salary-calculator",
    "financial/cd-calculator",
    "financial/investment-calculator"
  ]
};

export default content;
