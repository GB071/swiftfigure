// Converted from the static site on 2026-11-30. This file is now the source.
// Article figures come from tools/figures/cd-calculator.mts.
import type { ToolContent } from "@/site/types";
import { CD_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: CD_SOURCES,
  "h1": "CD Calculator",
  "intro": "Find the maturity value and interest earned on a certificate of deposit, fixed-rate savings bond or term deposit.",
  "title": "CD Calculator - Certificate of Deposit Maturity Value",
  "ogTitle": "CD Calculator - Certificate of Deposit Maturity Value",
  "description": "Free CD calculator for certificates of deposit, fixed-rate bonds and term deposits. See the maturity value, interest earned and how compounding changes it.",
  "keywords": "CD calculator, certificate of deposit calculator, CD interest calculator, CD maturity calculator, fixed rate bond calculator, term deposit calculator, APY calculator",
  "features": "Monthly, quarterly, half-yearly and yearly compounding, terms from 6 months to 10 years, maturity and interest breakdown, multi-currency",
  "appCategory": "FinanceApplication",
  "howto": [
    {
      "name": "Enter the deposit amount",
      "text": "Type the lump sum you plan to lock away in the CD, bond or term deposit."
    },
    {
      "name": "Enter the interest rate",
      "text": "Use the annual rate offered for the term you have chosen."
    },
    {
      "name": "Set the term",
      "text": "Choose how long the deposit runs, from 6 months to 10 years in half-year steps."
    },
    {
      "name": "Choose the compounding frequency",
      "text": "Pick how often interest is added to the balance: monthly, quarterly, half-yearly or yearly."
    },
    {
      "name": "Read the maturity amount",
      "text": "The calculator shows the total at maturity, the principal and the interest earned."
    }
  ],
  "body": [
    {
      "h2": "What a CD, fixed-rate bond or term deposit is",
      "id": "what"
    },
    {
      "lead": "A certificate of deposit (CD) is a deal with a bank: you hand over a lump sum for a fixed term, and the bank pays a fixed rate of interest on it. In the UK the same product is usually called a fixed-rate bond or fixed-term savings account; across much of Europe it is a term deposit. The names differ, the math does not."
    },
    {
      "p": "Because the rate is fixed for the whole term, you know the maturity value on the day you open the account. That certainty is the reason to use one. A CD will rarely beat inflation by much, and over long periods it will usually trail a stock market fund, but it pays back exactly what it promised on the date it promised."
    },
    {
      "p": "That makes it a sensible home for money with a date attached: a house deposit needed in two years, a tuition bill, a planned car purchase, or part of a cash reserve you are sure you will not need before the term ends."
    },
    {
      "takeaways": [
        "A CD or fixed-rate bond pays a contractually fixed rate, so the maturity value is known in advance.",
        "At the same stated rate, more frequent compounding pays slightly more, but the difference is small.",
        "APY (or AER in the UK) already includes compounding, so it is the fairer number for comparing accounts.",
        "Your money is normally locked in for the term; leaving early usually costs some interest, if it is allowed at all.",
        "Deposits are usually protected up to a limit by a government scheme, but check the current limit and whether your bank is covered."
      ]
    },
    {
      "h2": "How to use this CD calculator",
      "id": "how-to-use"
    },
    {
      "steps": [
        "<strong>Enter the deposit amount.</strong> This is the principal you place with the bank. Pick your currency with the selector; the calculation is the same for dollars, pounds or euros.",
        "<strong>Enter the annual interest rate</strong> offered for your chosen term. Rates usually differ by term, so use the one that matches.",
        "<strong>Set the term in years.</strong> Half-year steps let you model a 6-month or 18-month CD.",
        "<strong>Pick the compounding frequency.</strong> Check the account terms; if you are unsure, try monthly and yearly to see how much it matters (usually not much).",
        "<strong>Read the maturity amount</strong> and the interest earned in the results panel. Figures are rounded to whole currency units."
      ]
    },
    {
      "h2": "The formula the calculator uses",
      "id": "formula"
    },
    {
      "formula": "A = P × (1 + r/n)<sup>n×t</sup>",
      "where": [
        "A = Maturity amount",
        "P = Principal deposited",
        "r = Annual interest rate ÷ 100",
        "n = Number of times interest is compounded per year (12, 4, 2 or 1)",
        "t = Term in years"
      ]
    },
    {
      "p": "Interest earned is A - P. The calculator assumes interest stays in the account and compounds until maturity. Some accounts can pay interest out monthly or yearly instead; if you take it out, it stops earning interest and the total you receive is lower than the figure shown here."
    },
    {
      "h2": "Worked example: $10,000 at 5% for five years",
      "id": "example"
    },
    {
      "p": "Take a deposit of $10,000 at a stated rate of 5% a year, compounded quarterly, for 5 years:"
    },
    {
      "ul": [
        "r/n = 0.05 ÷ 4 = 0.0125 per quarter",
        "n × t = 4 × 5 = 20 quarters",
        "Growth factor = 1.0125<sup>20</sup> ≈ 1.282037",
        "A = 10,000 × 1.282037 ≈ <strong>12,820</strong>",
        "Interest earned = <strong>2,820</strong>"
      ]
    },
    {
      "h2": "How $10,000 grows at 5% over different terms",
      "id": "growth"
    },
    {
      "table": {
        "head": [
          "Term",
          "Principal",
          "Interest earned",
          "Maturity amount"
        ],
        "num": [
          1,
          2,
          3
        ],
        "rows": [
          ["6 months", "10,000", "252", "10,252"],
          ["1 year", "10,000", "509", "10,509"],
          ["2 years", "10,000", "1,045", "11,045"],
          ["3 years", "10,000", "1,608", "11,608"],
          ["5 years", "10,000", "2,820", "12,820"],
          ["10 years", "10,000", "6,436", "16,436"]
        ],
        "note": "Stated rate 5% a year, compounded quarterly, interest left to compound. Rounded to whole units."
      }
    },
    {
      "p": "Notice that the ten-year interest is more than twice the five-year interest. That is compounding at work: in the later years, interest is being earned on a larger balance that already includes earlier interest."
    },
    {
      "h2": "Compounding frequency, APY and AER",
      "id": "frequency"
    },
    {
      "p": "The more often interest is added to the balance, the sooner that interest starts earning interest itself. At the same stated rate, monthly compounding beats yearly compounding, but only slightly. The last column shows the effective annual yield, which is what one year of growth works out to once compounding is included."
    },
    {
      "table": {
        "head": [
          "Compounding",
          "Interest earned",
          "Maturity amount",
          "Effective annual yield"
        ],
        "num": [
          1,
          2,
          3
        ],
        "rows": [
          ["Yearly", "2,763", "12,763", "5.00%"],
          ["Half-yearly", "2,801", "12,801", "5.06%"],
          ["Quarterly", "2,820", "12,820", "5.09%"],
          ["Monthly", "2,834", "12,834", "5.12%"]
        ],
        "note": "$10,000 at a stated rate of 5% for 5 years. Yield is one year of growth on the same formula, to two decimals."
      }
    },
    {
      "p": "In the US, banks advertise this effective figure as the <strong>APY</strong> (annual percentage yield). In the UK the equivalent is the <strong>AER</strong> (annual equivalent rate). Both already fold in the compounding, which is why they are the fairer basis for comparing two accounts that compound differently."
    },
    {
      "callout": "<strong>Entering an APY or AER?</strong> Choose <em>Yearly</em> compounding. Because the APY is already the one-year growth rate, compounding it yearly gives the right answer: 5% entered yearly turns 10,000 into 10,500 after one year. Entering 5% with monthly compounding would give 10,512 and slightly overstate what you will receive."
    },
    {
      "h2": "Why the rate matters more than the compounding",
      "id": "rate"
    },
    {
      "p": "Moving from yearly to monthly compounding adds 71 of interest on the example above. Moving the rate up by half a percentage point, from 4.5% to 5% or from 5% to 5.5%, adds 312 or 321. When you shop around, the headline rate is the lever that matters; compounding is a tie-breaker."
    },
    {
      "table": {
        "head": [
          "Stated rate",
          "Interest earned",
          "Maturity amount"
        ],
        "num": [
          1,
          2
        ],
        "rows": [
          ["3%", "1,612", "11,612"],
          ["4%", "2,202", "12,202"],
          ["4.5%", "2,508", "12,508"],
          ["5%", "2,820", "12,820"],
          ["5.5%", "3,141", "13,141"]
        ],
        "note": "$10,000 for 5 years, compounded quarterly."
      }
    },
    {
      "h2": "Things to check before you lock money away",
      "id": "checklist"
    },
    {
      "ul": [
        "<strong>Can you get the money out early?</strong> Many CDs charge an early-withdrawal penalty, often expressed as a number of months of interest. Many UK fixed-rate bonds do not allow withdrawals at all until maturity. Read the terms before you commit.",
        "<strong>Is the deposit protected?</strong> Bank deposits are usually covered up to a limit per person, per bank, by a government-backed scheme (the FDIC or NCUA in the US, the FSCS in the UK, national schemes across the EU). Check the current limit and confirm the bank or brand is covered, especially if you hold large sums.",
        "<strong>What happens at maturity?</strong> Some accounts roll over automatically into a new term at whatever rate applies then. Diary the maturity date so you can choose.",
        "<strong>How is the interest taxed?</strong> In most countries interest is taxable income, and the timing and allowances vary. Check the rules where you live; this calculator shows the figure before any tax.",
        "<strong>Consider a ladder.</strong> Splitting one large sum across several CDs with staggered maturities means part of your money becomes available at regular intervals, without breaking a deposit early.",
        "<strong>Compare like with like.</strong> Use APY or AER, not the stated rate, when two accounts compound at different frequencies."
      ]
    },
    {
      "callout": "Rates, protection limits, penalties and tax rules change and differ by country and by bank. The figures on this page show only what the formula above produces for the inputs given; they are not a quote from any bank.",
      "warn": true
    },
    {
      "h2": "CD or regular saving?",
      "id": "alternatives"
    },
    {
      "p": "A CD suits a lump sum you already have. If you are building savings month by month instead, the <a href=\"/financial/savings-calculator\">savings calculator</a> models regular monthly deposits. For a starting balance plus monthly top-ups at a chosen compounding frequency, use the <a href=\"/financial/compound-interest-calculator\">compound interest calculator</a>. For money you will not need for many years and can leave through market ups and downs, the <a href=\"/financial/investment-calculator\">investment calculator</a> shows how a higher but uncertain return might compare."
    }
  ],
  "faq": [
    {
      "q": "How is interest on a CD calculated?",
      "a": "With the compound interest formula A = P × (1 + r/n)^(n×t), where P is the deposit, r is the annual rate divided by 100, n is the number of compounding periods a year and t is the term in years. The interest earned is the maturity amount minus the deposit. For example, $10,000 at 5% compounded quarterly for 5 years grows to about $12,820."
    },
    {
      "q": "What is the difference between the interest rate and the APY?",
      "a": "The stated interest rate is the yearly rate before compounding. The APY (annual percentage yield) is what you actually earn over a year once compounding is included, so it is the same or higher. A 5% stated rate compounded monthly works out to an APY of about 5.12%."
    },
    {
      "q": "Is a UK fixed-rate bond the same as a CD?",
      "a": "In practice, yes. Both lock a lump sum away for a fixed term at a fixed rate and pay it back with interest at the end. The UK uses AER rather than APY for the effective rate, and access rules differ by provider, but this calculator handles both the same way."
    },
    {
      "q": "Which compounding frequency should I choose?",
      "a": "Use whatever the account terms say. If the bank quotes an APY or AER, enter that figure with yearly compounding, because the effect of compounding is already included in it. If it quotes a nominal rate with a stated frequency, enter both as given."
    },
    {
      "q": "Does monthly compounding make a big difference?",
      "a": "Not much. On $10,000 at 5% for 5 years, monthly compounding pays 2,834 of interest against 2,763 for yearly compounding, a gap of 71. A higher headline rate is worth far more than a more frequent compounding schedule."
    },
    {
      "q": "What happens if I need my money before the CD matures?",
      "a": "It depends on the account. Many CDs allow early withdrawal but charge a penalty, often a set number of months of interest, and some fixed-rate bonds do not allow access at all. A few no-penalty CDs exist, usually at a lower rate. Check the terms before you open the account."
    },
    {
      "q": "Is my money safe in a CD?",
      "a": "Bank deposits are usually protected up to a limit per person, per institution, by a government-backed scheme such as the FDIC in the US or the FSCS in the UK. Limits change and apply per bank, so check the current figure and confirm your provider is covered if you hold a large balance."
    },
    {
      "q": "Is CD interest taxable?",
      "a": "In most countries, yes: interest is generally treated as income, though allowances, tax-advantaged accounts and timing rules vary. This calculator shows interest before tax. Check the rules where you live, or ask a tax adviser, for your own situation."
    },
    {
      "q": "What is a CD ladder?",
      "a": "A ladder splits one lump sum across several CDs with different maturity dates, for example one, two and three years. As each one matures you can spend the money or reinvest it, so part of your savings becomes available regularly without paying an early-withdrawal penalty."
    },
    {
      "q": "Does the calculator include tax, fees or inflation?",
      "a": "No. It shows the gross maturity value from the deposit, rate, term and compounding frequency you enter. Tax on interest, any account fees and the effect of inflation on what the money will buy are not included."
    }
  ],
  "related": [
    "financial/savings-calculator",
    "financial/compound-interest-calculator",
    "financial/investment-calculator",
    "financial/mutual-fund-calculator",
    "financial/retirement-calculator",
    "financial/loan-calculator"
  ]
};

export default content;
