// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { WEIGHT_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: WEIGHT_SOURCES,
  "h1": "Weight Converter",
  "intro": "Convert between metric and imperial weight units.",
  "title": "Weight Converter - kg, lb, g, oz, stone, ton",
  "ogTitle": "Weight Converter - Metric &amp; Imperial",
  "description": "Free weight and mass converter between kilograms, pounds, grams, ounces, stones and tonnes, with exact factors and a quick reference chart.",
  "keywords": "weight converter, kg to lbs, pounds to kg, grams to ounces, stone to kg, mass converter, metric imperial weight",
  "features": "Metric and imperial mass units, exact conversion factors, instant results",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Enter a value",
      "text": "Type the weight you want to convert."
    },
    {
      "name": "Choose the source unit",
      "text": "Select the unit your value is currently in."
    },
    {
      "name": "Read the conversions",
      "text": "Equivalents in the other units appear immediately."
    }
  ],
  "body": [
    {
      "h2": "Converting weight and mass",
      "id": "what"
    },
    {
      "lead": "As with length, weight conversion bridges a metric system scaled by powers of ten and an imperial system built on historical factors. The exact bridge here is <strong>1 pound = 0.45359237 kilograms</strong>, fixed by international agreement in 1959."
    },
    {
      "p": "Strictly speaking these units measure <em>mass</em>, not weight - weight is a force and depends on gravity. In everyday use the two are treated as interchangeable, and since we all live under roughly the same gravity, the distinction rarely matters outside physics."
    },
    {
      "takeaways": [
        "1 lb = 0.45359237 kg exactly; 1 kg ≈ 2.20462 lb.",
        "A stone is 14 pounds, still commonly used for body weight in the UK and Ireland.",
        "A metric tonne is 1,000 kg; a US short ton is 2,000 lb; a UK long ton is 2,240 lb.",
        "Ounces for weight (28.35 g) are not the same as fluid ounces, which measure volume.",
        "Troy ounces, used for precious metals, are heavier than ordinary ounces."
      ]
    },
    {
      "h2": "Metric units",
      "id": "metric"
    },
    {
      "table": {
        "head": [
          "Unit",
          "Symbol",
          "In grams",
          "Typical use"
        ],
        "num": [
          2
        ],
        "rows": [
          [
            "Milligram",
            "mg",
            "0.001",
            "Medication doses"
          ],
          [
            "Gram",
            "g",
            "1",
            "Cooking, small items"
          ],
          [
            "Kilogram",
            "kg",
            "1,000",
            "Body weight, groceries - the SI base unit"
          ],
          [
            "Tonne",
            "t",
            "1,000,000",
            "Vehicles, freight, bulk goods"
          ]
        ]
      }
    },
    {
      "h2": "Imperial and US customary units",
      "id": "imperial"
    },
    {
      "table": {
        "head": [
          "Unit",
          "Symbol",
          "In pounds",
          "In kilograms",
          "Typical use"
        ],
        "num": [
          2,
          3
        ],
        "rows": [
          [
            "Ounce",
            "oz",
            "0.0625",
            "0.02834952",
            "Cooking, postage"
          ],
          [
            "Pound",
            "lb",
            "1",
            "0.45359237",
            "Body weight, groceries"
          ],
          [
            "Stone",
            "st",
            "14",
            "6.35029318",
            "Body weight in the UK and Ireland"
          ],
          [
            "Short ton (US)",
            "ton",
            "2,000",
            "907.18474",
            "US freight"
          ],
          [
            "Long ton (UK)",
            "ton",
            "2,240",
            "1,016.0469",
            "Historic UK shipping"
          ]
        ]
      }
    },
    {
      "h2": "Common conversions",
      "id": "common"
    },
    {
      "table": {
        "head": [
          "From",
          "To",
          "Multiply by",
          "Example"
        ],
        "rows": [
          [
            "Kilograms",
            "Pounds",
            "2.20462",
            "70 kg = 154.3 lb"
          ],
          [
            "Pounds",
            "Kilograms",
            "0.453592",
            "150 lb = 68.0 kg"
          ],
          [
            "Grams",
            "Ounces",
            "0.035274",
            "500 g = 17.64 oz"
          ],
          [
            "Ounces",
            "Grams",
            "28.3495",
            "8 oz = 226.8 g"
          ],
          [
            "Stones",
            "Kilograms",
            "6.35029",
            "11 st = 69.9 kg"
          ],
          [
            "Kilograms",
            "Stones",
            "0.157473",
            "70 kg = 11.02 st"
          ],
          [
            "Tonnes",
            "Pounds",
            "2,204.62",
            "2 t = 4,409.2 lb"
          ]
        ]
      }
    },
    {
      "callout": "<strong>A shortcut for kg to pounds.</strong> Double the kilograms and add 10%. For 70 kg: double is 140, plus 14 gives 154 - against a true 154.3. It works because the true factor, 2.20462, is very close to 2.2."
    },
    {
      "h2": "Body weight reference chart",
      "id": "body-weight"
    },
    {
      "table": {
        "head": [
          "Kilograms",
          "Pounds",
          "Stone and pounds"
        ],
        "num": [
          0,
          1
        ],
        "rows": [
          [
            "50",
            "110.2",
            "7 st 12 lb"
          ],
          [
            "60",
            "132.3",
            "9 st 6 lb"
          ],
          [
            "70",
            "154.3",
            "11 st 0 lb"
          ],
          [
            "80",
            "176.4",
            "12 st 8 lb"
          ],
          [
            "90",
            "198.4",
            "14 st 2 lb"
          ],
          [
            "100",
            "220.5",
            "15 st 10 lb"
          ],
          [
            "110",
            "242.5",
            "17 st 5 lb"
          ]
        ],
        "note": "Stone-and-pound values are rounded to the nearest pound. To convert kg to stone yourself, divide by 6.35029."
      }
    },
    {
      "h2": "Cooking conversions",
      "id": "cooking"
    },
    {
      "p": "Recipe conversion causes more confusion than any other everyday weight problem, because American recipes measure by volume while most of the world measures by mass."
    },
    {
      "table": {
        "head": [
          "Ingredient",
          "1 US cup weighs",
          "Notes"
        ],
        "num": [
          1
        ],
        "rows": [
          [
            "Water",
            "236 g",
            "The reference case - 1 ml ≈ 1 g"
          ],
          [
            "Plain flour",
            "120-125 g",
            "Varies a lot with how it is scooped"
          ],
          [
            "Granulated sugar",
            "200 g",
            "Fairly consistent"
          ],
          [
            "Brown sugar, packed",
            "220 g",
            "Depends on packing"
          ],
          [
            "Butter",
            "227 g",
            "Two US sticks"
          ],
          [
            "Rolled oats",
            "90 g",
            "Very light for its volume"
          ]
        ],
        "note": "Cup weights differ by ingredient because they measure volume, not mass. This is why baking by weight is far more reliable than baking by cups."
      }
    },
    {
      "callout": "<strong>Ounces are not always ounces.</strong> An ounce of weight is 28.35 g. A US fluid ounce is a measure of volume, about 29.57 ml. A troy ounce, used for gold and silver, is 31.10 g - about 10% heavier than an ordinary ounce. Confusing them is a classic and occasionally expensive error.",
      "warn": true
    },
    {
      "h2": "Mass versus weight",
      "id": "mass-weight"
    },
    {
      "p": "Mass is the amount of matter in an object and does not change with location. Weight is the force gravity exerts on that mass, so it does."
    },
    {
      "ul": [
        "A 70 kg person has a mass of 70 kg everywhere in the universe.",
        "On Earth they weigh about 686 newtons.",
        "On the Moon, at roughly one sixth of Earth's gravity, they would weigh about 114 newtons - but still have a mass of 70 kg."
      ]
    },
    {
      "p": "In everyday language \"weight\" is used for mass, and bathroom scales are calibrated for Earth gravity, so the distinction only surfaces in physics problems and space travel."
    }
  ],
  "faq": [
    {
      "q": "How many pounds are in a kilogram?",
      "a": "About 2.20462 pounds. The exact relationship is defined the other way round: one pound is exactly 0.45359237 kilograms, set by the 1959 international yard and pound agreement."
    },
    {
      "q": "How do I convert kilograms to pounds in my head?",
      "a": "Double the kilograms and add 10 percent. For 70 kg, double is 140 and 10 percent of that is 14, giving 154 pounds against a true 154.3. The approximation works because 2.2 is very close to the true factor of 2.20462."
    },
    {
      "q": "How many kilograms are in a stone?",
      "a": "One stone is 14 pounds, which is about 6.35 kilograms. Stones remain in common use for body weight in the UK and Ireland but are rarely used elsewhere."
    },
    {
      "q": "What is the difference between an ounce and a fluid ounce?",
      "a": "An ounce measures weight and equals about 28.35 grams. A fluid ounce measures volume and equals about 29.57 milliliters in the US system. They are entirely different quantities that unfortunately share a name."
    },
    {
      "q": "What is a troy ounce?",
      "a": "A unit used for precious metals, equal to about 31.10 grams - roughly 10 percent heavier than an ordinary avoirdupois ounce. Gold and silver prices are always quoted per troy ounce, so mixing the two produces a significant error."
    },
    {
      "q": "Is a ton the same as a tonne?",
      "a": "No. A metric tonne is 1,000 kg. A US short ton is 2,000 pounds, about 907 kg. A UK long ton is 2,240 pounds, about 1,016 kg. All three are called \"ton\" in speech, so context matters."
    },
    {
      "q": "What is the difference between mass and weight?",
      "a": "Mass is the amount of matter in an object and never changes. Weight is the gravitational force on that mass, so it varies with location. A 70 kg person has the same mass on the Moon but weighs about a sixth as much. In everyday use the terms are treated as interchangeable."
    },
    {
      "q": "Why do cup measurements differ by ingredient?",
      "a": "Because a cup measures volume, not mass, and ingredients have different densities. A cup of flour is typically about 120 g while a cup of sugar is about 200 g, and flour varies with how it is scooped. This is exactly why baking by weight gives far more consistent results than baking by cups."
    }
  ],
  "related": [
    "conversion/length-converter",
    "conversion/temperature-converter",
    "health/bmi-calculator",
    "math/volume-calculator",
    "math/area-calculator",
    "math/scientific-calculator",
    "math/percentage-calculator",
    "generators/random-number"
  ]
};

export default content;
