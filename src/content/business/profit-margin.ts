// Converted from the static site on 2026-11-30. This file is now the source.
// Worked examples and tables switched to US/UK-scale dollar figures on
// 2026-11-30; every figure comes from tools/figures/profit-margin.mts.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Profit Margin Calculator",
  "intro": "Calculate profit margin and markup from cost and selling price.",
  "title": "Profit Margin Calculator - Margin vs Markup",
  "ogTitle": "Profit Margin Calculator - Margin vs Markup",
  "description": "Free profit margin calculator. Enter cost and selling price to get gross profit, margin percentage and markup, with the difference clearly explained.",
  "keywords": "profit margin calculator, margin vs markup, gross margin calculator, markup calculator, selling price calculator, profit percentage",
  "features": "Gross profit, margin percentage, markup percentage, cost breakdown",
  "appCategory": "BusinessApplication",
  "howto": [
    {
      "name": "Enter your cost",
      "text": "Type what the item costs you to buy or produce."
    },
    {
      "name": "Enter the selling price",
      "text": "Type the price you charge the customer."
    },
    {
      "name": "Read margin and markup",
      "text": "The calculator shows gross profit, margin percentage and markup percentage side by side."
    }
  ],
  "body": [
    {
      "h2": "Margin and markup are not the same thing",
      "id": "what"
    },
    {
      "lead": "Both describe the gap between what something costs you and what you sell it for, but they divide that gap by different numbers. Margin is profit as a share of the <em>selling price</em>. Markup is profit as a share of the <em>cost</em>. Confusing the two is one of the most expensive mistakes in small business pricing."
    },
    {
      "p": "Buy at $100 and sell at $150 and you have made $50. That is a 50% markup - because $50 is half of the cost. It is also a 33.3% margin - because $50 is a third of the selling price. Same transaction, same profit, two very different-looking percentages."
    },
    {
      "takeaways": [
        "Margin = profit ÷ selling price. Markup = profit ÷ cost.",
        "When there is a profit, markup is always the larger number for the same transaction.",
        "A 50% markup is a 33.3% margin; a 50% margin needs a 100% markup.",
        "Accountants and investors talk in margin; suppliers and buyers often talk in markup.",
        "Discounting eats margin far faster than most people expect."
      ]
    },
    {
      "h2": "The formulas",
      "id": "formulas"
    },
    {
      "formula": "Gross profit = Selling price - Cost<br><br>Margin % = (Gross profit ÷ Selling price) × 100<br><br>Markup % = (Gross profit ÷ Cost) × 100"
    },
    {
      "h3": "Working backwards to a price"
    },
    {
      "formula": "Price from margin: Price = Cost ÷ (1 - Margin%/100)<br><br>Price from markup: Price = Cost × (1 + Markup%/100)"
    },
    {
      "callout": "<strong>The classic pricing error.</strong> Wanting a 40% margin and adding 40% to cost gives you a 28.6% margin, not 40%. To get a 40% margin on a cost of $100 you must divide by 0.60, giving a price of $166.67 - not multiply by 1.40 to get $140.",
      "warn": true
    },
    {
      "h2": "Worked example",
      "id": "example"
    },
    {
      "p": "Cost $100, selling price $150:"
    },
    {
      "ul": [
        "Gross profit = $150 - $100 = <strong>$50</strong>",
        "Margin = ($50 ÷ $150) × 100 = <strong>33.33%</strong>",
        "Markup = ($50 ÷ $100) × 100 = <strong>50%</strong>"
      ]
    },
    {
      "h2": "Margin and markup conversion table",
      "id": "conversion"
    },
    {
      "table": {
        "head": [
          "Markup",
          "Equivalent margin",
          "Price if cost is $100"
        ],
        "num": [
          2
        ],
        "rows": [
          [
            "10%",
            "9.1%",
            "$110.00"
          ],
          [
            "20%",
            "16.7%",
            "$120.00"
          ],
          [
            "25%",
            "20.0%",
            "$125.00"
          ],
          [
            "33.3%",
            "25.0%",
            "$133.33"
          ],
          [
            "50%",
            "33.3%",
            "$150.00"
          ],
          [
            "66.7%",
            "40.0%",
            "$166.67"
          ],
          [
            "100%",
            "50.0%",
            "$200.00"
          ],
          [
            "150%",
            "60.0%",
            "$250.00"
          ],
          [
            "300%",
            "75.0%",
            "$400.00"
          ]
        ],
        "note": "To convert markup to margin: margin = markup ÷ (1 + markup). To go the other way: markup = margin ÷ (1 - margin)."
      }
    },
    {
      "h2": "The three margins in a set of accounts",
      "id": "types"
    },
    {
      "table": {
        "head": [
          "Margin",
          "Formula",
          "What it tells you"
        ],
        "rows": [
          [
            "Gross margin",
            "(Revenue - COGS) ÷ Revenue",
            "Whether the product itself is profitable"
          ],
          [
            "Operating margin",
            "Operating profit ÷ Revenue",
            "Whether the business is profitable after running costs"
          ],
          [
            "Net margin",
            "Net profit ÷ Revenue",
            "What is left after everything, including tax and interest"
          ]
        ],
        "note": "This calculator computes gross margin. Operating and net margins subtract progressively more cost from the same revenue figure, so they are usually lower (net margin can be higher than operating margin when there is non-operating income or a tax credit)."
      }
    },
    {
      "h2": "What counts as a good margin?",
      "id": "benchmarks"
    },
    {
      "table": {
        "head": [
          "Sector",
          "Typical gross margin",
          "Why"
        ],
        "rows": [
          [
            "Grocery retail",
            "20-30%",
            "High volume, low margin, thin net profit"
          ],
          [
            "General retail",
            "35-50%",
            "Must cover rent, staff and shrinkage"
          ],
          [
            "Restaurants (food)",
            "60-70%",
            "But labor and rent consume most of it"
          ],
          [
            "Manufacturing",
            "25-40%",
            "Depends heavily on scale and automation"
          ],
          [
            "Professional services",
            "50-70%",
            "Cost is mostly people"
          ],
          [
            "Software (SaaS)",
            "75-90%",
            "Marginal cost of another customer is near zero"
          ]
        ],
        "note": "Rough industry ranges for orientation only, not official statistics. Gross margin says nothing about whether a business is profitable overall - a 70% gross margin can still lose money."
      }
    },
    {
      "h2": "Why discounting is more dangerous than it looks",
      "id": "discounting"
    },
    {
      "p": "A discount comes entirely out of profit, so its effect on margin is disproportionate. On an item costing $100 and selling at $150 - a 33.3% margin:"
    },
    {
      "table": {
        "head": [
          "Discount",
          "New price",
          "Gross profit",
          "New margin",
          "Profit lost"
        ],
        "num": [
          1,
          2,
          3,
          4
        ],
        "rows": [
          [
            "0%",
            "$150.00",
            "$50.00",
            "33.3%",
            "-"
          ],
          [
            "5%",
            "$142.50",
            "$42.50",
            "29.8%",
            "15%"
          ],
          [
            "10%",
            "$135.00",
            "$35.00",
            "25.9%",
            "30%"
          ],
          [
            "20%",
            "$120.00",
            "$20.00",
            "16.7%",
            "60%"
          ],
          [
            "30%",
            "$105.00",
            "$5.00",
            "4.8%",
            "90%"
          ],
          [
            "33.3%",
            "$100.00",
            "$0.00",
            "0.0%",
            "100%"
          ]
        ],
        "note": "A 10% discount does not cost you 10% - it costs 30% of your profit. At a 33.3% margin, a one-third discount wipes out profit entirely."
      }
    },
    {
      "callout": "<strong>How much extra volume does a discount need?</strong> To keep the same total profit after a 10% discount on a 33.3% margin, you need to sell about 43% more units. Discounts are usually a worse deal than they appear at the point of decision."
    },
    {
      "h2": "Ways to improve margin",
      "id": "improving"
    },
    {
      "ul": [
        "<strong>Raise prices.</strong> The most direct lever and usually the most under-used. A 5% price rise on a 33% margin lifts profit by 15%.",
        "<strong>Reduce cost of goods.</strong> Negotiate with suppliers, buy in larger quantities, or reduce waste.",
        "<strong>Change the mix.</strong> Sell more of what carries a high margin and less of what does not.",
        "<strong>Bundle rather than discount.</strong> Adding value protects the headline price in a way that cutting it does not.",
        "<strong>Cut discounting discipline problems.</strong> Unofficial discounts given by sales staff are a common silent drain.",
        "<strong>Review pricing regularly.</strong> Costs drift upward continuously; prices usually do not unless someone acts."
      ]
    }
  ],
  "faq": [
    {
      "q": "What is the difference between margin and markup?",
      "a": "Margin is profit as a percentage of the selling price; markup is profit as a percentage of the cost. Buying at $100 and selling at $150 is a 50 percent markup but a 33.3 percent margin. When there is a profit, markup is always the larger figure for the same transaction."
    },
    {
      "q": "How do I calculate profit margin?",
      "a": "Subtract the cost from the selling price to get gross profit, divide that by the selling price, then multiply by 100. A $50 profit on a $150 sale is a 33.3 percent margin."
    },
    {
      "q": "How do I price for a specific margin?",
      "a": "Divide the cost by one minus the margin as a decimal. For a 40 percent margin on a cost of $100, divide by 0.60 to get $166.67. Adding 40 percent to the cost gives $140, which is only a 28.6 percent margin - a very common and costly mistake."
    },
    {
      "q": "How do I convert markup to margin?",
      "a": "Divide the markup by one plus the markup. A 50 percent markup becomes 0.5 ÷ 1.5 = 33.3 percent margin. To go the other way, divide the margin by one minus the margin: a 40 percent margin needs a 66.7 percent markup."
    },
    {
      "q": "What is a good profit margin?",
      "a": "It varies enormously by sector. Grocery retail runs 20 to 30 percent gross margin, general retail 35 to 50 percent, professional services 50 to 70 percent and software often above 75 percent. Compare against your own industry rather than against a universal figure."
    },
    {
      "q": "What is the difference between gross, operating and net margin?",
      "a": "Gross margin subtracts only the direct cost of goods. Operating margin also subtracts running costs such as rent and salaries. Net margin subtracts everything, including interest and tax. Each one is usually lower than the last, and net margin is what actually reaches the owner."
    },
    {
      "q": "Why does a small discount hurt profit so much?",
      "a": "Because the discount comes entirely out of profit rather than out of cost. On a 33.3 percent margin, a 10 percent discount removes 30 percent of your profit, and a 33.3 percent discount removes all of it. You would need roughly 43 percent more sales to break even on a 10 percent discount."
    },
    {
      "q": "Can margin be more than 100 percent?",
      "a": "No. Margin is profit divided by selling price, and profit can never exceed the selling price, so margin can reach 100 percent only when the cost is zero. Markup, however, has no upper limit - an item costing $10 and selling for $100 has a 900 percent markup."
    }
  ],
  "related": [
    "business/vat-calculator",
    "business/roi-calculator",
    "math/percentage-calculator",
    "business/freelance-rate",
    "financial/salary-calculator",
    "financial/compound-interest-calculator",
    "everyday/tip-calculator",
    "financial/loan-calculator",
    "everyday/discount-calculator"
  ]
};

export default content;
