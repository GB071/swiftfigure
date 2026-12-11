// Converted from the static site on 2026-11-30. This file is now the source.
// Article figures come from tools/figures/savings-calculator.mts.
import type { ToolContent } from "@/site/types";
import { SAVINGS_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: SAVINGS_SOURCES,
  "h1": "Savings Calculator",
  "intro": "See how regular monthly deposits grow, and how much of the final balance is interest.",
  "title": "Savings Calculator - Regular Monthly Deposits",
  "ogTitle": "Savings Calculator - Regular Monthly Deposits",
  "description": "Free savings calculator. See how regular monthly deposits grow with compound interest, and how much of the final balance is interest you have earned.",
  "keywords": "savings calculator, monthly savings calculator, regular savings calculator, savings growth calculator, compound savings calculator, how much will I save",
  "features": "Fixed monthly deposits, monthly compounding, terms from 1 to 10 years, deposit and interest breakdown, multi-currency",
  "appCategory": "FinanceApplication",
  "howto": [
    {
      "name": "Enter the monthly deposit",
      "text": "Type the fixed amount you plan to save every month."
    },
    {
      "name": "Enter the interest rate",
      "text": "Use the annual interest rate on the account you are saving into. Interest is compounded monthly, so use the stated interest rate rather than the APY (US) or AER (UK), which already include compounding."
    },
    {
      "name": "Set the time period",
      "text": "Choose how many whole years you will keep saving, from 1 to 10."
    },
    {
      "name": "Read the final balance",
      "text": "The calculator shows the total you deposited, the interest earned and the final balance."
    }
  ],
  "body": [
    {
      "h2": "What this savings calculator works out",
      "id": "what"
    },
    {
      "lead": "Put the same amount into savings every month and the balance grows from two sources: your own deposits and the interest they earn. This calculator shows how big the balance gets after a set number of years, and how much of it is interest rather than money you paid in."
    },
    {
      "p": "It fits any plan built on a fixed monthly amount: a regular saver account, a habit of moving money into a savings account on payday, or putting aside a set sum toward a house deposit, a car or an emergency fund. The rate is treated as fixed for the whole period, so the result is what that rate would produce, not a forecast of what any particular bank will pay."
    },
    {
      "takeaways": [
        "Each deposit is assumed to arrive at the start of a month and earns interest from that month on.",
        "Interest is compounded monthly at one twelfth of the annual rate you enter.",
        "Early deposits earn interest for longer than later ones, so the interest share grows with time.",
        "Over short periods most of the balance is your own money; interest becomes a larger slice only over many years.",
        "The figures are before tax and assume the rate never changes, which real variable-rate accounts rarely do."
      ]
    },
    {
      "h2": "How to use the calculator",
      "id": "how-to-use"
    },
    {
      "steps": [
        "<strong>Enter the monthly deposit.</strong> This amount stays the same every month. Choose your currency with the selector; the math is identical for dollars, pounds and euros.",
        "<strong>Enter the annual interest rate</strong> on the account, as a percentage.",
        "<strong>Set the time period</strong> in whole years, from 1 to 10.",
        "<strong>Read the results.</strong> The panel shows the total deposited, the interest earned and the final balance, rounded to whole currency units."
      ]
    },
    {
      "h2": "Exactly how the balance is calculated",
      "id": "formula"
    },
    {
      "p": "The calculator treats the term as a number of months (years × 12) and assumes each deposit is paid in on the first day of a month. Interest is added monthly at the annual rate divided by 12, and every deposit keeps compounding until the end of the term. The first deposit therefore earns interest for every month of the term, and the last deposit earns one month of interest."
    },
    {
      "formula": "FV = M × [(1 + i)<sup>n</sup> - 1] ÷ i × (1 + i)",
      "where": [
        "FV = Final balance",
        "M = Monthly deposit",
        "i = Annual interest rate ÷ 100 ÷ 12 (the monthly rate)",
        "n = Number of monthly deposits (years × 12)"
      ]
    },
    {
      "p": "This is the standard future value of a series of equal payments made at the start of each period, sometimes called an annuity due. The final <em>(1 + i)</em> term is what gives every deposit, including the last one, a month of interest. Interest earned is the final balance minus the total deposited, M × n."
    },
    {
      "callout": "Banks do not all work this way. Some pay interest yearly rather than monthly, some calculate it daily, and some regular saver accounts pay interest only on the balance from the day each deposit arrives. Treat the result as a close estimate for a fixed-rate monthly plan, and check your account terms for the exact method."
    },
    {
      "h2": "Worked example: $200 a month at 5% for five years",
      "id": "example"
    },
    {
      "ul": [
        "Monthly rate i = 0.05 ÷ 12 ≈ 0.004167",
        "Number of deposits n = 5 × 12 = 60",
        "Total deposited = 200 × 60 = <strong>12,000</strong>",
        "The first deposit grows for 60 months to about 257; the last grows for one month to 200.83",
        "Final balance ≈ <strong>13,658</strong>",
        "Interest earned ≈ <strong>1,658</strong>, about 12.1% of the final balance"
      ]
    },
    {
      "h2": "How $200 a month grows over time",
      "id": "growth"
    },
    {
      "table": {
        "head": [
          "Years",
          "Total deposited",
          "Interest earned",
          "Final balance"
        ],
        "num": [
          1,
          2,
          3
        ],
        "rows": [
          ["1", "2,400", "66", "2,466"],
          ["2", "4,800", "258", "5,058"],
          ["3", "7,200", "583", "7,783"],
          ["5", "12,000", "1,658", "13,658"],
          ["7", "16,800", "3,349", "20,149"],
          ["10", "24,000", "7,186", "31,186"]
        ],
        "note": "$200 deposited at the start of each month, 5% a year compounded monthly. Rounded to whole units."
      }
    },
    {
      "p": "Doubling the time does far more than double the interest. After five years interest is about 12.1% of the balance; after ten it is about 23.0%. The deposits from the early years have had longer to compound, and the balance they compound on is larger."
    },
    {
      "h2": "What changes the result most",
      "id": "levers"
    },
    {
      "p": "Three inputs drive the final balance: how much you save, for how long, and at what rate. Over a five-year horizon the monthly amount dominates. Every figure in the table below scales in proportion to the deposit, so doubling the deposit doubles both the balance and the interest."
    },
    {
      "table": {
        "head": [
          "Monthly deposit",
          "Total deposited",
          "Interest earned",
          "Final balance"
        ],
        "num": [
          0,
          1,
          2,
          3
        ],
        "rows": [
          ["50", "3,000", "414", "3,414"],
          ["100", "6,000", "829", "6,829"],
          ["250", "15,000", "2,072", "17,072"],
          ["500", "30,000", "4,145", "34,145"],
          ["1,000", "60,000", "8,289", "68,289"]
        ],
        "note": "5% a year compounded monthly, 5 years, deposits at the start of each month."
      }
    },
    {
      "p": "The rate matters too, but less than people expect over a few years. On $200 a month for five years, moving from 4% to 5% adds 354 of interest, while the deposits themselves total 12,000."
    },
    {
      "table": {
        "head": [
          "Annual rate",
          "Interest earned",
          "Final balance"
        ],
        "num": [
          1,
          2
        ],
        "rows": [
          ["2%", "630", "12,630"],
          ["3%", "962", "12,962"],
          ["4%", "1,304", "13,304"],
          ["5%", "1,658", "13,658"],
          ["6%", "2,024", "14,024"]
        ],
        "note": "$200 a month for 5 years, total deposited 12,000."
      }
    },
    {
      "h2": "Monthly saving vs a lump sum",
      "id": "lump-sum"
    },
    {
      "p": "Saving 12,000 over five years in monthly steps earns much less interest than depositing 12,000 on day one. At the same 5% compounded monthly, the lump sum grows to 15,400 (3,400 of interest) against 13,658 (1,658 of interest) for the monthly plan. On average the monthly money is invested for only about half the term."
    },
    {
      "p": "That is not an argument against monthly saving; most people save from income and do not have the lump sum to start with. It does mean that if you already have the money, the <a href=\"/financial/cd-calculator\">CD calculator</a> is the better model, and that comparing the interest on a regular saver with a fixed-rate bond needs this difference in mind."
    },
    {
      "h2": "Points to check on a real savings account",
      "id": "checklist"
    },
    {
      "ul": [
        "<strong>Is the rate fixed or variable?</strong> Many easy-access accounts change their rate over time. The calculator assumes one rate for the whole period.",
        "<strong>Are there deposit limits?</strong> Regular saver accounts often cap the monthly amount and may restrict withdrawals or missed payments.",
        "<strong>How is interest calculated and paid?</strong> Daily, monthly or yearly crediting all give slightly different results from the monthly model used here.",
        "<strong>Is the money protected?</strong> Bank deposits are usually covered up to a limit by a government-backed scheme. Check the current limit and that your provider is covered.",
        "<strong>What about tax?</strong> Savings interest is usually taxable, with allowances and tax-advantaged accounts that vary by country. The calculator shows interest before tax.",
        "<strong>What about inflation?</strong> A balance that grows in currency terms can still buy less if prices rise faster than the interest rate."
      ]
    },
    {
      "p": "To add a starting balance on top of monthly deposits, or to choose a different compounding frequency, use the <a href=\"/financial/compound-interest-calculator\">compound interest calculator</a>. For long-term goals invested in markets rather than cash, see the <a href=\"/financial/investment-calculator\">investment calculator</a>."
    }
  ],
  "faq": [
    {
      "q": "How much will I have if I save $200 a month?",
      "a": "At 5% a year compounded monthly, with each deposit made at the start of the month, $200 a month grows to about 13,658 after 5 years and about 31,186 after 10 years. Of that, 12,000 and 24,000 respectively are your own deposits; the rest is interest."
    },
    {
      "q": "How does this savings calculator compound interest?",
      "a": "Monthly. It divides the annual rate by 12, assumes each deposit is made at the start of a month, and lets every deposit compound until the end of the term. The first deposit earns interest for the full term and the last earns one month of interest."
    },
    {
      "q": "Will my bank give me exactly this figure?",
      "a": "Probably not to the cent. Banks differ in whether they calculate interest daily, monthly or yearly, when they credit it, and when your deposit counts as received. Variable rates also change over time. Use the result as an estimate and check your account terms for the method."
    },
    {
      "q": "Why is the interest so small compared with what I deposited?",
      "a": "Because most of the money has not been in the account long. A deposit made in the final month earns only one month of interest. Over 5 years at 5%, interest is about 12.1% of the final balance; over 10 years it rises to about 23.0%."
    },
    {
      "q": "Is it better to save monthly or put in a lump sum?",
      "a": "If you already have the money, a lump sum earns more because all of it is invested from day one. At 5% compounded monthly for 5 years, 12,000 deposited up front grows to 15,400, while 200 a month for the same period reaches 13,658. Monthly saving suits money that comes from income."
    },
    {
      "q": "What if my deposits go in at the end of the month instead?",
      "a": "The calculator assumes the start of the month, so every deposit earns one more month of interest than it would if paid at the end. If your deposits arrive late in the month, the real balance will be slightly lower than the figure shown."
    },
    {
      "q": "Can I include a starting balance?",
      "a": "Not on this calculator, which models monthly deposits from zero. Use the compound interest calculator in its lump sum plus monthly mode for a starting balance with regular top-ups, or the CD calculator for a single deposit on its own."
    },
    {
      "q": "Does the result include tax or inflation?",
      "a": "No. The balance shown is before any tax on interest and in today's currency units, with no adjustment for inflation. Tax rules and allowances vary by country, so check what applies to you."
    },
    {
      "q": "What interest rate should I enter?",
      "a": "Enter the annual interest rate on the account you are using, not the APY or AER, because the calculator applies monthly compounding itself. Rates change, so check the current figure with your bank. If the account rate is variable, try a few values to see the range of possible outcomes rather than relying on a single figure."
    }
  ],
  "related": [
    "financial/savings-goal-calculator",
    "financial/inflation-calculator",
    "financial/cd-calculator",
    "financial/investment-calculator",
    "financial/compound-interest-calculator",
    "financial/mutual-fund-calculator",
    "financial/retirement-calculator",
    "financial/loan-calculator"
  ]
};

export default content;
