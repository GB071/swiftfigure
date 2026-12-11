// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { BMI_SOURCES } from "@/formulas/health";

const content: ToolContent = {
  sources: BMI_SOURCES,
  "h1": "BMI Calculator",
  "intro": "Calculate your Body Mass Index (BMI) and find out if your weight is healthy.",
  "title": "BMI Calculator - Body Mass Index, Metric &amp; Imperial",
  "ogTitle": "BMI Calculator - Body Mass Index",
  "description": "Free BMI calculator in metric and imperial units. Find your body mass index, your weight category and the healthy weight range for your height.",
  "keywords": "BMI calculator, body mass index calculator, BMI chart, healthy weight calculator, BMI metric imperial, obesity calculator",
  "features": "Metric and imperial units, BMI category gauge, healthy weight range for your height",
  "appCategory": "HealthApplication",
  "howto": [
    {
      "name": "Choose your unit system",
      "text": "Switch between metric centimeters and kilograms or imperial feet, inches and pounds."
    },
    {
      "name": "Enter your height",
      "text": "Type your height in the selected units."
    },
    {
      "name": "Enter your weight",
      "text": "Type your current weight."
    },
    {
      "name": "Read your BMI",
      "text": "The gauge shows your body mass index, its category and the healthy weight range for your height."
    }
  ],
  "body": [
    {
      "h2": "What is BMI?",
      "id": "what"
    },
    {
      "lead": "Body Mass Index is a single number that relates your weight to your height. It was designed in the nineteenth century as a way of describing populations, and it survives today because it is cheap, quick and needs nothing but a set of scales and a tape measure."
    },
    {
      "p": "BMI does not measure body fat, health or fitness. It measures mass relative to height, and then assumes that people of the same height and weight have broadly similar body composition. For large groups of people that assumption holds well enough to be useful. For any individual person it can be badly wrong - which is why BMI is best treated as a starting point for a conversation, not a verdict."
    },
    {
      "takeaways": [
        "BMI = weight (kg) ÷ height (m)², or 703 × weight (lb) ÷ height (in)².",
        "The standard healthy range for adults is 18.5 to 24.9.",
        "BMI cannot distinguish muscle from fat, so athletes are routinely misclassified.",
        "Waist circumference and waist-to-height ratio often say more about health risk.",
        "Children and teenagers need age- and sex-specific percentile charts, not adult categories."
      ]
    },
    {
      "h2": "How to use this BMI calculator",
      "id": "how-to-use"
    },
    {
      "steps": [
        "<strong>Pick your unit system.</strong> Metric uses centimeters and kilograms; imperial uses feet, inches and pounds.",
        "<strong>Enter your height</strong> as accurately as you can - a two-centimeter error changes BMI noticeably.",
        "<strong>Enter your weight.</strong> For consistency, weigh yourself at the same time of day, ideally in the morning.",
        "<strong>Read the gauge and the category,</strong> then look at the healthy weight range shown for your height."
      ]
    },
    {
      "h2": "BMI formula",
      "id": "formula"
    },
    {
      "h3": "Metric"
    },
    {
      "formula": "BMI = weight (kg) ÷ [height (m)]<sup>2</sup>"
    },
    {
      "h3": "Imperial"
    },
    {
      "formula": "BMI = 703 × weight (lb) ÷ [height (in)]<sup>2</sup>"
    },
    {
      "p": "The 703 factor simply converts pounds and inches into the metric result, so both formulas give the same number."
    },
    {
      "h2": "Worked example",
      "id": "example"
    },
    {
      "ul": [
        "Height 175 cm = 1.75 m, weight 70 kg",
        "BMI = 70 ÷ (1.75 × 1.75) = 70 ÷ 3.0625",
        "BMI ≈ <strong>22.9</strong> - within the healthy range"
      ]
    },
    {
      "h2": "BMI categories for adults",
      "id": "categories"
    },
    {
      "table": {
        "head": [
          "BMI range",
          "Category",
          "General interpretation"
        ],
        "rows": [
          [
            "Below 18.5",
            "Underweight",
            "May indicate undernutrition or an underlying condition"
          ],
          [
            "18.5 - 24.9",
            "Healthy weight",
            "Associated with the lowest average health risk"
          ],
          [
            "25.0 - 29.9",
            "Overweight",
            "Raised average risk of metabolic conditions"
          ],
          [
            "30.0 - 34.9",
            "Obesity class I",
            "Substantially raised risk"
          ],
          [
            "35.0 - 39.9",
            "Obesity class II",
            "Severely raised risk"
          ],
          [
            "40.0 and above",
            "Obesity class III",
            "Very severely raised risk"
          ]
        ],
        "note": "The NHS uses lower thresholds for people of South Asian, Chinese, other Asian, Middle Eastern, Black African or African-Caribbean background, where health risks rise at a lower BMI: 23 to 27.4 for overweight and 27.5 or more for obesity."
      }
    },
    {
      "h2": "Healthy weight range by height",
      "id": "ranges"
    },
    {
      "p": "A BMI of 18.5-24.9 corresponds to these weight ranges:"
    },
    {
      "table": {
        "head": [
          "Height",
          "Healthy weight range",
          "Overweight above",
          "Obesity above"
        ],
        "num": [
          1,
          2,
          3
        ],
        "rows": [
          [
            "150 cm (4'11\")",
            "41.6 - 56.0 kg",
            "56.3 kg",
            "67.5 kg"
          ],
          [
            "160 cm (5'3\")",
            "47.4 - 63.7 kg",
            "64.0 kg",
            "76.8 kg"
          ],
          [
            "165 cm (5'5\")",
            "50.4 - 67.8 kg",
            "68.1 kg",
            "81.7 kg"
          ],
          [
            "170 cm (5'7\")",
            "53.5 - 72.0 kg",
            "72.3 kg",
            "86.7 kg"
          ],
          [
            "175 cm (5'9\")",
            "56.7 - 76.3 kg",
            "76.6 kg",
            "91.9 kg"
          ],
          [
            "180 cm (5'11\")",
            "59.9 - 80.7 kg",
            "81.0 kg",
            "97.2 kg"
          ],
          [
            "185 cm (6'1\")",
            "63.3 - 85.2 kg",
            "85.6 kg",
            "102.7 kg"
          ]
        ],
        "note": "Ranges are rounded to one decimal place. The same BMI band covers a spread of roughly 15-22 kg, which is a reminder of how coarse the measure is."
      }
    },
    {
      "h2": "Where BMI goes wrong",
      "id": "limitations"
    },
    {
      "ul": [
        "<strong>It cannot tell muscle from fat.</strong> Muscle is denser than fat, so trained athletes and manual workers routinely score in the \"overweight\" or even \"obese\" band while carrying very little fat.",
        "<strong>It ignores fat distribution.</strong> Fat around the abdomen carries far more metabolic risk than fat on the hips and thighs, and BMI cannot see the difference.",
        "<strong>It is unreliable for older adults,</strong> who lose muscle mass with age and can have a \"healthy\" BMI while carrying a high fat percentage.",
        "<strong>It does not apply to children</strong> without age- and sex-specific percentile charts.",
        "<strong>It is not valid in pregnancy.</strong>",
        "<strong>Risk thresholds vary by ancestry,</strong> with the NHS using lower cut-offs for people of Asian, Middle Eastern, Black African or African-Caribbean background."
      ]
    },
    {
      "callout": "<strong>A better quick check: waist-to-height ratio.</strong> Divide your waist circumference by your height, in the same units. A ratio below 0.5 is the usual target. It takes the same thirty seconds as BMI, needs only a tape measure, and captures abdominal fat - the kind that actually predicts metabolic risk."
    },
    {
      "h2": "What to do with the number",
      "id": "next-steps"
    },
    {
      "ul": [
        "<strong>Treat it as one input among several,</strong> alongside waist measurement, blood pressure, blood glucose and lipid results.",
        "<strong>Look at the trend rather than the reading.</strong> A BMI moving steadily in one direction is far more informative than a single measurement.",
        "<strong>Check body composition</strong> if you train seriously - the <a href=\"/health/body-fat-calculator\">body fat calculator</a> gives a more relevant picture.",
        "<strong>Work out your energy needs</strong> with the <a href=\"/health/bmr-calculator\">BMR and TDEE calculator</a> before changing your diet.",
        "<strong>See a clinician</strong> if your BMI is below 18.5 or above 30, or if it has changed sharply without an obvious reason."
      ]
    },
    {
      "callout": "<strong>This is general information, not medical advice.</strong> Every formula here is a population-level estimate built from averages, and no calculator can account for your medical history, medication, body composition or individual circumstances. Talk to a doctor or a registered dietitian before making significant changes to your diet, exercise or weight."
    }
  ],
  "faq": [
    {
      "q": "How is BMI calculated?",
      "a": "In metric units, BMI is weight in kilograms divided by height in meters squared. In imperial units it is 703 multiplied by weight in pounds divided by height in inches squared. Both give the same result - someone 175 cm tall weighing 70 kg has a BMI of about 22.9."
    },
    {
      "q": "What is a healthy BMI?",
      "a": "For most adults, 18.5 to 24.9 is considered the healthy range. Below 18.5 is classed as underweight, 25 to 29.9 as overweight and 30 or above as obesity. The NHS uses lower thresholds (23 for overweight, 27.5 for obesity) for people of Asian, Middle Eastern, Black African or African-Caribbean background, where health risks rise at a lower BMI."
    },
    {
      "q": "Is BMI accurate?",
      "a": "It is accurate as a description of weight relative to height, but that is not the same as being an accurate measure of health. It cannot distinguish muscle from fat, ignores where fat is stored, and misclassifies athletes and older adults regularly. Use it as a screening tool, not a diagnosis."
    },
    {
      "q": "Why do athletes get a high BMI?",
      "a": "Because muscle is denser than fat. A well-trained rugby player or weightlifter can weigh a great deal for their height while carrying very little body fat, which pushes BMI into the overweight or obese band even though their body composition is excellent."
    },
    {
      "q": "Does BMI work for children?",
      "a": "Not with adult categories. Children and teenagers are assessed on age- and sex-specific percentile charts, because healthy body composition changes substantially through growth. A pediatrician or the relevant national growth chart is the right reference."
    },
    {
      "q": "Is BMI different for men and women?",
      "a": "The formula and the standard categories are the same for both. Women typically carry a higher proportion of body fat than men at the same BMI, which is one more reason the number alone does not describe body composition."
    },
    {
      "q": "What is a better alternative to BMI?",
      "a": "Waist-to-height ratio is a simple and often more useful check: divide waist circumference by height in the same units and aim below 0.5. Waist circumference alone, body fat percentage and, in clinical settings, DEXA scanning all give a fuller picture than BMI."
    },
    {
      "q": "Can BMI be used during pregnancy?",
      "a": "No. BMI is not valid in pregnancy because weight gain is expected and healthy. Pre-pregnancy BMI is sometimes used to guide recommended weight gain during pregnancy, but that assessment belongs with your midwife or doctor."
    },
    {
      "q": "What should I do if my BMI is outside the healthy range?",
      "a": "Look at it alongside your waist measurement and, ideally, blood pressure and blood test results. A single reading outside the range is a prompt to look more closely rather than a cause for alarm. If your BMI is under 18.5 or over 30, or has changed sharply without explanation, speak to a doctor."
    }
  ],
  "related": [
    "health/bmr-calculator",
    "health/calorie-calculator",
    "health/body-fat-calculator",
    "health/ideal-weight-calculator",
    "health/water-intake",
    "conversion/weight-converter",
    "time/age-calculator",
    "health/pregnancy-due-date-calculator"
  ]
};

export default content;
