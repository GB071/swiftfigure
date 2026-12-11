// Converted from the static site on 2026-11-30. This file is now the source.
// Rewritten for US/UK/EU readers on 2026-11-30. Every figure comes from
// tools/figures/personal-loan-calculator.mts.
import type { ToolContent } from "@/site/types";
import { PERSONAL_LOAN_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: PERSONAL_LOAN_SOURCES,
  "h1": "Personal Loan Calculator",
  "intro": "Calculate your monthly personal loan payment and the total cost.",
  "title": "Personal Loan Calculator - Monthly Payment &amp; Cost",
  "ogTitle": "Personal Loan Calculator - Monthly Payment &amp; Total Cost",
  "description": "Free personal loan calculator. Work out your monthly payment, total interest and the true cost of borrowing before you accept a personal loan offer.",
  "keywords": "personal loan calculator, personal loan payment calculator, unsecured loan calculator, personal loan interest calculator, debt consolidation loan calculator, monthly loan payment",
  "features": "Monthly payment, total interest, total repaid, rates up to 30% and terms up to 7 years, works in dollars, pounds, euros and other currencies",
  "appCategory": "FinanceApplication",
  "howto": [
    {
      "name": "Enter the loan amount",
      "text": "Type the amount you plan to borrow."
    },
    {
      "name": "Enter the interest rate",
      "text": "Use the annual interest rate on the loan offer, not the lowest advertised rate."
    },
    {
      "name": "Set the loan term",
      "text": "Choose a repayment period between 1 and 7 years."
    },
    {
      "name": "Check the total cost",
      "text": "Read the monthly payment, the total interest and the total repaid. Enter an origination fee under More options to see the money you receive and the APR."
    }
  ],
  "body": [
    {
      "h2": "What this personal loan calculator shows",
      "id": "what"
    },
    {
      "lead": "Enter the amount, the annual interest rate and the term, and the calculator gives you the fixed monthly payment, the total interest and the total repaid. With the default inputs - $10,000 at 12% over 3 years - that is <strong>$332</strong> a month, <strong>$1,957</strong> of interest and <strong>$11,957</strong> repaid in total."
    },
    {
      "p": "A personal loan is usually unsecured: nothing is pledged as collateral, so the lender relies on your income and credit history. That is why personal loan rates span a much wider range than mortgage or car loan rates, and why the rate you are offered can be very different from the one in the advert. The calculator's rate slider runs up to 30% so you can see the cost at the top of that range as well as the bottom."
    },
    {
      "p": "The figures apply in any currency. A loan of 10,000 pounds or euros on the same terms gives the same payment, interest and total in pounds or euros."
    },
    {
      "takeaways": [
        "The rate on a personal loan varies more than on almost any other loan, so it drives the cost.",
        "A longer term cuts the payment but can more than double the total interest.",
        "Enter an origination fee under More options: the calculator shows what you receive and the APR, the figure to compare offers on.",
        "A consolidation loan only saves money if the new rate is lower and the term is not stretched too far.",
        "Compare offers on total repaid, not on the monthly payment alone."
      ]
    },
    {
      "h2": "How to use the calculator",
      "id": "how-to-use"
    },
    {
      "steps": [
        "<strong>Enter the amount you need.</strong> Borrowing more than you need costs interest on money you do not use.",
        "<strong>Enter the interest rate</strong> from a real quote. Many lenders offer a soft-search or pre-qualification check that shows your likely rate without a full credit application.",
        "<strong>Set the term</strong>, from 1 to 7 years.",
        "<strong>Read the three results</strong>: the monthly payment, the total interest and the total repaid.",
        "<strong>Add any origination fee</strong> under More options, then compare offers on the APR and the total cost."
      ]
    },
    {
      "h2": "How the payment is calculated",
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
      "p": "This is the standard amortization formula for a fixed-rate loan with equal monthly payments. Interest is charged each month on the balance still owed, and the payment is set so the balance reaches zero with the last payment. The total repaid is the payment times n; the total interest is that minus the amount borrowed."
    },
    {
      "h2": "Worked example",
      "id": "example"
    },
    {
      "p": "Borrow $10,000 at 12% a year over 3 years:"
    },
    {
      "ul": [
        "Monthly rate <em>r</em> = 12 ÷ 12 ÷ 100 = 0.01",
        "Number of payments <em>n</em> = 3 × 12 = 36",
        "Monthly payment = <strong>$332</strong>",
        "Total repaid = <strong>$11,957</strong>",
        "Total interest = <strong>$1,957</strong>"
      ]
    },
    {
      "p": "The first month's interest is 1% of $10,000, which is <strong>$100</strong>, so about <strong>$232</strong> of the first payment reduces the balance. Over the three years the split looks like this:"
    },
    {
      "table": {
        "head": ["Year", "Principal paid", "Interest paid", "Balance at year end"],
        "num": [1, 2, 3],
        "rows": [
          ["1", "$2,944", "$1,042", "$7,056"],
          ["2", "$3,318", "$668", "$3,738"],
          ["3", "$3,738", "$247", "$0"]
        ],
        "note": "$10,000 at 12% a year, 36 monthly payments. Year totals rounded to whole dollars."
      }
    },
    {
      "h2": "How the interest rate changes the cost",
      "id": "rate"
    },
    {
      "p": "For the same $10,000 over 3 years, here is the cost at a range of illustrative rates:"
    },
    {
      "table": {
        "head": ["Interest rate", "Monthly payment", "Total interest", "Total repaid"],
        "num": [1, 2, 3],
        "rows": [
          ["6%", "$304", "$952", "$10,952"],
          ["9%", "$318", "$1,448", "$11,448"],
          ["12%", "$332", "$1,957", "$11,957"],
          ["15%", "$347", "$2,480", "$12,480"],
          ["18%", "$362", "$3,015", "$13,015"],
          ["24%", "$392", "$4,124", "$14,124"],
          ["30%", "$425", "$5,283", "$15,283"]
        ],
        "note": "$10,000 repaid over 3 years in every row. Example rates, not a guide to current market rates."
      }
    },
    {
      "p": "The monthly payment barely moves between neighboring rows, which is why it is easy to underestimate the difference. At 30% you pay more than five times the interest you would pay at 6% on the same loan. If the rate you are offered is near the top of this table, it is worth asking whether you need to borrow at all, or whether a smaller loan or a short delay would do."
    },
    {
      "h2": "How the loan term changes the cost",
      "id": "term"
    },
    {
      "p": "For $10,000 at 12%:"
    },
    {
      "table": {
        "head": ["Loan term", "Monthly payment", "Total interest", "Total repaid"],
        "num": [1, 2, 3],
        "rows": [
          ["1 year", "$888", "$662", "$10,662"],
          ["2 years", "$471", "$1,298", "$11,298"],
          ["3 years", "$332", "$1,957", "$11,957"],
          ["4 years", "$263", "$2,640", "$12,640"],
          ["5 years", "$222", "$3,347", "$13,347"],
          ["7 years", "$177", "$4,828", "$14,828"]
        ],
        "note": "$10,000 at 12% a year in every row. Lenders may price different terms at different rates."
      }
    },
    {
      "p": "Choosing 5 years instead of 3 saves $110 a month but adds $1,390 in interest. Stretching to 7 years saves $155 a month and costs $2,871 more. A long term is a reasonable choice if the shorter payment would strain your budget, but it is an expensive way to buy breathing room."
    },
    {
      "h2": "Using a personal loan to consolidate debt",
      "id": "consolidation"
    },
    {
      "p": "A common use of a personal loan is to pay off credit card balances with a single, cheaper, fixed-term loan. The calculator can show whether it is worth doing. Suppose you owe $10,000 on cards and want it cleared in equal payments over 3 years:"
    },
    {
      "ul": [
        "<strong>At a card rate of 22%:</strong> $382 a month, $3,749 of interest.",
        "<strong>At a loan rate of 11%:</strong> $327 a month, $1,786 of interest - a saving of $1,963.",
        "<strong>At 11% but over 5 years:</strong> $217 a month, but $3,045 of interest, most of the saving gone."
      ]
    },
    {
      "p": "The first comparison assumes you would really pay the card off on a fixed 3-year schedule. Paying only the minimum on a card usually takes far longer and costs more, which makes the loan look better still. The third line is the trap: a lower payment from a longer term can hide the fact that you are paying almost as much interest as before."
    },
    {
      "callout": "<strong>Consolidation only works if the cards stay clear.</strong> If the paid-off cards fill up again, you end up with the loan and the card debt. Many people close or lower the limit on the cards once they are cleared.",
      "warn": true
    },
    {
      "h2": "Fees and the real cost of a personal loan",
      "id": "fees"
    },
    {
      "p": "Some personal loans charge an origination or arrangement fee, often taken out of the money you receive. Enter it under More options. For example, take the default $10,000 at 12% over 3 years with a 5% fee:"
    },
    {
      "ul": [
        "Fee: <strong>$500</strong>. If it is deducted from the loan, you receive $9,500 but repay the full $10,000 plus interest.",
        "Interest: <strong>$1,957</strong>, so interest plus fee is <strong>$2,457</strong>. The APR is <strong>15.61%</strong> worked out the US way (<strong>16.77%</strong> the UK and EU way): the rate at which the payments are worth the $9,500 you receive.",
        "If the fee is added to the loan instead, you receive the full $10,000, repay $10,500 plus interest, and the APR is <strong>15.43%</strong> (UK and EU: <strong>16.57%</strong>).",
        "A fee-free loan of $10,000 at 15% over 3 years costs <strong>$2,480</strong> in interest, with a US APR of exactly 15% (16.08% the UK and EU way) - about the same cost, and you would receive the full $10,000."
      ]
    },
    {
      "p": "This is what the APR is for: it combines the interest rate and certain fees into one yearly figure, so loans with different fee structures can be compared fairly. When comparing offers, look at the APR and the total repaid. The APR here is worked out from the fee you enter; a lender's APR can also include other charges. The US and the UK/EU state APR differently. A US APR is the rate per payment times the number of payments in a year. A UK or EU APR compounds that rate over the year, so it is higher for the same loan: a fee-free loan at 12% is 12.00% APR in the US and 12.68% APR in the UK. The calculator shows both. Compare offers using the same method."
    },
    {
      "h2": "What the calculator does not include",
      "id": "excluded"
    },
    {
      "ul": [
        "<strong>Late payment fees</strong> and any charges other than the origination fee you enter.",
        "<strong>Optional insurance</strong> such as payment protection.",
        "<strong>Early repayment charges.</strong> Some lenders charge for paying a loan off early; others do not.",
        "<strong>Variable rates.</strong> The calculator assumes one fixed rate for the whole term.",
        "<strong>Your eligibility.</strong> It shows the cost of a loan, not whether a lender will approve it or what rate you will be offered."
      ]
    }
  ],
  "faq": [
    {
      "q": "What is the monthly payment on a $10,000 personal loan?",
      "a": "At 12% over 3 years it is $332 a month, with $1,957 of interest. At 6% over the same term it is $304, and at 18% it is $362. Enter the rate and term from your own offer to see your figure."
    },
    {
      "q": "How is a personal loan payment calculated?",
      "a": "With the amortization formula M = P × r × (1 + r)^n / ((1 + r)^n - 1), where P is the amount borrowed, r is the annual rate divided by 12 and by 100, and n is the number of monthly payments. The payment is the same every month, and the loan is fully repaid with the last one."
    },
    {
      "q": "Is a longer personal loan term a good idea?",
      "a": "Only if you need the lower payment. On $10,000 at 12%, a 5-year term costs $222 a month and $3,347 in interest, against $332 a month and $1,957 over 3 years. Choose the shortest term you can comfortably afford."
    },
    {
      "q": "Does a personal loan save money on credit card debt?",
      "a": "It can, if the loan rate is clearly lower and you do not stretch the term. Clearing $10,000 over 3 years costs $3,749 in interest at 22% but $1,786 at 11%. Spread the 11% loan over 5 years and the interest rises to $3,045."
    },
    {
      "q": "What is the difference between the interest rate and APR on a personal loan?",
      "a": "The interest rate is what is charged on the balance. The APR includes certain fees as well, expressed as a yearly rate, so it is the better figure for comparing offers. This calculator uses the interest rate to work out the monthly payment, and shows the APR once you enter an origination fee."
    },
    {
      "q": "Does this calculator include fees?",
      "a": "Yes, an origination or arrangement fee, as a percentage or an amount, under More options. Choose whether it is taken from the loan (you receive less, the usual US practice) or added to it. The calculator then shows the fee, the money you receive and the APR."
    },
    {
      "q": "Why is the rate I was offered higher than the advertised rate?",
      "a": "Advertised rates are usually the lowest the lender offers, available only to some applicants. Your rate depends on the lender's view of your credit history, income and existing debts. A soft-search or pre-qualification check can show your likely rate before you apply."
    },
    {
      "q": "Can I pay off a personal loan early?",
      "a": "Usually, and doing so saves interest because the balance stops accruing interest sooner. Some lenders charge an early repayment fee, so check the agreement and ask for a settlement figure first."
    },
    {
      "q": "Does the calculator work in pounds and euros?",
      "a": "Yes. The calculation is the same in any currency. Choose pounds, euros or another currency with the picker and the symbol changes; the numbers for the same amount, rate and term stay the same."
    }
  ],
  "related": [
    "financial/credit-card-payoff-calculator",
    "financial/loan-calculator",
    "financial/mortgage-calculator",
    "financial/car-loan-calculator",
    "financial/compound-interest-calculator",
    "financial/salary-calculator",
    "financial/cd-calculator",
    "financial/investment-calculator"
  ]
};

export default content;
