// Converted from the static site on 2026-11-30. This file is now the source.
// Worked examples and tables switched to US/UK-scale dollar figures on
// 2026-11-30; every figure comes from tools/figures/roi-calculator.mts.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "ROI Calculator",
  "intro": "Calculate Return on Investment (ROI) and annualized return (CAGR).",
  "title": "ROI Calculator - Return on Investment &amp; CAGR",
  "ogTitle": "ROI Calculator - Return on Investment &amp; CAGR",
  "description": "Free ROI calculator. Work out total return on investment, net gain, the multiplier and the annualized CAGR for any holding period.",
  "keywords": "ROI calculator, return on investment, CAGR calculator, annualized return, annualised return, investment return calculator, profit percentage",
  "features": "Total ROI, net gain, multiplier and annualized CAGR",
  "appCategory": "BusinessApplication",
  "howto": [
    {
      "name": "Enter the initial investment",
      "text": "Type the total amount you put in."
    },
    {
      "name": "Enter the final value",
      "text": "Type what the investment is now worth, or what you sold it for."
    },
    {
      "name": "Enter the holding period",
      "text": "Give the number of years, which enables the annualized figure."
    },
    {
      "name": "Read the results",
      "text": "The calculator shows total ROI, net gain, the multiplier and the annualized CAGR."
    }
  ],
  "body": [
    {
      "h2": "What is ROI?",
      "id": "what"
    },
    {
      "lead": "Return on Investment measures how much you gained relative to what you put in, expressed as a percentage. It is the most widely used measure of investment performance precisely because it is simple: one number, comparable across very different things."
    },
    {
      "p": "Its simplicity is also its weakness. Plain ROI ignores time entirely, which means a 100% return earned over one year and a 100% return earned over twenty look identical. That is why this calculator also gives you CAGR - the annualized rate - which is the number you should actually use when comparing investments."
    },
    {
      "takeaways": [
        "ROI = (Final value - Initial investment) ÷ Initial investment × 100.",
        "Plain ROI ignores how long the money was invested.",
        "CAGR annualizes the return and is the fair basis for comparison.",
        "A 100% ROI over 10 years is only 7.2% a year.",
        "ROI ignores risk, and higher returns almost always mean higher risk."
      ]
    },
    {
      "h2": "The formulas",
      "id": "formulas"
    },
    {
      "h3": "Total ROI"
    },
    {
      "formula": "ROI % = ((Final value - Initial investment) ÷ Initial investment) × 100"
    },
    {
      "h3": "Annualized return (CAGR)"
    },
    {
      "formula": "CAGR % = [(Final value ÷ Initial investment)<sup>1/n</sup> - 1] × 100",
      "where": [
        "n = number of years held"
      ]
    },
    {
      "p": "CAGR describes the constant annual rate that would take you from the starting value to the ending value over that period. Real returns never arrive that smoothly, but CAGR is the right basis for comparing investments of different durations."
    },
    {
      "h2": "Worked example",
      "id": "example"
    },
    {
      "p": "You invest $10,000 and it grows to $18,000 over 5 years:"
    },
    {
      "ul": [
        "Net gain = $18,000 - $10,000 = <strong>$8,000</strong>",
        "ROI = ($8,000 ÷ $10,000) × 100 = <strong>80%</strong>",
        "Multiplier = 1.8×",
        "CAGR = [(1.8)<sup>1/5</sup> - 1] × 100 ≈ <strong>12.47% a year</strong>"
      ]
    },
    {
      "p": "The 80% figure sounds far more impressive than 12.47%, but the second number is the honest one for comparison - and it is the one you would compare against a savings account, a CD or an index fund."
    },
    {
      "h2": "Why time changes everything",
      "id": "time"
    },
    {
      "p": "The same 100% total return, over different holding periods:"
    },
    {
      "table": {
        "head": [
          "Holding period",
          "Total ROI",
          "Annualized CAGR",
          "Verdict"
        ],
        "num": [
          1,
          2
        ],
        "rows": [
          [
            "1 year",
            "100%",
            "100.00%",
            "Exceptional"
          ],
          [
            "3 years",
            "100%",
            "25.99%",
            "Excellent"
          ],
          [
            "5 years",
            "100%",
            "14.87%",
            "Very good"
          ],
          [
            "10 years",
            "100%",
            "7.18%",
            "Modest"
          ],
          [
            "20 years",
            "100%",
            "3.53%",
            "Poor - likely below inflation"
          ]
        ],
        "note": "Any advertised return quoted without a time period should be treated with suspicion. It is the single easiest way to make an ordinary result look remarkable."
      }
    },
    {
      "callout": "<strong>Always ask \"over what period?\"</strong> A brochure claiming \"our clients have seen 150% returns\" is meaningless without a timeframe. Over three years that is outstanding; over twenty-five it is worse than a savings account."
    },
    {
      "h2": "What ROI leaves out",
      "id": "limitations"
    },
    {
      "ul": [
        "<strong>Risk.</strong> A 20% return from government bonds and a 20% return from a speculative startup are not comparable achievements.",
        "<strong>Time,</strong> unless you use CAGR.",
        "<strong>Additional contributions.</strong> If you added money along the way, simple ROI overstates performance. XIRR is the correct measure for irregular cash flows.",
        "<strong>Costs.</strong> Brokerage, management fees, stamp duty and transaction charges all reduce real returns.",
        "<strong>Tax.</strong> Capital gains tax applies on realization and can substantially reduce net return.",
        "<strong>Inflation.</strong> A 6% nominal return with 6% inflation is a zero real return.",
        "<strong>Opportunity cost.</strong> Beating zero is not the benchmark; beating the alternative you passed up is."
      ]
    },
    {
      "h2": "Nominal versus real return",
      "id": "real"
    },
    {
      "p": "Inflation quietly erodes returns, and the effect over long periods is large."
    },
    {
      "formula": "Real return ≈ [(1 + nominal) ÷ (1 + inflation)] - 1"
    },
    {
      "table": {
        "head": [
          "Nominal CAGR",
          "Inflation",
          "Real return",
          "What it means"
        ],
        "rows": [
          [
            "12%",
            "6%",
            "5.66%",
            "Genuine wealth creation"
          ],
          [
            "8%",
            "6%",
            "1.89%",
            "Barely ahead"
          ],
          [
            "6%",
            "6%",
            "0.00%",
            "Standing still"
          ],
          [
            "4%",
            "6%",
            "-1.89%",
            "Losing purchasing power"
          ]
        ],
        "note": "The common shortcut of simply subtracting inflation from the nominal rate is close enough at low rates but drifts as rates rise."
      }
    },
    {
      "h2": "How ROI is used in business",
      "id": "business"
    },
    {
      "ul": [
        "<strong>Marketing ROI</strong> - revenue generated by a campaign relative to its cost.",
        "<strong>Capital expenditure</strong> - whether new equipment pays for itself, and how quickly.",
        "<strong>Training and hiring</strong> - harder to quantify but frequently modeled the same way.",
        "<strong>Property investment,</strong> where rental yield and capital appreciation combine.",
        "<strong>Project selection,</strong> ranking competing uses of a limited budget."
      ]
    },
    {
      "callout": "<strong>For business projects, ROI is a starting point rather than a decision rule.</strong> Net present value and internal rate of return handle the timing of cash flows properly, which matters a great deal when money goes out over several years before any comes back."
    }
  ],
  "faq": [
    {
      "q": "How is ROI calculated?",
      "a": "Subtract the initial investment from the final value, divide by the initial investment, then multiply by 100. Turning $10,000 into $18,000 is a net gain of $8,000, which is an 80 percent ROI."
    },
    {
      "q": "What is CAGR and why does it matter?",
      "a": "CAGR is the Compound Annual Growth Rate - the constant yearly rate that would take you from your starting value to your ending value. It matters because plain ROI ignores time, so a 100 percent return over one year and over twenty look identical until you annualize them."
    },
    {
      "q": "What is a good ROI?",
      "a": "It depends entirely on the timeframe and the risk taken. As a rough benchmark, long-run equity market returns have averaged around 10 to 12 percent a year, so a CAGR meaningfully above that involved either significant risk or considerable luck. Always compare annualized figures, not total returns."
    },
    {
      "q": "Can ROI be negative?",
      "a": "Yes. If the final value is less than the initial investment, ROI is negative and represents a loss. An investment of $10,000 now worth $7,000 has an ROI of -30 percent."
    },
    {
      "q": "How do I calculate ROI when I added money over time?",
      "a": "Simple ROI does not handle this correctly and will overstate your performance. Use XIRR instead, which accounts for the amount and timing of each cash flow. Most spreadsheet software has an XIRR function built in."
    },
    {
      "q": "Does ROI account for inflation?",
      "a": "No, it gives the nominal return. To find the real return, divide one plus the nominal rate by one plus the inflation rate and subtract one. A 12 percent return with 6 percent inflation is a real return of about 5.66 percent."
    },
    {
      "q": "Should I use ROI or CAGR to compare investments?",
      "a": "CAGR, almost always. It puts investments of different durations on the same footing. Total ROI is only meaningful when comparing two investments held for exactly the same period."
    },
    {
      "q": "Does ROI include fees and taxes?",
      "a": "Not unless you build them in. Brokerage, management fees and transaction costs should be deducted from the final value or added to the initial investment, and capital gains tax applies when you sell. Gross ROI can look considerably better than what you actually keep."
    }
  ],
  "related": [
    "business/profit-margin",
    "financial/compound-interest-calculator",
    "financial/investment-calculator",
    "math/percentage-calculator",
    "financial/salary-calculator",
    "business/freelance-rate",
    "financial/loan-calculator"
  ]
};

export default content;
