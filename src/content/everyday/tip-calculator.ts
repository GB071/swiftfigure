// Converted from the static site on 2026-11-30. This file is now the source.
// Worked examples and tables switched to US/UK-scale dollar figures on
// 2026-11-30; every figure comes from tools/figures/tip-calculator.mts.
import type { ToolContent } from "@/site/types";
import { TIP_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: TIP_SOURCES,
  "h1": "Tip Calculator",
  "intro": "Calculate tip and split the bill between people.",
  "title": "Tip Calculator - Split the Bill &amp; Work Out Gratuity",
  "ogTitle": "Tip Calculator - Split the Bill",
  "description": "Free tip calculator. Work out the gratuity on any bill, see the total and split it evenly between any number of people, instantly.",
  "keywords": "tip calculator, gratuity calculator, split the bill, restaurant tip, how much to tip, bill splitter",
  "features": "Any tip percentage, bill splitting between any number of people, instant totals",
  "appCategory": "FinanceApplication",
  "howto": [
    {
      "name": "Enter the bill amount",
      "text": "Type the total before tip."
    },
    {
      "name": "Choose a tip percentage",
      "text": "Set the gratuity rate you want to leave."
    },
    {
      "name": "Enter the number of people",
      "text": "Set how many ways the bill should be split."
    },
    {
      "name": "Read the result",
      "text": "The calculator shows the tip, the total and the amount per person."
    }
  ],
  "body": [
    {
      "h2": "Working out a tip",
      "id": "what"
    },
    {
      "lead": "Tipping arithmetic is simple in principle and awkward in practice, particularly across a table of people who have all had different things. This calculator handles the percentage and the split at the same time."
    },
    {
      "formula": "Tip = Bill × (Tip % ÷ 100)<br><br>Total = Bill + Tip<br><br>Per person = Total ÷ Number of people"
    },
    {
      "takeaways": [
        "Tip = bill × percentage ÷ 100; the total is bill plus tip.",
        "To find 15% mentally: take 10%, halve it, and add the two together.",
        "Tipping norms vary enormously between countries - 20% in the US, often nothing in Japan.",
        "Check whether service charge is already included before adding a tip.",
        "Tip on the pre-tax amount if you want to be precise; on the total if you want to be generous."
      ]
    },
    {
      "h2": "Worked example",
      "id": "example"
    },
    {
      "p": "A bill of $120 with an 18% tip, split between 4 people:"
    },
    {
      "ul": [
        "Tip = $120 × 0.18 = <strong>$21.60</strong>",
        "Total = $120 + $21.60 = <strong>$141.60</strong>",
        "Per person = $141.60 ÷ 4 = <strong>$35.40</strong>"
      ]
    },
    {
      "h2": "Quick tip reference",
      "id": "reference"
    },
    {
      "table": {
        "head": [
          "Bill",
          "10%",
          "15%",
          "18%",
          "20%"
        ],
        "num": [
          0,
          1,
          2,
          3,
          4
        ],
        "rows": [
          ["$25", "$2.50", "$3.75", "$4.50", "$5.00"],
          ["$50", "$5.00", "$7.50", "$9.00", "$10.00"],
          ["$75", "$7.50", "$11.25", "$13.50", "$15.00"],
          ["$100", "$10.00", "$15.00", "$18.00", "$20.00"],
          ["$150", "$15.00", "$22.50", "$27.00", "$30.00"],
          ["$200", "$20.00", "$30.00", "$36.00", "$40.00"]
        ]
      }
    },
    {
      "callout": "<strong>Mental arithmetic for tips.</strong> Move the decimal one place left to get 10%. Halve that for 5%. Add them for 15%; double the 10% for 20%. On a $120 bill: 10% is $12, 5% is $6, so 15% is $18 and 20% is $24."
    },
    {
      "h2": "Tipping customs around the world",
      "id": "customs"
    },
    {
      "table": {
        "head": [
          "Country / region",
          "Restaurant norm",
          "Notes"
        ],
        "rows": [
          [
            "United States",
            "18-22%",
            "Expected in practice; servers usually rely on tips for much of their income"
          ],
          [
            "Canada",
            "15-20%",
            "Similar to the US"
          ],
          [
            "United Kingdom",
            "10-15%",
            "Often a discretionary service charge on the bill already"
          ],
          [
            "Most of Europe",
            "5-10%",
            "Service usually included; rounding up is common"
          ],
          [
            "Japan",
            "None",
            "Not expected; if you do tip, do it discreetly"
          ],
          [
            "China",
            "None to minimal",
            "Not customary outside international hotels"
          ],
          [
            "Australia / NZ",
            "0-10%",
            "Not expected; staff receive a full wage"
          ],
          [
            "Middle East",
            "10-15%",
            "Service charge is common; check whether it reaches staff"
          ]
        ],
        "note": "Customs change and vary by establishment and city. When traveling, a quick check for current local practice is worthwhile - over-tipping in Japan is as awkward as under-tipping in New York."
      }
    },
    {
      "h2": "Splitting the bill fairly",
      "id": "splitting"
    },
    {
      "ul": [
        "<strong>Even split.</strong> Simplest and works well when everyone ordered similarly. What this calculator does by default.",
        "<strong>Itemized split.</strong> Each person pays for what they ordered, plus a proportional share of tip and tax. Fairer when orders differ a lot.",
        "<strong>Split by pairs or couples,</strong> which is often the practical middle ground.",
        "<strong>Rotating payment,</strong> where one person pays each time in a regular group - it evens out and avoids the arithmetic entirely."
      ]
    },
    {
      "callout": "<strong>The awkward-remainder problem.</strong> When the per-person amount does not divide neatly, round up rather than down. If an $86.50 bill with an 18% tip is split three ways, each share is $34.02; rounding to $34.50 each adds a small amount to the tip and avoids everyone hunting for coins."
    },
    {
      "h2": "Service charge, tax and what you tip on",
      "id": "service-charge"
    },
    {
      "ul": [
        "<strong>Check for an included service charge</strong> before tipping. Many restaurants add 10% automatically, and tipping again on top is optional rather than expected.",
        "<strong>Tipping on the pre-tax amount</strong> is technically correct, since tax is not part of the service.",
        "<strong>Tipping on the total including tax</strong> is simpler and slightly more generous. Either is perfectly acceptable.",
        "<strong>Large groups</strong> frequently have a mandatory gratuity applied - usually stated on the menu.",
        "<strong>Check where a service charge goes.</strong> In the UK, the law has required employers to pass all tips and service charges to workers in full since 1 October 2024. In the US, a compulsory service charge is not a tip, and the employer can keep it. Elsewhere, leave cash if you want to be sure it reaches staff."
      ]
    },
    {
      "h2": "Tipping outside restaurants",
      "id": "other"
    },
    {
      "table": {
        "head": [
          "Service",
          "Common in tipping cultures",
          "Note"
        ],
        "rows": [
          [
            "Taxi or ride-share",
            "10-15%, or round up",
            "Rounding up is widely acceptable"
          ],
          [
            "Food delivery",
            "10-15% or a flat amount",
            "Weather and distance justify more"
          ],
          [
            "Hotel housekeeping",
            "A small amount per night",
            "Leave daily rather than at the end"
          ],
          [
            "Hotel porter",
            "Per bag",
            "A small fixed amount each"
          ],
          [
            "Hairdresser or barber",
            "10-20%",
            "Common where tipping is customary"
          ],
          [
            "Bartender",
            "Per drink or 15-20% of the tab",
            "Per drink is usual for simple orders"
          ],
          [
            "Tour guide",
            "10-20%",
            "Often shared with a driver"
          ]
        ],
        "note": "These conventions apply in tipping cultures such as the US. In Japan, Australia and much of Asia none of them apply."
      }
    }
  ],
  "faq": [
    {
      "q": "How do I calculate a tip?",
      "a": "Multiply the bill by the tip percentage divided by 100. An 18 percent tip on a $120 bill is $120 × 0.18 = $21.60, making the total $141.60."
    },
    {
      "q": "How much should I tip at a restaurant?",
      "a": "It depends entirely on the country. In the United States 18 to 22 percent is standard and effectively expected. In the UK 10 to 15 percent is normal, in most of Europe 5 to 10 percent or simply rounding up, and in Japan tipping is not expected."
    },
    {
      "q": "How do I work out 15 percent in my head?",
      "a": "Move the decimal point one place left to get 10 percent, halve that to get 5 percent, and add them together. On a $120 bill, 10 percent is $12 and 5 percent is $6, so 15 percent is $18."
    },
    {
      "q": "Should I tip on the pre-tax or post-tax amount?",
      "a": "Tipping on the pre-tax amount is technically correct, since tax is not part of the service you received. Tipping on the total is simpler and slightly more generous. Both are perfectly acceptable and the difference is usually small."
    },
    {
      "q": "Do I still tip if a service charge is included?",
      "a": "Usually not, or only a small additional amount for exceptional service. Many restaurants add a service charge automatically, so check the bill before adding more. In the UK, the law requires employers to pass service charges to staff in full. In the US, a compulsory service charge is not legally a tip and may not reach the server, so a separate tip is more reliable if that matters to you."
    },
    {
      "q": "How do I split a bill when people ordered different amounts?",
      "a": "Either split evenly for simplicity, which works when orders were broadly similar, or itemize so each person pays for what they ordered plus a proportional share of tip and tax. Splitting by couples is often the practical compromise."
    },
    {
      "q": "Is it rude not to tip?",
      "a": "In the United States, yes - servers are frequently paid a reduced base wage on the assumption that tips make up the difference. In Japan, tips are not expected; if you do tip, do it discreetly. In most of Europe and Australia it is appreciated but entirely optional."
    },
    {
      "q": "What should I do about an awkward remainder when splitting?",
      "a": "Round up rather than down. If the split comes to $34.02 each, having everyone pay $34.50 adds a little to the tip and avoids the group hunting for small change."
    }
  ],
  "related": [
    "math/percentage-calculator",
    "financial/salary-calculator",
    "business/profit-margin",
    "business/roi-calculator",
    "business/freelance-rate",
    "financial/compound-interest-calculator",
    "financial/loan-calculator",
    "everyday/discount-calculator"
  ]
};

export default content;
