// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Percentage Calculator",
  "intro": "Five common percentage calculations in one place.",
  "title": "Percentage Calculator - 5 Calculations in One",
  "ogTitle": "Percentage Calculator - 5 Calculations in One",
  "description": "Free percentage calculator for all five common cases: X% of Y, what percent, percentage change, increase and decrease - all on one page.",
  "keywords": "percentage calculator, percent of a number, percentage change calculator, percentage increase, percentage decrease, discount calculator",
  "features": "Five percentage calculations on one page, instant results, no reload",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Find the right section",
      "text": "Each of the five common percentage questions has its own row on the page."
    },
    {
      "name": "Type your numbers",
      "text": "Enter the two values for that calculation."
    },
    {
      "name": "Read the answer",
      "text": "The result updates instantly as you type, with no button to press."
    }
  ],
  "body": [
    {
      "h2": "Five percentage questions, one page",
      "id": "what"
    },
    {
      "lead": "Almost every percentage problem in daily life is one of five questions. Rather than making you work out which formula applies, this page puts all five side by side so you can go straight to the one you need."
    },
    {
      "ul": [
        "<strong>What is X% of Y?</strong> - discounts, tips, tax, commission",
        "<strong>X is what percent of Y?</strong> - scores, shares, completion rates",
        "<strong>Percentage change from X to Y</strong> - growth, inflation, price moves",
        "<strong>Increase X by Y%</strong> - adding tax or a markup",
        "<strong>Decrease X by Y%</strong> - applying a discount or a cut"
      ]
    },
    {
      "takeaways": [
        "Percent literally means \"per hundred\", so 25% is just the fraction 25/100.",
        "To find a percentage of a number, multiply by the percentage and divide by 100.",
        "Percentage change always uses the ORIGINAL value as the denominator.",
        "A 50% rise followed by a 50% fall does not return you to where you started.",
        "Percentage points and percentages are different things and are widely confused."
      ]
    },
    {
      "h2": "The five formulas",
      "id": "formulas"
    },
    {
      "h3": "1. What is X% of Y?"
    },
    {
      "formula": "Result = (X ÷ 100) × Y",
      "where": [
        "15% of 200 = 0.15 × 200 = 30"
      ]
    },
    {
      "h3": "2. X is what percent of Y?"
    },
    {
      "formula": "Percentage = (X ÷ Y) × 100",
      "where": [
        "50 out of 200 = (50 ÷ 200) × 100 = 25%"
      ]
    },
    {
      "h3": "3. Percentage change from X to Y"
    },
    {
      "formula": "Change = ((Y - X) ÷ X) × 100",
      "where": [
        "100 to 150 = ((150 - 100) ÷ 100) × 100 = +50%"
      ]
    },
    {
      "h3": "4. Increase X by Y%"
    },
    {
      "formula": "Result = X × (1 + Y ÷ 100)",
      "where": [
        "500 increased by 20% = 500 × 1.20 = 600"
      ]
    },
    {
      "h3": "5. Decrease X by Y%"
    },
    {
      "formula": "Result = X × (1 - Y ÷ 100)",
      "where": [
        "500 decreased by 20% = 500 × 0.80 = 400"
      ]
    },
    {
      "h2": "Everyday percentage conversions",
      "id": "conversions"
    },
    {
      "table": {
        "head": [
          "Percentage",
          "Fraction",
          "Decimal",
          "Quick mental method"
        ],
        "rows": [
          [
            "1%",
            "1/100",
            "0.01",
            "Move the decimal point two places left"
          ],
          [
            "5%",
            "1/20",
            "0.05",
            "Take 10% and halve it"
          ],
          [
            "10%",
            "1/10",
            "0.10",
            "Move the decimal point one place left"
          ],
          [
            "12.5%",
            "1/8",
            "0.125",
            "Halve, halve, halve"
          ],
          [
            "20%",
            "1/5",
            "0.20",
            "Take 10% and double it"
          ],
          [
            "25%",
            "1/4",
            "0.25",
            "Divide by 4"
          ],
          [
            "33.3%",
            "1/3",
            "0.333",
            "Divide by 3"
          ],
          [
            "50%",
            "1/2",
            "0.50",
            "Halve it"
          ],
          [
            "75%",
            "3/4",
            "0.75",
            "Halve, then add half of that"
          ]
        ]
      }
    },
    {
      "callout": "<strong>A trick worth knowing: X% of Y equals Y% of X.</strong> That makes some awkward sums trivial. 4% of 75 looks fiddly, but 75% of 4 is obviously 3. Likewise 18% of 50 is the same as 50% of 18, which is 9."
    },
    {
      "h2": "Percentage change: the direction matters",
      "id": "change"
    },
    {
      "p": "The most common percentage error is dividing by the wrong number. Percentage change is always measured against the <em>starting</em> value."
    },
    {
      "table": {
        "head": [
          "From",
          "To",
          "Change",
          "Percentage change"
        ],
        "num": [
          0,
          1,
          2,
          3
        ],
        "rows": [
          [
            "100",
            "150",
            "+50",
            "+50%"
          ],
          [
            "150",
            "100",
            "-50",
            "-33.3%"
          ],
          [
            "80",
            "100",
            "+20",
            "+25%"
          ],
          [
            "100",
            "80",
            "-20",
            "-20%"
          ],
          [
            "200",
            "50",
            "-150",
            "-75%"
          ],
          [
            "50",
            "200",
            "+150",
            "+300%"
          ]
        ],
        "note": "Notice that the same absolute move gives a different percentage depending on which direction you travel - because the denominator changes."
      }
    },
    {
      "callout": "<strong>Why a 50% loss needs a 100% gain to recover.</strong> If 100 falls by 50% you have 50. To get back to 100, that 50 must double - a 100% gain. This asymmetry is why large investment losses are so damaging: a 75% fall needs a 300% gain just to break even."
    },
    {
      "h2": "Percentage points vs percentages",
      "id": "points"
    },
    {
      "p": "These are routinely confused in news reporting, and the difference is large."
    },
    {
      "p": "If an interest rate rises from 4% to 6%, that is:"
    },
    {
      "ul": [
        "An increase of <strong>2 percentage points</strong> (6 - 4)",
        "An increase of <strong>50 percent</strong> ((6 - 4) ÷ 4 × 100)"
      ]
    },
    {
      "p": "Both statements are correct and they describe the same event. When someone says \"rates went up 50%\", check which they mean - the difference matters enormously for a mortgage."
    },
    {
      "h2": "Common real-world uses",
      "id": "uses"
    },
    {
      "table": {
        "head": [
          "Situation",
          "Which calculation",
          "Example"
        ],
        "rows": [
          [
            "A 30% off sale",
            "Decrease X by Y%",
            "2,000 - 30% = 1,400"
          ],
          [
            "Adding 18% tax",
            "Increase X by Y%",
            "1,000 + 18% = 1,180"
          ],
          [
            "Removing tax from a total",
            "Divide, do not subtract",
            "1,180 ÷ 1.18 = 1,000"
          ],
          [
            "A test score",
            "X is what % of Y",
            "38 out of 50 = 76%"
          ],
          [
            "Year-on-year growth",
            "Percentage change",
            "4.2 L to 5.1 L = +21.4%"
          ],
          [
            "A 15% tip",
            "What is X% of Y",
            "15% of 1,240 = 186"
          ]
        ]
      }
    },
    {
      "callout": "<strong>Removing a percentage is not the same as subtracting it.</strong> To take 18% tax out of a 1,180 total, divide by 1.18 to get 1,000. Subtracting 18% from 1,180 gives 967.60, which is wrong - because the 18% was calculated on the smaller base, not the larger total."
    },
    {
      "h2": "Stacked percentages do not add up",
      "id": "stacking"
    },
    {
      "p": "Two successive 10% discounts are not a 20% discount. Applying them to 1,000:"
    },
    {
      "ul": [
        "First discount: 1,000 × 0.90 = 900",
        "Second discount: 900 × 0.90 = <strong>810</strong>",
        "A single 20% discount would give 800 - so the stacked version is 10 more expensive."
      ]
    },
    {
      "p": "The same applies to growth. Two consecutive 10% rises produce 21%, not 20%, because the second rise applies to an already-increased base. This is compounding, and it is the reason percentage effects over multiple periods have to be multiplied rather than added."
    }
  ],
  "faq": [
    {
      "q": "How do I calculate a percentage of a number?",
      "a": "Divide the percentage by 100 and multiply by the number. To find 15 percent of 200: 15 divided by 100 is 0.15, and 0.15 times 200 is 30. The first section of the calculator above does this for you."
    },
    {
      "q": "How do I calculate percentage change?",
      "a": "Subtract the original value from the new value, divide by the original value, then multiply by 100. Going from 100 to 150 is ((150 - 100) ÷ 100) × 100 = +50 percent. Always divide by the starting value, not the ending one."
    },
    {
      "q": "What if the starting value or the total is zero?",
      "a": "Then there is no answer, because it would mean dividing by zero. A change from 0 to anything is not a percentage change, and nothing can be a percentage of 0. The calculator shows \"undefined\" with a note in those cases rather than a misleading 0%."
    },
    {
      "q": "How do I calculate a discount?",
      "a": "Multiply the price by one minus the discount as a decimal. A 30 percent discount on 2,000 is 2,000 × 0.70 = 1,400. The \"decrease X by Y%\" section of the calculator does this directly."
    },
    {
      "q": "What is the difference between percentage and percentage points?",
      "a": "If a rate moves from 4 percent to 6 percent, that is a rise of 2 percentage points but a rise of 50 percent. Percentage points measure the arithmetic gap between two percentages; percentages measure the relative change. News reports frequently mix them up."
    },
    {
      "q": "Why is a 50 percent loss not canceled by a 50 percent gain?",
      "a": "Because each percentage applies to a different base. A 50 percent loss on 100 leaves 50, and a 50 percent gain on 50 only brings you back to 75. To recover from a 50 percent loss you need a 100 percent gain."
    },
    {
      "q": "Are two 10 percent discounts the same as 20 percent off?",
      "a": "No. Applied to 1,000, two successive 10 percent discounts give 810, whereas a single 20 percent discount gives 800. The second discount applies to the already-reduced price, so stacked percentages must be multiplied rather than added."
    },
    {
      "q": "How do I remove a percentage from a total?",
      "a": "Divide rather than subtract. To remove 18 percent tax from a 1,180 total, divide by 1.18 to get 1,000. Subtracting 18 percent of 1,180 gives the wrong answer, because the tax was calculated on the smaller pre-tax figure."
    },
    {
      "q": "How do I convert a percentage to a fraction or decimal?",
      "a": "For a decimal, divide by 100 - so 25 percent becomes 0.25. For a fraction, put the percentage over 100 and simplify - 25/100 reduces to 1/4. The conversion table above lists the most common ones."
    },
    {
      "q": "Is X percent of Y the same as Y percent of X?",
      "a": "Yes, always, because both equal X times Y divided by 100. This makes awkward sums easy: 4 percent of 75 is hard to see, but 75 percent of 4 is obviously 3."
    }
  ],
  "related": [
    "financial/compound-interest-calculator",
    "business/profit-margin",
    "everyday/tip-calculator",
    "math/scientific-calculator",
    "time/age-calculator",
    "time/date-calculator",
    "health/bmi-calculator",
    "everyday/discount-calculator"
  ]
};

export default content;
