// Converted from the static site on 2026-11-30. This file is now the source.
// Rewritten for US/UK/EU readers on 2026-11-30. Every figure comes from
// tools/figures/loan-calculator.mts.
import type { ToolContent } from "@/site/types";
import { LOAN_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: LOAN_SOURCES,
  "h1": "Loan Calculator",
  "intro": "Work out the monthly payment, total interest and total cost of any loan.",
  "title": "Loan Calculator - Monthly Payment &amp; Total Interest",
  "description": "Free loan calculator. Work out the monthly payment, total interest and total cost of any loan from the amount borrowed, the interest rate and the term.",
  "keywords": "loan calculator, loan payment calculator, monthly payment calculator, loan interest calculator, amortization calculator, loan repayment calculator, total cost of loan",
  "features": "Monthly payment, total interest and total repaid, principal and interest split, works in dollars, pounds, euros and other currencies",
  "appCategory": "FinanceApplication",
  "howto": [
    {
      "name": "Enter the loan amount",
      "text": "Type the amount you want to borrow, or drag the slider."
    },
    {
      "name": "Enter the interest rate",
      "text": "Use the annual interest rate the lender has quoted you."
    },
    {
      "name": "Set the loan term",
      "text": "Choose how many years you will take to repay the loan."
    },
    {
      "name": "Read the result",
      "text": "The calculator shows the monthly payment, the total interest and the total amount you will repay."
    }
  ],
  "body": [
    {
      "h2": "What this loan calculator tells you",
      "id": "what"
    },
    {
      "lead": "Enter how much you want to borrow, the annual interest rate and the loan term, and the calculator returns three numbers: the fixed monthly payment, the total interest you will pay, and the total amount repaid. With the default inputs - $25,000 at 7.5% over 5 years - that is a monthly payment of <strong>$501</strong>, total interest of <strong>$5,057</strong> and <strong>$30,057</strong> repaid in all."
    },
    {
      "p": "It works for any standard amortizing loan: a personal loan, an auto loan, a student loan on a fixed repayment plan, a home improvement loan or a mortgage. All of them use the same arithmetic. The payment stays the same every month, and each payment covers the interest due that month plus a slice of the original balance, so the loan reaches exactly zero on the final payment."
    },
    {
      "p": "The math does not care about currency. A loan of 25,000 pounds or 25,000 euros at the same rate and term has the same payment in pounds or euros. Use the currency picker to change the symbol; the numbers do not change."
    },
    {
      "takeaways": [
        "The monthly payment is fixed; the split between interest and principal inside it shifts every month.",
        "A longer term lowers the payment but raises the total interest, often by more than people expect.",
        "A small difference in rate adds up to real money over the life of a loan.",
        "Extra payments made early save far more interest than the same amount paid late.",
        "The figures cover principal and interest only - no fees, insurance or penalties."
      ]
    },
    {
      "h2": "How to use the calculator",
      "id": "how-to-use"
    },
    {
      "steps": [
        "<strong>Enter the loan amount.</strong> Use the amount you will actually borrow, after any down payment or trade-in.",
        "<strong>Enter the annual interest rate.</strong> Use the rate on your loan offer. If you have only seen an advertised range, try the top of the range as well as the bottom.",
        "<strong>Set the loan term in years.</strong> Run it at two or three different terms. The total interest moves much more than the monthly payment does.",
        "<strong>Read the three results:</strong> the monthly payment, the total interest, and the total repaid (principal plus interest).",
        "<strong>Check the payment against your budget.</strong> The question is not whether a lender will approve it, but whether you can keep paying it comfortably if your circumstances change."
      ]
    },
    {
      "h2": "The loan payment formula",
      "id": "formula"
    },
    {
      "formula": "M = P × r × (1 + r)<sup>n</sup> / ((1 + r)<sup>n</sup> - 1)",
      "where": [
        "M = monthly payment",
        "P = principal (the amount borrowed)",
        "r = monthly interest rate = annual rate ÷ 12 ÷ 100",
        "n = number of monthly payments = years × 12"
      ]
    },
    {
      "p": "The total repaid is M × n, and the total interest is that figure minus the principal. The formula finds the one fixed payment that clears the balance, with interest charged monthly on whatever is still owed, in exactly n payments. It is the standard formula for a fixed-rate amortizing loan, so for the same rate and term it should agree with a lender's quote to within rounding."
    },
    {
      "p": "If the rate is 0%, the formula divides by zero, so the calculator simply splits the principal into equal payments: $12,000 over 2 years at 0% is $500 a month with no interest."
    },
    {
      "h2": "Worked example",
      "id": "example"
    },
    {
      "p": "Take the default loan: $25,000 at 7.5% a year, repaid over 5 years."
    },
    {
      "ul": [
        "Monthly rate <em>r</em> = 7.5 ÷ 12 ÷ 100 = 0.00625",
        "Number of payments <em>n</em> = 5 × 12 = 60",
        "Monthly payment = <strong>$501</strong>",
        "Total repaid = <strong>$30,057</strong>",
        "Total interest = <strong>$5,057</strong>, about 20.2% of the amount borrowed"
      ]
    },
    {
      "p": "The calculator works out the total from the unrounded payment, so it is not exactly $501 × 60. The difference is a few dollars of rounding; lenders handle it by adjusting the final payment."
    },
    {
      "p": "In the first month, interest is 0.625% of $25,000, which is <strong>$156</strong>. The rest of the $501 payment, about <strong>$345</strong>, reduces the balance. Each month the balance is a little smaller, so the interest is a little less and more of the same payment goes to principal."
    },
    {
      "h2": "How the balance falls year by year",
      "id": "amortization"
    },
    {
      "p": "Amortization is the name for this gradual shift from interest to principal. Here is the same $25,000 loan at 7.5% over 5 years, summed by year:"
    },
    {
      "table": {
        "head": ["Year", "Principal paid", "Interest paid", "Balance at year end"],
        "num": [1, 2, 3],
        "rows": [
          ["1", "$4,282", "$1,730", "$20,718"],
          ["2", "$4,614", "$1,397", "$16,104"],
          ["3", "$4,972", "$1,039", "$11,132"],
          ["4", "$5,358", "$653", "$5,774"],
          ["5", "$5,774", "$237", "$0"]
        ],
        "note": "$25,000 at 7.5% a year, 60 monthly payments, interest charged monthly. Year totals are rounded to whole dollars."
      }
    },
    {
      "p": "About a third of all the interest on this loan is paid in the first year. That front-loading is stronger on longer loans, and it is why the timing of any extra payment matters so much. For a full year-by-year schedule on a long loan, use the <a href=\"/financial/mortgage-calculator\">mortgage calculator</a>, which prints one."
    },
    {
      "h2": "How the loan term changes the cost",
      "id": "term"
    },
    {
      "p": "Stretching a loan over more years lowers the monthly payment, but you pay interest for longer. For $25,000 at 7.5%:"
    },
    {
      "table": {
        "head": ["Loan term", "Monthly payment", "Total interest", "Total repaid"],
        "num": [1, 2, 3],
        "rows": [
          ["2 years", "$1,125", "$2,000", "$27,000"],
          ["3 years", "$778", "$2,996", "$27,996"],
          ["4 years", "$604", "$4,015", "$29,015"],
          ["5 years", "$501", "$5,057", "$30,057"],
          ["6 years", "$432", "$6,122", "$31,122"],
          ["7 years", "$383", "$7,210", "$32,210"]
        ],
        "note": "$25,000 at 7.5% a year in every row."
      }
    },
    {
      "p": "Going from 2 years to 7 cuts the payment to about a third, but the interest bill more than triples. The right term is usually the shortest one whose payment you can carry without strain."
    },
    {
      "callout": "<strong>Each extra year buys less.</strong> Because (1 + r)<sup>n</sup> sits in both halves of the formula, the payment does not fall in a straight line as the term grows. On a $200,000 loan at 7.5%, moving from 10 to 20 years cuts the payment by 32.1% (from $2,374 to $1,611). Moving from 20 to 30 years cuts it by only another 13.2% - $213 a month - while adding $116,749 in interest."
    },
    {
      "h2": "How the interest rate changes the cost",
      "id": "rate"
    },
    {
      "p": "For the same $25,000 over 5 years, here is what different rates do. The rates are illustrative, not a guide to what lenders charge today:"
    },
    {
      "table": {
        "head": ["Interest rate", "Monthly payment", "Total interest", "Total repaid"],
        "num": [1, 2, 3],
        "rows": [
          ["5.0%", "$472", "$3,307", "$28,307"],
          ["6.0%", "$483", "$3,999", "$28,999"],
          ["7.0%", "$495", "$4,702", "$29,702"],
          ["7.5%", "$501", "$5,057", "$30,057"],
          ["8.0%", "$507", "$5,415", "$30,415"],
          ["9.0%", "$519", "$6,138", "$31,138"],
          ["10.0%", "$531", "$6,871", "$31,871"],
          ["12.0%", "$556", "$8,367", "$33,367"]
        ],
        "note": "$25,000 repaid over 5 years in every row."
      }
    },
    {
      "p": "Each percentage point adds $11 or $12 a month here, which looks small, but it adds about $700 of interest over the five years. On a bigger or longer loan the same point is worth far more. Comparing offers on rate, and asking a lender to match a better written offer, is usually time well spent."
    },
    {
      "h2": "Interest rate vs APR",
      "id": "apr"
    },
    {
      "p": "Lenders usually quote two figures. The <strong>interest rate</strong> is what is charged on the balance. The <strong>APR</strong> (annual percentage rate) folds in certain fees as well, so it gives a better picture of the full cost and is the fairer figure for comparing offers."
    },
    {
      "p": "This calculator uses the rate you type in and nothing else. Enter the interest rate to see the payment the lender will actually take each month. Fees are a separate cost: if a loan has an upfront fee, add it to the total interest when you compare offers."
    },
    {
      "h2": "Ways to pay less interest",
      "id": "reduce"
    },
    {
      "ul": [
        "<strong>Borrow less.</strong> A larger down payment lowers both the payment and the interest, with no catch.",
        "<strong>Choose a shorter term</strong> if the payment is still comfortable. The term table above shows how fast interest grows with each extra year.",
        "<strong>Compare rates.</strong> Get several quotes, and check whether a better credit history or a co-applicant would get you a lower rate.",
        "<strong>Make extra payments early.</strong> Money paid above the scheduled amount goes straight to principal, so every later month charges interest on a smaller balance. Check that your lender applies extra payments to principal and does not charge an early repayment fee.",
        "<strong>Refinance if rates fall</strong> or your credit improves, as long as the fees for switching do not eat the saving."
      ]
    },
    {
      "callout": "<strong>Shorten the term, not the payment.</strong> After an extra payment, some lenders let you keep the same monthly payment and finish sooner, or keep the same end date and pay less each month. Finishing sooner saves more interest, because it removes whole months of interest from the end of the loan."
    },
    {
      "h2": "What the result does not include",
      "id": "excluded"
    },
    {
      "p": "The calculator assumes a fixed rate for the whole term, equal monthly payments and no extra payments. It does not include:"
    },
    {
      "ul": [
        "<strong>Origination, arrangement or application fees</strong>, whether paid upfront or added to the loan.",
        "<strong>Insurance</strong> sold alongside the loan, such as payment protection.",
        "<strong>Early repayment charges</strong>, where a lender applies them.",
        "<strong>Late payment fees</strong>, and the extra cost of borrowing after a missed payment hurts your credit record.",
        "<strong>Rate changes</strong> on a variable-rate loan. To see the effect of a rise, run the calculator again at the higher rate for the remaining balance and term."
      ]
    }
  ],
  "faq": [
    {
      "q": "How is a monthly loan payment calculated?",
      "a": "With the amortization formula M = P × r × (1 + r)^n / ((1 + r)^n - 1), where P is the amount borrowed, r is the monthly rate (annual rate divided by 12 and by 100) and n is the number of monthly payments. Total interest is the payment multiplied by n, minus the amount borrowed."
    },
    {
      "q": "What is the monthly payment on a $25,000 loan?",
      "a": "It depends on the rate and term. At 7.5% over 5 years it is $501 a month, with $5,057 of total interest. Over 3 years at the same rate it is $778 a month with $2,996 of interest. Enter your own rate and term to see your figure."
    },
    {
      "q": "Does my monthly payment change over the loan?",
      "a": "On a fixed-rate loan, no. The payment is the same every month; only the split between interest and principal changes. On a variable-rate loan the payment can change when the rate does, or the lender may keep the payment and change the term instead."
    },
    {
      "q": "Is it better to choose a longer or a shorter loan term?",
      "a": "A longer term gives a smaller payment but costs more interest in total. On $25,000 at 7.5%, a 7-year term costs $383 a month and $7,210 in interest, against $501 a month and $5,057 over 5 years. Pick the shortest term whose payment you can keep up comfortably."
    },
    {
      "q": "Why is most of my early payment interest?",
      "a": "Interest is charged on the balance you still owe, and the balance is largest at the start. As you repay principal the interest falls, so more of each payment goes to the balance. On a long loan such as a mortgage, interest can make up most of each payment for years."
    },
    {
      "q": "Do extra payments reduce the total interest?",
      "a": "Yes, as long as the lender applies them to the principal. A smaller balance means less interest every month from then on, and the earlier you pay extra the more you save. Check the loan terms for early repayment charges first."
    },
    {
      "q": "What is the difference between the interest rate and APR?",
      "a": "The interest rate is the charge on the balance. APR adds certain fees on top, expressed as a yearly rate, so it is better for comparing offers. This calculator uses the rate you enter, so use the interest rate to see the actual monthly payment and add any fees yourself."
    },
    {
      "q": "Does this calculator include fees or insurance?",
      "a": "No. It shows principal and interest only. Origination or arrangement fees, insurance, early repayment charges and late fees all vary by lender and are not included, so add them when you compare the total cost of different offers."
    },
    {
      "q": "Can I use it for pounds, euros or other currencies?",
      "a": "Yes. The formula works the same in any currency, so a loan of 25,000 pounds or euros at the same rate and term gives the same numbers. The currency picker only changes the symbol shown."
    },
    {
      "q": "Why is the total repaid not exactly the payment times the number of months?",
      "a": "The calculator multiplies the unrounded payment by the number of months and then rounds, while the payment shown is rounded to the nearest whole unit. The two can differ by a few units. Lenders usually absorb the difference in the final payment."
    }
  ],
  "related": [
    "financial/credit-card-payoff-calculator",
    "financial/mortgage-calculator",
    "financial/car-loan-calculator",
    "financial/personal-loan-calculator",
    "financial/compound-interest-calculator",
    "financial/cd-calculator",
    "financial/investment-calculator",
    "financial/salary-calculator"
  ]
};

export default content;
