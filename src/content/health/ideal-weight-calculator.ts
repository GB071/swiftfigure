// Converted from the static site on 2026-11-30. This file is now the source.
// Figures: node tools/figures/ideal-weight-calculator.mts (same formulas as the tool).
import type { ToolContent } from "@/site/types";
import { IDEAL_WEIGHT_SOURCES } from "@/formulas/health";

const content: ToolContent = {
  sources: IDEAL_WEIGHT_SOURCES,
  "h1": "Ideal Weight Calculator",
  "intro": "Calculate your ideal body weight with three established formulas and a BMI-based figure.",
  "title": "Ideal Weight Calculator - Devine, Robinson &amp; Miller",
  "ogTitle": "Ideal Weight Calculator - Formulas Compared",
  "description": "Free ideal body weight calculator comparing the Devine, Robinson and Miller formulas and a BMI 22 weight, plus your healthy BMI weight range by height.",
  "keywords": "ideal weight calculator, ideal body weight, Devine formula, Robinson formula, Miller formula, healthy weight for height",
  "features": "Devine, Robinson, Miller and BMI 22 estimates side by side with their average, metric output",
  "appCategory": "HealthApplication",
  "howto": [
    {
      "name": "Select your gender",
      "text": "The Devine, Robinson and Miller formulas use different constants for men and women."
    },
    {
      "name": "Enter your height",
      "text": "Type your height in centimeters."
    },
    {
      "name": "Compare the results",
      "text": "The calculator shows the Devine, Robinson, Miller and BMI 22 estimates side by side, with their average."
    },
    {
      "name": "Read the healthy range",
      "text": "The BMI-based healthy weight range is usually more useful than any single ideal figure."
    }
  ],
  "body": [
    {
      "h2": "What is \"ideal body weight\"?",
      "id": "what"
    },
    {
      "lead": "Ideal body weight (IBW) formulas produce a single target weight from your height and sex. They were not created for fitness or aesthetics - most originated in clinical medicine, principally for calculating drug dosages and ventilator settings where a standardized weight is needed."
    },
    {
      "p": "That origin explains their main limitation. A formula that takes only height and sex cannot know your frame size, muscle mass or age. Different formulas applied to the same person routinely disagree by several kilograms, which is itself a useful signal: there is no single correct weight for a given height."
    },
    {
      "p": "This calculator shows three common formulas and a BMI-based figure together, precisely so you can see the spread rather than being handed one falsely precise number."
    },
    {
      "takeaways": [
        "IBW formulas use only height and sex, so they cannot account for build or muscle.",
        "Devine, Robinson and Miller agree to within about 3 kg near 165-175 cm but drift apart for shorter and taller people - more than 8 kg at 195 cm.",
        "They were designed for clinical dosing, not for personal weight goals.",
        "A healthy BMI range is broader and more realistic than any single ideal figure.",
        "Body composition matters far more than hitting a specific number on the scale."
      ]
    },
    {
      "h2": "The formulas",
      "id": "formulas"
    },
    {
      "p": "The three classic formulas share the same structure: a base weight at 152.4 cm (5 feet), plus a fixed amount for every inch above that. Below 5 feet they are not defined, so the calculator holds them at the base weight. The fourth figure is simply the weight that gives a BMI of 22 at your height - the middle of the healthy range - and is the same for men and women."
    },
    {
      "table": {
        "head": [
          "Formula",
          "Year",
          "Men",
          "Women"
        ],
        "rows": [
          [
            "Devine",
            "1974",
            "50 kg + 2.3 kg per inch over 5 ft",
            "45.5 kg + 2.3 kg per inch over 5 ft"
          ],
          [
            "Robinson",
            "1983",
            "51.65 kg + 1.85 kg per inch over 5 ft",
            "48.67 kg + 1.65 kg per inch over 5 ft"
          ],
          [
            "Miller",
            "1983",
            "56.2 kg + 1.41 kg per inch over 5 ft",
            "53.1 kg + 1.36 kg per inch over 5 ft"
          ],
          [
            "BMI 22",
            "-",
            "22 × height (m)²",
            "22 × height (m)²"
          ]
        ],
        "note": "Devine remains the most widely used in clinical settings, largely because it came first and is embedded in dosing protocols - not because it is demonstrably the most accurate."
      }
    },
    {
      "h2": "Worked example",
      "id": "example"
    },
    {
      "p": "A man 175 cm tall. That is 22.6 cm - about 8.9 inches - above 152.4 cm:"
    },
    {
      "table": {
        "head": [
          "Formula",
          "Calculation",
          "Ideal weight"
        ],
        "num": [
          2
        ],
        "rows": [
          [
            "Devine",
            "50 + 2.3 × 8.9",
            "70.5 kg"
          ],
          [
            "Robinson",
            "51.65 + 1.85 × 8.9",
            "68.1 kg"
          ],
          [
            "Miller",
            "56.2 + 1.41 × 8.9",
            "68.7 kg"
          ],
          [
            "BMI 22",
            "22 × 1.75²",
            "67.4 kg"
          ],
          [
            "Average of the four",
            "",
            "68.7 kg"
          ]
        ],
        "note": "A spread of 3.1 kg between the highest and lowest estimate - for the same person, on the same day."
      }
    },
    {
      "p": "For comparison, the healthy BMI range for 175 cm spans 56.7 kg to 76.3 kg. Every one of the four estimates sits comfortably inside that band, which tells you something important: the range is the meaningful answer, and the point estimates are arbitrary positions within it."
    },
    {
      "h2": "Healthy weight range by height",
      "id": "ranges"
    },
    {
      "p": "Based on a BMI of 18.5-24.9:"
    },
    {
      "table": {
        "head": [
          "Height",
          "Healthy weight range"
        ],
        "num": [
          1
        ],
        "rows": [
          [
            "155 cm (5'1\")",
            "44.4 - 59.8 kg"
          ],
          [
            "160 cm (5'3\")",
            "47.4 - 63.7 kg"
          ],
          [
            "165 cm (5'5\")",
            "50.4 - 67.8 kg"
          ],
          [
            "170 cm (5'7\")",
            "53.5 - 72.0 kg"
          ],
          [
            "175 cm (5'9\")",
            "56.7 - 76.3 kg"
          ],
          [
            "180 cm (5'11\")",
            "59.9 - 80.7 kg"
          ],
          [
            "185 cm (6'1\")",
            "63.3 - 85.2 kg"
          ],
          [
            "190 cm (6'3\")",
            "66.8 - 89.9 kg"
          ]
        ],
        "note": "Each band is roughly 15-23 kg wide. Where you sit within it depends on frame size and muscle mass, neither of which any height-based formula can see."
      }
    },
    {
      "h2": "What these formulas cannot see",
      "id": "limitations"
    },
    {
      "ul": [
        "<strong>Frame size.</strong> Two people of identical height can have meaningfully different skeletal builds, which no height-only formula captures.",
        "<strong>Muscle mass.</strong> A trained athlete will exceed every one of these figures while being leaner and healthier than someone who matches them exactly.",
        "<strong>Age.</strong> Body composition shifts with age even when weight does not.",
        "<strong>Ancestry.</strong> Body proportions and metabolic risk thresholds vary across populations.",
        "<strong>Health context.</strong> Pregnancy, illness, amputation and many medical conditions make these formulas inapplicable."
      ]
    },
    {
      "callout": "<strong>Do not treat any of these numbers as a target to hit.</strong> They exist to standardize clinical calculations, not to define what your body should weigh. If you want a meaningful goal, work from <a href=\"/health/body-fat-calculator\">body fat percentage</a> and waist measurement instead - both describe composition, which is what actually relates to health."
    },
    {
      "h2": "A more useful way to set a weight goal",
      "id": "better"
    },
    {
      "ol": [
        "<strong>Find your healthy BMI range</strong> for your height - that is the band you are aiming to be inside, not a point.",
        "<strong>Check your waist-to-height ratio.</strong> Below 0.5 is the usual target and captures abdominal fat directly.",
        "<strong>Estimate body fat percentage</strong> to see how much of your weight is actually fat.",
        "<strong>Set a behavioral goal, not a scale goal</strong> - training consistency and protein intake are things you control; the number on the scale is a lagging indicator.",
        "<strong>Reassess every couple of months,</strong> judging by the trend rather than any single measurement."
      ]
    },
    {
      "callout": "<strong>This is general information, not medical advice.</strong> Every formula here is a population-level estimate built from averages, and no calculator can account for your medical history, medication, body composition or individual circumstances. Talk to a doctor or a registered dietitian before making significant changes to your diet, exercise or weight."
    }
  ],
  "faq": [
    {
      "q": "How is ideal body weight calculated?",
      "a": "Each formula starts from a base weight at 152.4 cm (five feet) and adds a fixed amount for every inch above that. The Devine formula for men, for example, is 50 kg plus 2.3 kg per inch over five feet. Every figure here uses only height and sex."
    },
    {
      "q": "Which ideal weight formula is most accurate?",
      "a": "None is demonstrably best. Devine is the most widely used clinically, largely because it came first and is embedded in drug dosing protocols. For the same 175 cm man the four estimates range from 67.4 to 70.5 kg, which shows the concept is approximate by nature."
    },
    {
      "q": "Why do the formulas give different answers?",
      "a": "They were developed at different times from different reference populations and for different purposes. The disagreement is genuinely informative: it demonstrates that there is no single correct weight for a given height, only a reasonable range."
    },
    {
      "q": "Should I aim for my ideal body weight?",
      "a": "Not as a precise target. These formulas were built for clinical dosing, not personal goal setting, and they cannot account for frame size or muscle mass. A healthy BMI range, a waist-to-height ratio below 0.5, and a reasonable body fat percentage are all more meaningful goals."
    },
    {
      "q": "What is a healthy weight for my height?",
      "a": "A BMI of 18.5 to 24.9 defines the usual healthy band. For 175 cm that is 56.7 to 76.3 kg; for 165 cm it is 50.4 to 67.8 kg. Where you sit within that range depends on your build and muscle mass."
    },
    {
      "q": "Does ideal weight differ for men and women?",
      "a": "Yes for the three classic formulas: each uses lower base weights for women, reflecting average differences in build and body composition. At 175 cm the gap is 3.5 to 4.8 kg. The BMI 22 figure is the same for both sexes."
    },
    {
      "q": "Do these formulas account for muscle?",
      "a": "No. They use only height and sex. A muscular person will exceed all four figures while being leaner and healthier than someone who matches them exactly, which is the clearest illustration of why these numbers are not fitness targets."
    },
    {
      "q": "What about frame size?",
      "a": "None of these formulas adjust for it. Some clinicians add or subtract roughly 10 percent for a large or small frame, estimated from wrist circumference or elbow breadth, but this is a rough correction rather than a validated adjustment."
    }
  ],
  "related": [
    "health/bmi-calculator",
    "health/body-fat-calculator",
    "health/bmr-calculator",
    "health/calorie-calculator",
    "conversion/weight-converter",
    "health/water-intake",
    "time/age-calculator",
    "health/pregnancy-due-date-calculator"
  ]
};

export default content;
