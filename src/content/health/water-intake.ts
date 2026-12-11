// Converted from the static site on 2026-11-30. This file is now the source.
// Figures: node tools/figures/water-intake.mts (same formula as the tool).
import type { ToolContent } from "@/site/types";
import { WATER_SOURCES } from "@/formulas/health";

const content: ToolContent = {
  sources: WATER_SOURCES,
  "h1": "Water Intake Calculator",
  "intro": "Estimate daily water needs based on body weight, activity and climate.",
  "title": "Water Intake Calculator - Daily Hydration Needs",
  "ogTitle": "Water Intake Calculator - Daily Hydration Needs",
  "description": "Free daily water intake calculator based on weight, activity, climate and pregnancy. See how many liters, cups and glasses you need each day.",
  "keywords": "water intake calculator, daily water intake, how much water should I drink, hydration calculator, water per day by weight",
  "features": "Weight-based baseline, activity, climate and pregnancy adjustments, liters, US fluid ounces, cups and hourly pacing",
  "appCategory": "HealthApplication",
  "howto": [
    {
      "name": "Enter your weight",
      "text": "Type your body weight in kilograms."
    },
    {
      "name": "Select your activity level",
      "text": "Choose the option matching how much you exercise on a typical day."
    },
    {
      "name": "Select your climate",
      "text": "Hot or humid conditions increase fluid losses substantially."
    },
    {
      "name": "Note any special condition",
      "text": "Pregnancy and breastfeeding both raise daily requirements."
    },
    {
      "name": "Read your target",
      "text": "The result shows total fluid per day, the part of it to drink, cups, glasses and an hourly drinking pace."
    }
  ],
  "body": [
    {
      "h2": "How much water do you actually need?",
      "id": "what"
    },
    {
      "lead": "There is no single correct answer, which is why simple rules such as \"six to eight glasses a day\", the NHS guide, are only a starting point. Fluid requirements scale with body size, how much you sweat, the climate you are in, and your physiological state."
    },
    {
      "p": "This calculator starts from a weight-based baseline - around 33 ml per kilogram of body weight - and adds allowances for exercise, heat and pregnancy or breastfeeding. That produces a personalized target rather than a one-size-fits-all number."
    },
    {
      "p": "One important clarification: the main figure is total <em>fluid</em>, and roughly 20% of most people's intake comes from food, so the calculator also shows the part to drink, about 80% of the total. Milk, tea and coffee count as drinks."
    },
    {
      "takeaways": [
        "A common baseline is about 33 ml of fluid per kg of body weight per day.",
        "Exercise, heat, altitude, pregnancy and breastfeeding all raise requirements.",
        "Roughly 20% of daily fluid typically comes from food.",
        "Tea and coffee do count - the diuretic effect of moderate caffeine is modest.",
        "Urine color is a more practical guide than any calculated target."
      ]
    },
    {
      "h2": "How to use this calculator",
      "id": "how-to-use"
    },
    {
      "steps": [
        "<strong>Enter your weight in kilograms.</strong> This sets the baseline requirement.",
        "<strong>Choose your activity level</strong> based on how much you exercise on a typical day, not your hardest day.",
        "<strong>Select your climate.</strong> Hot and humid conditions raise sweat losses considerably.",
        "<strong>Flag pregnancy or breastfeeding,</strong> both of which add a meaningful allowance.",
        "<strong>Use the hourly figure</strong> to pace intake through the day rather than drinking large amounts at once."
      ]
    },
    {
      "h2": "How the target is built",
      "id": "formula"
    },
    {
      "formula": "Daily fluid = (weight in kg × 0.033) + activity + climate + special",
      "where": [
        "Baseline: 33 ml per kg of body weight",
        "Activity: +0.35 L for 30 min, +0.7 L for 60 min, +1.05 L for 90+ min of exercise",
        "Climate: +0.3 L in warm conditions, +0.6 L in hot or humid conditions",
        "Special: +0.3 L during pregnancy, +0.7 L while breastfeeding"
      ]
    },
    {
      "h2": "Worked example",
      "id": "example"
    },
    {
      "p": "A 70 kg adult, sedentary, in a temperate climate:"
    },
    {
      "ul": [
        "Baseline = 70 × 0.033 = <strong>2.31 liters a day</strong>",
        "Add an hour of exercise: 2.31 + 0.7 = <strong>3.01 liters</strong>",
        "Add a hot climate as well: 3.01 + 0.6 = <strong>3.61 liters</strong>"
      ]
    },
    {
      "p": "Note how quickly the requirement rises. Training in heat can more than double a sedentary baseline, which is the situation where under-drinking causes real problems."
    },
    {
      "h2": "Baseline intake by body weight",
      "id": "by-weight"
    },
    {
      "table": {
        "head": [
          "Body weight",
          "Baseline fluid",
          "Approx. cups (250 ml)",
          "With 60 min exercise"
        ],
        "num": [
          1,
          2,
          3
        ],
        "rows": [
          [
            "50 kg",
            "1.65 L",
            "7",
            "2.35 L"
          ],
          [
            "60 kg",
            "1.98 L",
            "8",
            "2.68 L"
          ],
          [
            "70 kg",
            "2.31 L",
            "9",
            "3.01 L"
          ],
          [
            "80 kg",
            "2.64 L",
            "11",
            "3.34 L"
          ],
          [
            "90 kg",
            "2.97 L",
            "12",
            "3.67 L"
          ],
          [
            "100 kg",
            "3.30 L",
            "13",
            "4.00 L"
          ]
        ],
        "note": "Baseline figures are total fluid including what you get from food, so the amount you need to drink is somewhat lower."
      }
    },
    {
      "h2": "The best real-world check: urine color",
      "id": "urine"
    },
    {
      "p": "No calculator can see how much you are actually losing. Urine color is free, immediate and genuinely informative:"
    },
    {
      "table": {
        "head": [
          "Color",
          "What it suggests",
          "Action"
        ],
        "rows": [
          [
            "Clear / colorless",
            "Possibly drinking more than needed",
            "Ease off slightly"
          ],
          [
            "Pale straw",
            "Well hydrated",
            "Carry on"
          ],
          [
            "Light yellow",
            "Adequate",
            "Carry on"
          ],
          [
            "Dark yellow",
            "Mildly dehydrated",
            "Drink now"
          ],
          [
            "Amber or darker",
            "Dehydrated",
            "Drink promptly and keep drinking"
          ]
        ],
        "note": "Some vitamin supplements, notably B vitamins, turn urine bright yellow regardless of hydration. Certain medications and foods can also affect color."
      }
    },
    {
      "h2": "What counts towards your intake",
      "id": "what-counts"
    },
    {
      "ul": [
        "<strong>Water,</strong> obviously, and the easiest thing to increase.",
        "<strong>Tea and coffee count.</strong> The diuretic effect of moderate caffeine is small and does not offset the fluid consumed.",
        "<strong>Milk and juice count,</strong> though juice brings a substantial amount of sugar with it.",
        "<strong>Food contributes roughly 20%.</strong> Cucumber, watermelon, tomatoes, soup and yoghurt are especially water-dense.",
        "<strong>Alcohol does not count</strong> - it increases fluid loss rather than replacing it.",
        "<strong>Sports drinks</strong> are useful mainly for sessions over about an hour, where electrolyte replacement genuinely matters."
      ]
    },
    {
      "h2": "When you need more - and when to be careful",
      "id": "adjustments"
    },
    {
      "h3": "Drink more when"
    },
    {
      "ul": [
        "You are exercising, especially for longer than an hour or in heat.",
        "You are in a hot, humid or high-altitude environment.",
        "You have a fever, vomiting or diarrhea.",
        "You are pregnant or breastfeeding.",
        "You are on a high-protein or high-fiber diet."
      ]
    },
    {
      "h3": "Take medical advice on fluid intake if"
    },
    {
      "ul": [
        "You have heart failure, kidney disease or liver disease - several of these require deliberate fluid restriction.",
        "You take diuretics or medication affecting fluid balance.",
        "You are undertaking prolonged endurance events, where sodium balance matters as much as volume."
      ]
    },
    {
      "callout": "<strong>Over-drinking is a real, if uncommon, risk.</strong> Consuming very large volumes of plain water in a short period can dilute blood sodium, a condition called hyponatraemia, which is dangerous and occasionally fatal. It occurs most often in endurance athletes who drink heavily without replacing electrolytes. Spread intake through the day rather than forcing large volumes at once.",
      "warn": true
    },
    {
      "callout": "<strong>This is general information, not medical advice.</strong> Every formula here is a population-level estimate built from averages, and no calculator can account for your medical history, medication, body composition or individual circumstances. Talk to a doctor or a registered dietitian before making significant changes to your diet, exercise or weight."
    }
  ],
  "faq": [
    {
      "q": "How much water should I drink a day?",
      "a": "A reasonable baseline is about 33 ml per kilogram of body weight, so roughly 2.3 liters for a 70 kg adult. Add around 0.7 liters for an hour of exercise and up to 0.6 liters for hot conditions. Pregnancy and breastfeeding raise the requirement further."
    },
    {
      "q": "Is eight glasses a day correct?",
      "a": "It is a reasonable rough guide: the NHS suggests six to eight cups or glasses a day, and tea and coffee count. It is not a precise requirement, though. Requirements scale with body size, activity and climate, so a 50 kg office worker and a 90 kg laborer in the heat need very different amounts."
    },
    {
      "q": "Does tea or coffee count towards water intake?",
      "a": "Yes. The diuretic effect of moderate caffeine intake is modest and does not cancel out the fluid in the drink. Tea and coffee contribute meaningfully to daily hydration for most people."
    },
    {
      "q": "How do I know if I am drinking enough?",
      "a": "Urine color is the most practical check. Pale straw to light yellow suggests good hydration; dark yellow or amber means you should drink. Note that B vitamin supplements can turn urine bright yellow regardless of hydration status."
    },
    {
      "q": "Can I drink too much water?",
      "a": "Yes, though it is uncommon. Consuming very large volumes of plain water in a short time can dilute blood sodium, causing hyponatraemia, which is dangerous. It is most often seen in endurance athletes drinking heavily without replacing electrolytes. Spreading intake through the day avoids the risk."
    },
    {
      "q": "How much water do I need while pregnant?",
      "a": "Pregnancy typically adds around 0.3 liters a day to baseline requirements, and breastfeeding adds substantially more - around 0.7 liters. Both figures are built into this calculator, but your midwife or doctor can advise on your specific situation."
    },
    {
      "q": "Does food count towards hydration?",
      "a": "Yes - roughly 20 percent of most people's fluid intake comes from food. Fruit and vegetables such as cucumber, watermelon and tomatoes are particularly water-dense, as are soups, yoghurt and milk."
    },
    {
      "q": "Should I drink more when exercising?",
      "a": "Yes. Add roughly 0.35 liters per 30 minutes of exercise, and more in heat. For sessions longer than about an hour, or in hot conditions, replacing electrolytes as well as water becomes important, which is where sports drinks have a genuine use."
    }
  ],
  "related": [
    "health/bmr-calculator",
    "health/calorie-calculator",
    "health/bmi-calculator",
    "health/body-fat-calculator",
    "health/ideal-weight-calculator",
    "conversion/weight-converter",
    "time/age-calculator",
    "health/pregnancy-due-date-calculator"
  ]
};

export default content;
