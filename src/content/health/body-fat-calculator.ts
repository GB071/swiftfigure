// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { BODY_FAT_SOURCES } from "@/formulas/health";

const content: ToolContent = {
  sources: BODY_FAT_SOURCES,
  "h1": "Body Fat Calculator",
  "intro": "Estimate body fat percentage using the US Navy circumference method.",
  "title": "Body Fat Calculator - US Navy Tape Method",
  "ogTitle": "Body Fat Calculator - US Navy Tape Method",
  "description": "Free body fat percentage calculator using the US Navy tape method. Enter your measurements to see body fat percent, fat mass and lean mass.",
  "keywords": "body fat calculator, body fat percentage, US Navy body fat, fat mass lean mass, body composition calculator, waist neck measurement",
  "features": "US Navy circumference method, body fat category, fat mass and lean mass breakdown",
  "appCategory": "HealthApplication",
  "howto": [
    {
      "name": "Select your gender",
      "text": "The formula uses different measurements for men and women."
    },
    {
      "name": "Measure your neck and waist",
      "text": "Use a flexible tape, snug but not compressing the skin."
    },
    {
      "name": "Measure your hips if female",
      "text": "The female formula also requires hip circumference."
    },
    {
      "name": "Enter height and weight",
      "text": "These convert the percentage into fat mass and lean mass."
    },
    {
      "name": "Read the result",
      "text": "The gauge shows your body fat percentage and category, with the mass breakdown below."
    }
  ],
  "body": [
    {
      "h2": "What is body fat percentage?",
      "id": "what"
    },
    {
      "lead": "Body fat percentage is the proportion of your total body weight that is fat tissue. Unlike BMI, which only knows your weight and height, it distinguishes between the two things that make up that weight: fat mass and everything else - muscle, bone, organs and water."
    },
    {
      "p": "That distinction is why body fat percentage is a far more informative number than BMI for anyone who trains. Two people at 80 kg and 180 cm have an identical BMI of 24.7; one may be 12% body fat and the other 30%. Their health profiles are not remotely comparable."
    },
    {
      "p": "This calculator uses the US Navy circumference method, which estimates body fat from tape measurements. It needs no equipment beyond a tape measure, and it is considerably better than BMI at describing composition - though it remains an estimate, not a measurement."
    },
    {
      "takeaways": [
        "Body fat percentage separates fat mass from lean mass; BMI cannot.",
        "The US Navy method uses neck and waist for men, plus hips for women, along with height.",
        "Treat it as an estimate: tape methods can differ from a DEXA scan by several percentage points.",
        "Women naturally carry more essential fat than men, so the healthy ranges differ.",
        "Measurement technique matters - a 2 cm error at the waist meaningfully shifts the result."
      ]
    },
    {
      "h2": "How to measure correctly",
      "id": "measuring"
    },
    {
      "p": "The formula is only as good as the tape work. Measure in the morning before eating, standing relaxed, using a flexible non-stretch tape held snug against the skin without compressing it."
    },
    {
      "ul": [
        "<strong>Neck.</strong> Just below the larynx (Adam's apple), with the tape as level as possible. Look straight ahead with relaxed shoulders.",
        "<strong>Waist (men).</strong> At the navel, at the end of a normal exhale. Do not suck in.",
        "<strong>Waist (women).</strong> At the narrowest point of the torso, usually above the navel.",
        "<strong>Hips (women).</strong> Over the greatest protrusion of the buttocks, seen from the side, with the tape level.",
        "<strong>Height.</strong> Without shoes, standing straight against a wall."
      ]
    },
    {
      "callout": "<strong>Take each measurement three times and use the average.</strong> Tape placement is the single largest source of error in this method. Being consistent from one month to the next matters more than being perfectly accurate once - a trend built from slightly-off measurements is still a useful trend."
    },
    {
      "h2": "The US Navy formula",
      "id": "formula"
    },
    {
      "h3": "For men"
    },
    {
      "formula": "%BF = 86.010 × log<sub>10</sub>(waist - neck) - 70.041 × log<sub>10</sub>(height) + 36.76"
    },
    {
      "h3": "For women"
    },
    {
      "formula": "%BF = 163.205 × log<sub>10</sub>(waist + hip - neck) - 97.684 × log<sub>10</sub>(height) - 78.387"
    },
    {
      "p": "All measurements are in inches; the calculator converts centimeters for you. These are the equations the US Navy uses: rounded to a whole number, they give every figure in the body fat tables of the Navy's assessment guide. A metric version based on body density is also widely copied online, but it is a slightly different fit and can give a result up to about 1.5 points away. Fat mass is then body fat percentage multiplied by weight, and lean mass is whatever remains. The female formula includes hip circumference because women store proportionally more fat around the hips and thighs, which the male formula would otherwise miss entirely."
    },
    {
      "h2": "Body fat categories",
      "id": "categories"
    },
    {
      "table": {
        "head": [
          "Category",
          "Men",
          "Women",
          "Notes"
        ],
        "rows": [
          [
            "Essential fat",
            "2-5%",
            "10-13%",
            "The minimum needed for basic physiological function"
          ],
          [
            "Athletes",
            "6-13%",
            "14-20%",
            "Typical of competitive endurance and physique athletes"
          ],
          [
            "Fitness",
            "14-17%",
            "21-24%",
            "Lean and visibly conditioned"
          ],
          [
            "Average",
            "18-24%",
            "25-31%",
            "Typical of the general adult population"
          ],
          [
            "Obese",
            "25%+",
            "32%+",
            "Associated with raised metabolic risk"
          ]
        ],
        "note": "These bands are a widely used fitness convention, not a medical standard, and published versions differ by a point or two. Women require substantially more essential fat than men for hormonal and reproductive function. Comparing a woman's percentage against male ranges is a common and misleading error."
      }
    },
    {
      "callout": "<strong>Extremely low body fat is not a health goal.</strong> Dropping below the essential range impairs hormone production, immune function, bone density and, in women, menstrual regularity. The very low figures quoted by physique competitors are held for days around a contest, not year-round.",
      "warn": true
    },
    {
      "h2": "How this compares with other methods",
      "id": "methods"
    },
    {
      "table": {
        "head": [
          "Method",
          "Accuracy",
          "Cost",
          "Practicality"
        ],
        "rows": [
          [
            "US Navy tape (this page)",
            "Moderate",
            "Free",
            "Excellent - a tape measure and two minutes"
          ],
          [
            "Bioelectrical impedance scales",
            "Low to moderate",
            "Low",
            "Easy, but very sensitive to hydration"
          ],
          [
            "Skinfold calipers",
            "Moderate, depends on the tester",
            "Low",
            "Good in trained hands, poor in untrained ones"
          ],
          [
            "DEXA scan",
            "High",
            "High",
            "Requires a clinic appointment"
          ],
          [
            "Hydrostatic weighing",
            "High",
            "High",
            "Rarely available outside research settings"
          ],
          [
            "Air displacement (Bod Pod)",
            "High",
            "High",
            "Limited availability"
          ]
        ],
        "note": "For tracking change over time, consistency beats absolute accuracy. A method that is consistently a few points off will still show your progress correctly."
      }
    },
    {
      "h2": "Fat mass, lean mass and why they matter",
      "id": "composition"
    },
    {
      "p": "Splitting your weight into fat mass and lean mass turns a vague goal into a specific one. Someone at 80 kg and 25% body fat carries 20 kg of fat and 60 kg of lean mass. Losing 5 kg is only a good outcome if most of it comes from the first number."
    },
    {
      "ul": [
        "<strong>Track lean mass, not just weight.</strong> If lean mass is falling during a diet, the deficit is too aggressive or protein is too low.",
        "<strong>Body recomposition is real</strong> for beginners and people returning after a layoff - fat can fall while muscle rises, leaving scale weight unchanged.",
        "<strong>Lean mass drives metabolic rate,</strong> so protecting it protects your ability to keep eating a reasonable amount of food.",
        "<strong>Resistance training plus adequate protein</strong> is the reliable way to keep lean mass while losing fat."
      ]
    },
    {
      "callout": "<strong>This is general information, not medical advice.</strong> Every formula here is a population-level estimate built from averages, and no calculator can account for your medical history, medication, body composition or individual circumstances. Talk to a doctor or a registered dietitian before making significant changes to your diet, exercise or weight."
    }
  ],
  "faq": [
    {
      "q": "How is body fat percentage calculated?",
      "a": "This calculator uses the US Navy circumference method, which estimates body fat from tape measurements and height. Men need neck and waist measurements; women need neck, waist and hips. The formula applies logarithms to those circumferences to produce a percentage."
    },
    {
      "q": "How accurate is the US Navy body fat method?",
      "a": "It is an estimate that can differ from a DEXA scan by several percentage points. It is more informative than BMI and roughly comparable to skinfold calipers. Its main weakness is sensitivity to tape placement, so consistent technique matters."
    },
    {
      "q": "What is a healthy body fat percentage?",
      "a": "For men, roughly 14 to 24 percent covers the fitness and average ranges; for women, roughly 21 to 31 percent. Women require more essential fat than men for hormonal function, so the ranges are genuinely different rather than being adjusted for convenience."
    },
    {
      "q": "Why do women have higher body fat than men?",
      "a": "Women carry more essential fat - around 10 to 13 percent compared with 2 to 5 percent in men - because of hormonal and reproductive requirements. This is a physiological difference, not a fitness difference, which is why the healthy ranges are set separately."
    },
    {
      "q": "How do I measure my waist correctly?",
      "a": "Men should measure at the navel at the end of a normal exhale. Women should measure at the narrowest point of the torso, usually just above the navel. Keep the tape snug but not compressing the skin, stand relaxed without sucking in, and take the average of three attempts."
    },
    {
      "q": "Is body fat percentage better than BMI?",
      "a": "For assessing an individual, yes. BMI cannot distinguish muscle from fat, so it misclassifies athletes and misses high body fat in people with low muscle mass. Body fat percentage measures the thing that actually matters, though it takes slightly more effort to obtain."
    },
    {
      "q": "How quickly can I lower my body fat percentage?",
      "a": "A rate of about 0.5 to 1 percent per month is realistic and sustainable while preserving muscle. Faster loss usually means losing lean tissue as well. Combining a moderate calorie deficit with resistance training and adequate protein is what keeps the loss weighted towards fat."
    },
    {
      "q": "Can body fat percentage be too low?",
      "a": "Yes. Below the essential fat range, hormone production, immune function and bone density are all impaired, and in women menstrual function is commonly disrupted. The very low percentages seen in physique competition are held briefly around a contest, not maintained."
    },
    {
      "q": "Why does my smart scale give a different number?",
      "a": "Bioelectrical impedance scales pass a small current through the body and infer composition from resistance, which makes them highly sensitive to hydration, recent food and even foot moisture. They can swing several points day to day. Use one method consistently rather than comparing across methods."
    }
  ],
  "related": [
    "health/bmi-calculator",
    "health/bmr-calculator",
    "health/calorie-calculator",
    "health/ideal-weight-calculator",
    "conversion/weight-converter",
    "health/water-intake",
    "time/age-calculator",
    "health/pregnancy-due-date-calculator"
  ]
};

export default content;
