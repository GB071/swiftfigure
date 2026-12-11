// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { BMR_SOURCES } from "@/formulas/health";

const content: ToolContent = {
  sources: BMR_SOURCES,
  "h1": "BMR Calculator",
  "intro": "Calculate your Basal Metabolic Rate - the calories your body burns at complete rest.",
  "title": "BMR Calculator - Basal Metabolic Rate &amp; TDEE",
  "ogTitle": "BMR Calculator - Basal Metabolic Rate &amp; TDEE",
  "description": "Free BMR and TDEE calculator using the Mifflin-St Jeor equation. Find the calories you burn at rest and the daily total for your activity level.",
  "keywords": "BMR calculator, basal metabolic rate, TDEE calculator, Mifflin St Jeor, daily calorie needs, maintenance calories, metabolism calculator",
  "features": "Mifflin-St Jeor BMR, five activity multipliers, maintenance and weight-change targets",
  "appCategory": "HealthApplication",
  "howto": [
    {
      "name": "Enter your details",
      "text": "Select gender and enter your age, height in centimeters and weight in kilograms."
    },
    {
      "name": "Choose your activity level",
      "text": "Pick the option that honestly reflects a typical week, not your best week."
    },
    {
      "name": "Read your BMR and TDEE",
      "text": "BMR is what you burn at complete rest; TDEE is your total daily energy expenditure."
    },
    {
      "name": "Use the targets",
      "text": "The panel also shows calorie targets for maintaining, losing or gaining weight."
    }
  ],
  "body": [
    {
      "h2": "What are BMR and TDEE?",
      "id": "what"
    },
    {
      "lead": "Basal Metabolic Rate (BMR) is the energy your body uses simply to stay alive - breathing, circulating blood, maintaining temperature, repairing tissue - measured at complete rest. Total Daily Energy Expenditure (TDEE) is BMR plus everything else you do: moving, working, exercising and digesting food."
    },
    {
      "p": "BMR is the larger of the two by far. In adults it accounts for about 45-70% of the calories burned in a day, depending mostly on how active they are, which is why \"eating less than you burn\" is mostly a question of what your body does while you are sitting still."
    },
    {
      "p": "TDEE is the number that actually matters for diet planning. Eat at your TDEE and your weight stays roughly stable; eat consistently below it and you lose; above it and you gain."
    },
    {
      "takeaways": [
        "BMR is energy burned at complete rest; TDEE is BMR multiplied by an activity factor.",
        "This calculator uses the Mifflin-St Jeor equation, currently the most accurate general-purpose formula.",
        "A deficit of about 500 calories a day corresponds to roughly 0.5 kg of weight loss a week.",
        "Most people overestimate their activity level - choosing one step lower is usually more accurate.",
        "Even the best equation can be more than 10% out for an individual."
      ]
    },
    {
      "h2": "How to use this BMR calculator",
      "id": "how-to-use"
    },
    {
      "steps": [
        "<strong>Enter gender, age, height and weight.</strong> All four change the result, and age matters more than people expect.",
        "<strong>Choose an activity level honestly.</strong> Deskbound with three gym sessions a week is \"lightly active\", not \"very active\".",
        "<strong>Read BMR and TDEE.</strong> BMR is your floor; TDEE is your maintenance level.",
        "<strong>Pick a target.</strong> The panel shows maintenance plus deficits and a surplus.",
        "<strong>Re-run it as your weight changes.</strong> A lighter body burns fewer calories, so a target set three months ago will already be wrong."
      ]
    },
    {
      "h2": "The Mifflin-St Jeor equation",
      "id": "formula"
    },
    {
      "h3": "For men"
    },
    {
      "formula": "BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age) + 5"
    },
    {
      "h3": "For women"
    },
    {
      "formula": "BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age) - 161"
    },
    {
      "p": "Mifflin-St Jeor was published in 1990 and has since been found more accurate for the general population than the older Harris-Benedict equation, which tends to overestimate. Neither accounts for body composition, which is why a very muscular person will burn more than either formula predicts."
    },
    {
      "h2": "Worked example",
      "id": "example"
    },
    {
      "p": "A 30-year-old man, 175 cm tall, weighing 70 kg:"
    },
    {
      "ul": [
        "BMR = (10 × 70) + (6.25 × 175) - (5 × 30) + 5",
        "BMR = 700 + 1,093.75 - 150 + 5",
        "BMR ≈ <strong>1,649 calories a day</strong>",
        "At \"lightly active\" (× 1.375), TDEE ≈ <strong>2,267 calories a day</strong>"
      ]
    },
    {
      "h2": "Activity multipliers explained",
      "id": "activity"
    },
    {
      "table": {
        "head": [
          "Activity level",
          "Multiplier",
          "What it actually means",
          "TDEE for the example above"
        ],
        "num": [
          1,
          3
        ],
        "rows": [
          [
            "Sedentary",
            "1.200",
            "Desk job, little or no deliberate exercise",
            "1,979"
          ],
          [
            "Lightly active",
            "1.375",
            "Light exercise or sport 1-3 days a week",
            "2,267"
          ],
          [
            "Moderately active",
            "1.550",
            "Moderate exercise 3-5 days a week",
            "2,556"
          ],
          [
            "Very active",
            "1.725",
            "Hard exercise 6-7 days a week",
            "2,844"
          ],
          [
            "Extra active",
            "1.900",
            "Physical job plus daily training",
            "3,133"
          ]
        ],
        "note": "These multipliers are a widely used convention, not an official standard. The gap between sedentary and extra active is over 1,150 calories a day for the same body - which is why choosing this honestly matters more than any other input."
      }
    },
    {
      "callout": "<strong>Most people pick one level too high.</strong> Activity multipliers are meant to describe your average week including rest days, commuting and everything else. If you have a desk job and train four times a week, \"moderately active\" is usually generous. When in doubt, choose the lower option and adjust after two or three weeks of real-world results."
    },
    {
      "h2": "Turning TDEE into a plan",
      "id": "targets"
    },
    {
      "p": "Roughly 7,700 calories correspond to a kilogram of body fat, which gives the familiar rules of thumb:"
    },
    {
      "table": {
        "head": [
          "Goal",
          "Daily calories vs TDEE",
          "Expected rate of change"
        ],
        "rows": [
          [
            "Maintain weight",
            "TDEE",
            "Stable"
          ],
          [
            "Gentle fat loss",
            "TDEE - 300 to 500",
            "About 0.25-0.5 kg per week"
          ],
          [
            "Faster fat loss",
            "TDEE - 500 to 1,000",
            "About 0.5-1 kg per week"
          ],
          [
            "Lean gain",
            "TDEE + 250 to 500",
            "About 0.25-0.5 kg per week"
          ]
        ],
        "note": "Very aggressive deficits tend to cost muscle as well as fat and are harder to sustain. A slower rate that you can actually maintain beats a fast one you abandon."
      }
    },
    {
      "callout": "<strong>Do not eat below your BMR for long.</strong> Sustained very low intake risks nutrient deficiency and muscle loss, and it tends to reduce spontaneous movement, which quietly lowers TDEE and stalls progress. Any aggressive deficit should be medically supervised.",
      "warn": true
    },
    {
      "h2": "What changes your metabolic rate",
      "id": "factors"
    },
    {
      "ul": [
        "<strong>Lean body mass.</strong> The single biggest driver. Muscle is metabolically active tissue; more of it raises BMR.",
        "<strong>Body size.</strong> A larger body costs more to maintain, which is why weight appears directly in the formula.",
        "<strong>Age.</strong> BMR declines gradually with age, largely through loss of muscle mass rather than age itself.",
        "<strong>Sex.</strong> Men average more lean mass at the same height and weight, hence the different constants.",
        "<strong>Genetics.</strong> Two people with identical measurements can differ by several hundred calories a day.",
        "<strong>Thyroid function and some medications,</strong> which can move BMR substantially in either direction.",
        "<strong>Large weight loss,</strong> after which BMR often sits somewhat below what the equation predicts."
      ]
    },
    {
      "callout": "<strong>This is general information, not medical advice.</strong> Every formula here is a population-level estimate built from averages, and no calculator can account for your medical history, medication, body composition or individual circumstances. Talk to a doctor or a registered dietitian before making significant changes to your diet, exercise or weight."
    }
  ],
  "faq": [
    {
      "q": "What is BMR?",
      "a": "Basal Metabolic Rate is the number of calories your body burns at complete rest just to keep functioning - breathing, circulation, temperature regulation and tissue repair. It typically accounts for 45 to 70 percent of the calories adults burn in a day."
    },
    {
      "q": "What is the difference between BMR and TDEE?",
      "a": "BMR is what you burn at rest. TDEE, or Total Daily Energy Expenditure, is BMR multiplied by an activity factor to include movement, exercise and digestion. TDEE is the number to use for diet planning, because it reflects what you actually burn in a normal day."
    },
    {
      "q": "Which BMR formula is most accurate?",
      "a": "The Mifflin-St Jeor equation, used here, is generally considered the most accurate for the general population. The older Harris-Benedict equation tends to overestimate. The Katch-McArdle formula can be more accurate still, but it requires a known body fat percentage."
    },
    {
      "q": "How accurate is a BMR calculator?",
      "a": "A 2005 review found it predicted resting energy use within 10 percent of measured values for more people than any other common equation, which is close enough to plan from. It cannot account for body composition, thyroid function, medication or genetics, so treat the number as a starting estimate and adjust based on two or three weeks of real results."
    },
    {
      "q": "How many calories should I eat to lose weight?",
      "a": "A deficit of 300 to 500 calories below your TDEE gives roughly 0.25 to 0.5 kg of loss a week, which is sustainable for most people. Larger deficits lose weight faster but tend to cost muscle and are harder to maintain. Avoid eating below your BMR for extended periods without medical supervision."
    },
    {
      "q": "Should I eat below my BMR?",
      "a": "Generally no. Sustained intake below BMR risks nutrient deficiencies and muscle loss, and it usually reduces spontaneous daily movement, which lowers your total expenditure and stalls progress. Very low calorie approaches should only be done under medical supervision."
    },
    {
      "q": "Which activity level should I choose?",
      "a": "Choose the one that describes your average week including rest days. A desk job with three or four training sessions is usually lightly to moderately active, not very active. Most people overestimate, so if you are between two options, take the lower one."
    },
    {
      "q": "Does BMR decrease with age?",
      "a": "Yes, gradually - the equation subtracts five calories per year of age. Much of that decline is driven by loss of muscle mass rather than age directly, which is why resistance training is one of the more effective ways to slow it."
    },
    {
      "q": "Can I increase my BMR?",
      "a": "To a degree. Building and keeping muscle through resistance training raises it, since lean tissue is metabolically active. Eating adequate protein and avoiding prolonged severe restriction also help. Claims about foods or supplements meaningfully boosting metabolism are largely overstated."
    }
  ],
  "related": [
    "health/calorie-calculator",
    "health/bmi-calculator",
    "health/body-fat-calculator",
    "health/ideal-weight-calculator",
    "health/water-intake",
    "conversion/weight-converter",
    "time/age-calculator",
    "health/pregnancy-due-date-calculator"
  ]
};

export default content;
