// Converted from the static site on 2026-11-30. This file is now the source.
// Figures: node tools/figures/calorie-calculator.mts (same formulas as the tool).
import type { ToolContent } from "@/site/types";
import { CALORIE_SOURCES } from "@/formulas/health";

const content: ToolContent = {
  sources: CALORIE_SOURCES,
  "h1": "Calorie Calculator",
  "intro": "Find out how many calories you need each day to maintain, lose or gain weight.",
  "title": "Calorie Calculator - Daily Calorie Needs &amp; Macros",
  "ogTitle": "Calorie Calculator - Daily Calorie Needs",
  "description": "Free daily calorie calculator. Find how many calories you need to maintain, lose or gain weight, based on your age, size and activity level.",
  "keywords": "calorie calculator, daily calorie needs, calorie deficit calculator, weight loss calories, maintenance calories, how many calories",
  "features": "Maintenance, deficit and surplus targets, five activity levels, Mifflin-St Jeor basis",
  "appCategory": "HealthApplication",
  "howto": [
    {
      "name": "Enter your details",
      "text": "Select gender and enter age, height in centimeters and weight in kilograms."
    },
    {
      "name": "Choose your activity level",
      "text": "Select the option that reflects a typical week including rest days."
    },
    {
      "name": "Choose your goal",
      "text": "Pick maintenance, gentle loss, faster loss or weight gain."
    },
    {
      "name": "Read your target",
      "text": "The calculator shows the daily calorie target for the goal you selected."
    }
  ],
  "body": [
    {
      "h2": "How many calories do you need a day?",
      "id": "what"
    },
    {
      "lead": "Your daily calorie requirement is your Total Daily Energy Expenditure - the energy your body uses at rest plus everything you do on top of that. Eat around that number and your weight holds steady; eat consistently under it and you lose weight; over it and you gain."
    },
    {
      "p": "This calculator estimates your requirement from the Mifflin-St Jeor equation, applies an activity multiplier, and then adjusts for the goal you choose. It gives you a concrete starting number instead of a guess."
    },
    {
      "p": "A word of realism before you use it: no equation can know your exact metabolism. The output is a well-founded estimate, and the way to turn it into your true number is to eat at it consistently for two to three weeks and see what the scale does."
    },
    {
      "takeaways": [
        "Your maintenance level is BMR × an activity multiplier.",
        "About 7,700 calories correspond to roughly 1 kg of body fat.",
        "A 500-calorie daily deficit gives roughly 0.5 kg of loss per week.",
        "Recalculate every few kilograms - a lighter body needs fewer calories.",
        "Protein intake and resistance training determine how much of the loss is fat rather than muscle."
      ]
    },
    {
      "h2": "How to use this calorie calculator",
      "id": "how-to-use"
    },
    {
      "steps": [
        "<strong>Enter your details</strong> - gender, age, height and current weight.",
        "<strong>Choose an activity level</strong> that describes an average week, rest days included.",
        "<strong>Choose your goal.</strong> Gentle loss is more sustainable than aggressive loss for almost everyone.",
        "<strong>Use the target for two to three weeks,</strong> tracking honestly.",
        "<strong>Adjust from real results.</strong> If your weight has not moved, lower the target by around 100-200 calories rather than assuming the calculator is broken."
      ]
    },
    {
      "h2": "How the target is calculated",
      "id": "formula"
    },
    {
      "formula": "Target = BMR × activity multiplier + goal adjustment",
      "where": [
        "BMR from the Mifflin-St Jeor equation",
        "Activity multiplier from 1.2 (sedentary) to 1.9 (extra active)",
        "Goal adjustment: 0 to maintain, -500 or -1,000 to lose, +500 to gain",
        "Minimum target: 1,200 calories a day for women and 1,500 for men"
      ]
    },
    {
      "p": "If the goal would take the target below that minimum, the calculator shows the minimum instead and says so. These are the lower ends of the daily intakes US obesity guidelines recommend for weight loss: 1,200-1,500 calories for women and 1,500-1,800 for men. Anyone who wants a lower target should talk to a doctor or registered dietitian first; very low calorie diets, under 800 calories a day, are meant only for use under medical supervision."
    },
    {
      "p": "The Mifflin-St Jeor equation itself is (10 × kg) + (6.25 × cm) - (5 × age), plus 5 for men or minus 161 for women. See the <a href=\"/health/bmr-calculator\">BMR calculator</a> for a full explanation of that step."
    },
    {
      "h2": "Worked example",
      "id": "example"
    },
    {
      "p": "A 30-year-old man, 175 cm, 70 kg, lightly active, aiming to lose 0.5 kg a week:"
    },
    {
      "ul": [
        "BMR ≈ 1,649 calories",
        "TDEE = 1,649 × 1.375 ≈ <strong>2,267 calories</strong> (maintenance)",
        "Target = 2,267 - 500 ≈ <strong>1,767 calories a day</strong>"
      ]
    },
    {
      "h2": "Calorie targets by goal",
      "id": "goals"
    },
    {
      "table": {
        "head": [
          "Goal",
          "Adjustment",
          "Target for the example",
          "Expected change per week"
        ],
        "num": [
          2
        ],
        "rows": [
          [
            "Maintain weight",
            "0",
            "2,267",
            "No change"
          ],
          [
            "Lose weight",
            "-500",
            "1,767",
            "About 0.5 kg"
          ],
          [
            "Aggressive loss",
            "-1,000",
            "1,500",
            "About 0.7 kg"
          ],
          [
            "Gain weight",
            "+500",
            "2,767",
            "About 0.5 kg"
          ]
        ],
        "note": "For this man, 2,267 - 1,000 would be 1,267 calories, below both his BMR of 1,649 and the 1,500 minimum for men, so the calculator shows 1,500. That is a deficit of 767 calories a day, or about 0.7 kg a week."
      }
    },
    {
      "callout": "<strong>Faster is not better.</strong> Very large deficits reliably produce faster scale movement in the first fortnight, mostly water. After that they tend to cost muscle, worsen adherence and reduce spontaneous movement. A deficit you can hold for six months beats one you abandon in three weeks.",
      "warn": true
    },
    {
      "h2": "Macronutrients: dividing up the calories",
      "id": "macros"
    },
    {
      "p": "Total calories decide whether you lose or gain weight. Macronutrient split influences body composition, satiety and how you feel while doing it."
    },
    {
      "table": {
        "head": [
          "Macronutrient",
          "Calories per gram",
          "Common range",
          "Why it matters"
        ],
        "num": [
          1
        ],
        "rows": [
          [
            "Protein",
            "4",
            "10-35% of calories",
            "Preserves muscle in a deficit and is the most filling"
          ],
          [
            "Fat",
            "9",
            "20-35% of calories",
            "Needed for hormones and absorbing vitamins A, D, E and K"
          ],
          [
            "Carbohydrate",
            "4",
            "45-65% of calories",
            "The body's preferred fuel, especially for hard training"
          ]
        ],
        "note": "Ranges are the US Acceptable Macronutrient Distribution Ranges for adults. The calculator's split of 25% protein, 25% fat and 50% carbohydrate sits inside all three. The 2025-2030 Dietary Guidelines for Americans set a protein goal of 1.2-1.6 g per kg of body weight a day: 84-112 g for the 70 kg example."
      }
    },
    {
      "h2": "Why the scale does not always agree",
      "id": "plateau"
    },
    {
      "ul": [
        "<strong>Water retention</strong> from salt, carbohydrates, hard training or hormonal cycles can mask several weeks of real fat loss.",
        "<strong>Under-reporting intake</strong> is extremely common - cooking oil, drinks and untracked bites add up quickly.",
        "<strong>Adaptive changes.</strong> As you lose weight your TDEE genuinely falls, both because the body is smaller and because people move less when in a deficit.",
        "<strong>Digestive contents</strong> can swing scale weight by a kilogram or more day to day.",
        "<strong>Muscle gain</strong> can offset fat loss on the scale, especially for beginners training seriously."
      ]
    },
    {
      "p": "Weigh yourself at the same time under the same conditions, and judge progress on a weekly average rather than any single reading."
    },
    {
      "callout": "<strong>This is general information, not medical advice.</strong> Every formula here is a population-level estimate built from averages, and no calculator can account for your medical history, medication, body composition or individual circumstances. Talk to a doctor or a registered dietitian before making significant changes to your diet, exercise or weight."
    }
  ],
  "faq": [
    {
      "q": "How many calories should I eat a day?",
      "a": "It depends on your size, age, sex and activity level. This calculator estimates your maintenance level using the Mifflin-St Jeor equation and an activity multiplier, then adjusts it for your goal. A lightly active 30-year-old man of 175 cm and 70 kg needs roughly 2,267 calories to maintain weight."
    },
    {
      "q": "How many calories should I cut to lose weight?",
      "a": "A deficit of about 500 calories a day produces roughly 0.5 kg of loss per week, since around 7,700 calories correspond to a kilogram of body fat. Deficits of 300 to 500 are sustainable for most people; larger ones tend to cost muscle and are harder to maintain."
    },
    {
      "q": "Is 1,200 calories a day safe?",
      "a": "It is the lower end of the 1,200-1,500 calories a day that US obesity guidelines recommend for women losing weight, and this calculator will not suggest less; for men the guideline range is 1,500-1,800. For many adults even these figures are below their basal metabolic rate, which makes it hard to meet nutritional needs and risks muscle loss. Very low calorie diets, under 800 calories a day, are used clinically but only under medical supervision, never self-prescribed."
    },
    {
      "q": "Why am I not losing weight in a calorie deficit?",
      "a": "The most common reasons are under-reporting intake, water retention masking real fat loss, and a genuine fall in energy expenditure as you get lighter and move less. Judge progress on a weekly average rather than daily readings, and if four weeks show no trend, lower the target by 100 to 200 calories."
    },
    {
      "q": "Do I need to count macros as well as calories?",
      "a": "Not necessarily. Total calories determine whether you lose or gain weight. Macros influence how much of that change is muscle versus fat, and how full you feel. Getting enough protein matters most while dieting, because it helps keep muscle; the rest can be flexible."
    },
    {
      "q": "How accurate is a calorie calculator?",
      "a": "The Mifflin-St Jeor equation behind it predicts resting energy use within 10 percent of measured values more often than other common equations, but your activity level is an estimate too, so treat the result as a starting point, not a precise prescription. The reliable method is to eat at the calculated number for two to three weeks, track your weight trend and adjust from what actually happens."
    },
    {
      "q": "Do I need to recalculate as I lose weight?",
      "a": "Yes. A lighter body burns fewer calories, so a target set at 90 kg will be too generous at 80 kg. Re-run the calculation every four to five kilograms, or whenever progress stalls for several weeks."
    },
    {
      "q": "Should I eat back the calories I burn exercising?",
      "a": "Usually not fully, because activity trackers and gym machines tend to overestimate calorie burn substantially. Choosing an activity multiplier that already reflects your training is more reliable than adding exercise calories back on top."
    },
    {
      "q": "Are all calories equal?",
      "a": "For weight change, calories are what count. For health, satiety and body composition the source matters a great deal - protein preserves muscle and keeps you fuller, and whole foods with fiber are far more filling per calorie than refined ones. Both statements are true at the same time."
    }
  ],
  "related": [
    "health/bmr-calculator",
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
