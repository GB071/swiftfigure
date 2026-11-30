// Converted from the static site on 2026-11-30. This file is now the source.
// Rewritten for US/UK/EU readers on 2026-11-30. Every figure comes from
// tools/figures/mortgage-calculator.mts.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Mortgage Calculator",
  "intro": "Estimate your monthly mortgage payment and see the amortization schedule year by year.",
  "title": "Mortgage Calculator - Monthly Payment &amp; Amortization",
  "description": "Free mortgage calculator. Estimate your monthly mortgage payment, the total interest and a year-by-year amortization schedule from the loan, rate and term.",
  "keywords": "mortgage calculator, mortgage payment calculator, monthly mortgage payment, mortgage amortization schedule, home loan calculator, mortgage interest calculator, repayment mortgage calculator",
  "features": "Monthly principal and interest payment, total interest, total repaid, year-by-year amortization schedule, works in dollars, pounds, euros and other currencies",
  "appCategory": "FinanceApplication",
  "howto": [
    {
      "name": "Enter the loan amount",
      "text": "Type the amount you need to borrow: the purchase price minus your down payment or deposit."
    },
    {
      "name": "Enter the interest rate",
      "text": "Use the annual interest rate on the mortgage offer you are considering."
    },
    {
      "name": "Set the loan term",
      "text": "Choose the number of years over which the mortgage will be repaid, from 1 to 30."
    },
    {
      "name": "Review the payment and schedule",
      "text": "Check the monthly payment, the total interest, the total repaid and the year-by-year amortization schedule below the calculator."
    }
  ],
  "body": [
    {
      "h2": "What this mortgage calculator shows",
      "id": "what"
    },
    {
      "lead": "The calculator gives the fixed monthly payment that repays a mortgage over your chosen term, the total interest over the life of the loan, and a year-by-year amortization schedule showing how the balance falls. With the default inputs - a $300,000 loan at 6.5% over 25 years - the payment is <strong>$2,026</strong> a month, and total interest comes to <strong>$307,686</strong>, slightly more than the amount borrowed."
    },
    {
      "p": "It models a standard repayment mortgage: a fixed rate, equal monthly payments, and a balance that reaches zero on the last payment. That covers a US fixed-rate mortgage, a UK repayment mortgage, or a fixed-rate home loan anywhere in Europe. The currency picker changes the symbol only; a mortgage of 300,000 pounds or euros at the same rate and term has the same figures."
    },
    {
      "callout": "<strong>Principal and interest only.</strong> The payment shown is the loan repayment itself. It does not include property tax, homeowners or buildings insurance, private mortgage insurance (PMI), HOA or service charges, or any lender fees. In the US these are often collected with the mortgage payment through an escrow account, so the amount that leaves your bank each month can be noticeably higher than this figure.",
      "warn": true
    },
    {
      "takeaways": [
        "On a long mortgage the total interest can match or exceed the amount borrowed.",
        "Early payments are mostly interest; the balance falls slowly for the first decade or so.",
        "A shorter term raises the payment but can cut total interest by six figures.",
        "Half a percentage point on the rate is worth tens of thousands over a typical term.",
        "Taxes, insurance and fees come on top of the payment this calculator shows."
      ]
    },
    {
      "h2": "How to use the calculator",
      "id": "how-to-use"
    },
    {
      "steps": [
        "<strong>Work out the loan amount.</strong> This is the purchase price minus your down payment (called a deposit in the UK). Closing costs or fees that you pay in cash are not part of the loan.",
        "<strong>Enter the interest rate</strong> from the mortgage offer, not the headline advertised rate, which is often reserved for the largest deposits and strongest credit.",
        "<strong>Set the term.</strong> US mortgages are often 15 or 30 years; in the UK, 25 years is a common starting point. Try more than one.",
        "<strong>Read the results</strong>: the monthly payment, total interest and total repaid.",
        "<strong>Scroll to the amortization schedule</strong> to see, for each year, how much principal and interest you pay and what you still owe at the end of it."
      ]
    },
    {
      "h2": "The mortgage payment formula",
      "id": "formula"
    },
    {
      "formula": "M = P × r × (1 + r)<sup>n</sup> / ((1 + r)<sup>n</sup> - 1)",
      "where": [
        "M = monthly payment (principal and interest)",
        "P = loan amount",
        "r = monthly interest rate = annual rate ÷ 12 ÷ 100",
        "n = number of monthly payments = years × 12"
      ]
    },
    {
      "p": "The schedule is built by applying that payment month by month: interest for the month is the balance times <em>r</em>, the rest of the payment reduces the balance, and the twelve months of each year are added up into one row. The calculator assumes interest is charged monthly on the outstanding balance, which is the usual arrangement for a repayment mortgage. A lender that calculates interest differently, for example daily, may arrive at a payment a few units away from this one."
    },
    {
      "h2": "Worked example: the default mortgage",
      "id": "example"
    },
    {
      "p": "Borrow $300,000 at 6.5% a year over 25 years."
    },
    {
      "ul": [
        "Monthly rate <em>r</em> = 6.5 ÷ 12 ÷ 100 ≈ 0.005417",
        "Number of payments <em>n</em> = 25 × 12 = 300",
        "Monthly payment = <strong>$2,026</strong>",
        "Total repaid = <strong>$607,686</strong>",
        "Total interest = <strong>$307,686</strong>, about 102.6% of the amount borrowed"
      ]
    },
    {
      "p": "In the very first month, interest is $300,000 × 0.065 ÷ 12 = <strong>$1,625</strong>. Only about <strong>$401</strong> of the $2,026 payment reduces the balance, so roughly 80% of the first payment is interest."
    },
    {
      "h2": "Reading the amortization schedule",
      "id": "schedule"
    },
    {
      "p": "The table under the calculator lists every year of the loan. Here are selected rows for the default mortgage, exactly as the calculator displays them:"
    },
    {
      "table": {
        "head": ["Year", "Principal paid", "Interest paid", "Balance"],
        "num": [1, 2, 3],
        "rows": [
          ["1", "$4,953", "$19,354", "$295,047"],
          ["5", "$6,420", "$17,888", "$271,686"],
          ["10", "$8,877", "$15,430", "$232,534"],
          ["14", "$11,505", "$12,803", "$190,669"],
          ["15", "$12,275", "$12,032", "$178,393"],
          ["20", "$16,975", "$7,333", "$103,527"],
          ["25", "$23,473", "$835", "$0"]
        ],
        "note": "$300,000 at 6.5% a year over 25 years, 12 monthly payments a year. Balance is at the end of each year."
      }
    },
    {
      "p": "Three things stand out. After ten years you have paid about $243,075, but only $67,466 of it has reduced the loan. The year in which principal finally overtakes interest is year 15. And the balance does not fall below half the original loan until the end of year 18, well past the halfway point of the term."
    },
    {
      "p": "This is normal for any long amortizing loan, not a trick by the lender: interest is charged on what you owe, and for many years you owe most of it. It is also why extra payments early in a mortgage are so effective."
    },
    {
      "h2": "15, 20, 25 or 30 years: how the term changes the cost",
      "id": "term"
    },
    {
      "p": "For the same $300,000 at 6.5%:"
    },
    {
      "table": {
        "head": ["Loan term", "Monthly payment", "Total interest", "Total repaid"],
        "num": [1, 2, 3],
        "rows": [
          ["10 years", "$3,406", "$108,773", "$408,773"],
          ["15 years", "$2,613", "$170,398", "$470,398"],
          ["20 years", "$2,237", "$236,813", "$536,813"],
          ["25 years", "$2,026", "$307,686", "$607,686"],
          ["30 years", "$1,896", "$382,633", "$682,633"]
        ],
        "note": "$300,000 at 6.5% a year in every row. In practice lenders often charge different rates for different terms, so treat this as an illustration."
      }
    },
    {
      "p": "A 15-year term costs $717 a month more than a 30-year term but saves $212,235 in interest. Going from 25 to 30 years lowers the payment by only $130 a month and adds $74,947 in interest. The longer terms make the payment more manageable, which matters, but the price of that flexibility is large."
    },
    {
      "callout": "<strong>A middle path.</strong> If the payment on a shorter term is too tight, you can take the longer term and overpay when you can, provided the mortgage allows overpayments without a charge. You keep the lower required payment as a safety net and still cut the interest."
    },
    {
      "h2": "How the interest rate changes the payment",
      "id": "rate"
    },
    {
      "p": "For $300,000 over 25 years, at a range of illustrative rates:"
    },
    {
      "table": {
        "head": ["Interest rate", "Monthly payment", "Total interest", "Total repaid"],
        "num": [1, 2, 3],
        "rows": [
          ["4.0%", "$1,584", "$175,053", "$475,053"],
          ["5.0%", "$1,754", "$226,131", "$526,131"],
          ["5.5%", "$1,842", "$252,679", "$552,679"],
          ["6.0%", "$1,933", "$279,871", "$579,871"],
          ["6.5%", "$2,026", "$307,686", "$607,686"],
          ["7.0%", "$2,120", "$336,101", "$636,101"],
          ["7.5%", "$2,217", "$365,092", "$665,092"],
          ["8.0%", "$2,315", "$394,635", "$694,635"]
        ],
        "note": "$300,000 repaid over 25 years in every row. These are example rates, not current market rates."
      }
    },
    {
      "p": "The difference between 6.0% and 6.5% is $93 a month, which sounds modest, but it adds up to $27,815 over the term. Shopping around for a mortgage, or improving your deposit and credit position before you apply, can be worth more than almost any other financial decision you make that year."
    },
    {
      "h2": "How much the down payment matters",
      "id": "down-payment"
    },
    {
      "p": "A bigger down payment means a smaller loan. On a $400,000 home at 6.5% over 25 years:"
    },
    {
      "table": {
        "head": ["Down payment", "Loan amount", "Monthly payment", "Total interest"],
        "num": [1, 2, 3],
        "rows": [
          ["5% ($20,000)", "$380,000", "$2,566", "$389,736"],
          ["10% ($40,000)", "$360,000", "$2,431", "$369,224"],
          ["20% ($80,000)", "$320,000", "$2,161", "$328,199"],
          ["25% ($100,000)", "$300,000", "$2,026", "$307,686"]
        ],
        "note": "The same rate is assumed in every row so that only the loan size changes."
      }
    },
    {
      "p": "In reality the deposit affects the rate too. Lenders generally offer better rates as the loan-to-value ratio falls, and in the US a smaller down payment on a conventional loan usually means paying PMI. Both effects make a larger deposit worth more than this table shows, but the exact thresholds vary by lender and country, so check your own offers."
    },
    {
      "h2": "What the calculator does not cover",
      "id": "excluded"
    },
    {
      "ul": [
        "<strong>Property tax, insurance, PMI and HOA or service charges.</strong> Add these to the payment to get your real monthly housing cost.",
        "<strong>Closing costs and fees</strong>: arrangement or origination fees, valuation or appraisal, legal or conveyancing costs, and any purchase taxes such as stamp duty or transfer tax.",
        "<strong>Rate changes.</strong> The rate is assumed fixed for the full term. Adjustable-rate mortgages, and fixed deals that end after a few years and move to a different rate, will not follow this schedule. To estimate the effect, re-run the calculator with the remaining balance from the schedule, the new rate and the years left.",
        "<strong>Interest-only mortgages.</strong> This calculator assumes the loan is repaid in full over the term.",
        "<strong>Overpayments.</strong> The schedule assumes you pay exactly the required amount every month."
      ]
    }
  ],
  "faq": [
    {
      "q": "What is the monthly payment on a $300,000 mortgage?",
      "a": "At 6.5% over 25 years it is $2,026 a month in principal and interest. Over 30 years at the same rate it is $1,896, and over 15 years $2,613. Property tax, insurance and any PMI come on top."
    },
    {
      "q": "Does this mortgage calculator include taxes and insurance?",
      "a": "No. It shows principal and interest only. Property tax, homeowners or buildings insurance, PMI, HOA or service charges and lender fees are not included, so add them to estimate your full monthly housing cost."
    },
    {
      "q": "Should I choose a 15-year or a 30-year mortgage?",
      "a": "A 15-year mortgage has a higher payment but far less interest. On $300,000 at 6.5%, it costs $717 a month more than a 30-year loan and saves $212,235 in interest. The 30-year loan gives more breathing room each month; choose based on what you can afford reliably."
    },
    {
      "q": "What is an amortization schedule?",
      "a": "It is a table showing, for each period of the loan, how much of your payments went to interest, how much to principal, and what balance remains. The schedule on this page is summed by year. Early years are dominated by interest; later years are mostly principal."
    },
    {
      "q": "Why does my mortgage balance go down so slowly at first?",
      "a": "Interest is charged on the balance you owe, which is largest at the start. On a $300,000 loan at 6.5%, the first month's interest is $1,625 of a $2,026 payment. Only as the balance shrinks does more of each payment go to principal."
    },
    {
      "q": "How much does a lower interest rate save?",
      "a": "It depends on the loan, but it adds up quickly. On $300,000 over 25 years, 6.0% instead of 6.5% saves $93 a month and $27,815 in total interest. Use the calculator to compare the offers you actually have."
    },
    {
      "q": "Do overpayments reduce the interest on a mortgage?",
      "a": "Yes. Extra money paid toward the principal lowers the balance that interest is charged on, so you pay less interest and finish sooner. Check your mortgage terms first, as some fixed-rate deals limit overpayments or charge for paying early."
    },
    {
      "q": "Can I use this calculator for a UK or European mortgage?",
      "a": "Yes, for a repayment mortgage. The maths is the same in any currency, so pick pounds or euros and enter your loan, rate and term. It does not model interest-only mortgages or the change in rate when a fixed deal ends."
    },
    {
      "q": "What if my rate changes after a few years?",
      "a": "The calculator assumes one rate for the whole term. To see the effect of a new rate, read the balance at the end of the fixed period from the schedule, then enter that balance, the new rate and the remaining years as a new calculation."
    }
  ],
  "related": [
    "financial/loan-calculator",
    "financial/car-loan-calculator",
    "financial/personal-loan-calculator",
    "financial/compound-interest-calculator",
    "financial/investment-calculator",
    "financial/cd-calculator",
    "business/salary-calculator"
  ]
};

export default content;
