// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { TEMPERATURE_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: TEMPERATURE_SOURCES,
  "h1": "Temperature Converter",
  "intro": "Convert between °C, °F, K and °R.",
  "title": "Temperature Converter - Celsius, Fahrenheit, Kelvin",
  "ogTitle": "Temperature Converter - Celsius, Fahrenheit, Kelvin",
  "description": "Free temperature converter between Celsius, Fahrenheit and Kelvin. Instant conversion with formulas, reference points and a quick comparison chart.",
  "keywords": "temperature converter, celsius to fahrenheit, fahrenheit to celsius, kelvin converter, C to F, F to C, temperature conversion",
  "features": "Celsius, Fahrenheit and Kelvin, live conversion in all directions",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Type into any field",
      "text": "Enter a temperature in Celsius, Fahrenheit or Kelvin."
    },
    {
      "name": "Read the others",
      "text": "The remaining scales update instantly as you type."
    }
  ],
  "body": [
    {
      "h2": "Three temperature scales",
      "id": "what"
    },
    {
      "lead": "Celsius, Fahrenheit and Kelvin measure the same physical quantity with different zero points and different sized degrees. Converting between them is simple arithmetic, but getting the order of operations right matters - a great many wrong answers come from adding 32 before multiplying rather than after."
    },
    {
      "table": {
        "head": [
          "Scale",
          "Zero point",
          "Water freezes",
          "Water boils",
          "Used mainly in"
        ],
        "rows": [
          [
            "Celsius (°C)",
            "Freezing point of water",
            "0°",
            "100°",
            "Most of the world"
          ],
          [
            "Fahrenheit (°F)",
            "A brine freezing mixture",
            "32°",
            "212°",
            "United States and a few others"
          ],
          [
            "Kelvin (K)",
            "Absolute zero",
            "273.15",
            "373.15",
            "Science and engineering"
          ]
        ],
        "note": "Kelvin takes no degree symbol - it is written 300 K, not 300 °K."
      }
    },
    {
      "takeaways": [
        "°F = (°C × 9/5) + 32 - multiply first, then add.",
        "°C = (°F - 32) × 5/9 - subtract first, then multiply.",
        "K = °C + 273.15, and Kelvin has no degree symbol.",
        "-40 is the one temperature where Celsius and Fahrenheit agree.",
        "A quick mental estimate: double the Celsius value and add 30."
      ]
    },
    {
      "h2": "Conversion formulas",
      "id": "formulas"
    },
    {
      "h3": "Celsius to Fahrenheit"
    },
    {
      "formula": "°F = (°C × 9/5) + 32",
      "where": [
        "Or equivalently: °F = (°C × 1.8) + 32"
      ]
    },
    {
      "h3": "Fahrenheit to Celsius"
    },
    {
      "formula": "°C = (°F - 32) × 5/9",
      "where": [
        "Subtract 32 first - this is the step most often got wrong"
      ]
    },
    {
      "h3": "Celsius and Kelvin"
    },
    {
      "formula": "K = °C + 273.15&nbsp;&nbsp;&nbsp;&nbsp;°C = K - 273.15"
    },
    {
      "h3": "Fahrenheit and Kelvin"
    },
    {
      "formula": "K = (°F - 32) × 5/9 + 273.15"
    },
    {
      "h2": "Worked examples",
      "id": "examples"
    },
    {
      "ul": [
        "<strong>25°C to Fahrenheit:</strong> (25 × 1.8) + 32 = 45 + 32 = <strong>77°F</strong>",
        "<strong>98.6°F to Celsius:</strong> (98.6 - 32) × 5/9 = 66.6 × 0.5556 = <strong>37°C</strong>",
        "<strong>25°C to Kelvin:</strong> 25 + 273.15 = <strong>298.15 K</strong>"
      ]
    },
    {
      "callout": "<strong>A mental shortcut that is close enough for weather.</strong> Double the Celsius figure and add 30. For 20°C that gives 70°F against a true 68°F; for 30°C it gives 90°F against 86°F. The error grows at higher temperatures, but for deciding what to wear it is entirely adequate."
    },
    {
      "h2": "Quick comparison chart",
      "id": "chart"
    },
    {
      "table": {
        "head": [
          "Celsius",
          "Fahrenheit",
          "Kelvin",
          "Reference point"
        ],
        "num": [
          0,
          1,
          2
        ],
        "rows": [
          [
            "-273.15",
            "-459.67",
            "0",
            "Absolute zero"
          ],
          [
            "-40",
            "-40",
            "233.15",
            "The scales cross here"
          ],
          [
            "-17.78",
            "0",
            "255.37",
            "Zero Fahrenheit; freezer setting, usually rounded to -18°C"
          ],
          [
            "0",
            "32",
            "273.15",
            "Water freezes"
          ],
          [
            "10",
            "50",
            "283.15",
            "Cool day"
          ],
          [
            "20",
            "68",
            "293.15",
            "Room temperature"
          ],
          [
            "25",
            "77",
            "298.15",
            "Warm day"
          ],
          [
            "30",
            "86",
            "303.15",
            "Hot day"
          ],
          [
            "37",
            "98.6",
            "310.15",
            "Human body temperature"
          ],
          [
            "40",
            "104",
            "313.15",
            "Heatwave; also a fever"
          ],
          [
            "100",
            "212",
            "373.15",
            "Water boils at sea level"
          ],
          [
            "180",
            "356",
            "453.15",
            "Common baking temperature"
          ]
        ]
      }
    },
    {
      "h2": "Why -40 is the same in both scales",
      "id": "minus-forty"
    },
    {
      "p": "Setting the two scales equal and solving:"
    },
    {
      "ul": [
        "x = (x × 9/5) + 32",
        "x - 1.8x = 32",
        "-0.8x = 32",
        "x = <strong>-40</strong>"
      ]
    },
    {
      "p": "Because the Fahrenheit degree is smaller but its zero sits lower, the two lines cross exactly once - at -40. It is the only temperature you can quote without specifying the scale."
    },
    {
      "h2": "Absolute zero and the Kelvin scale",
      "id": "kelvin"
    },
    {
      "p": "Kelvin starts at absolute zero, the point at which particles have minimum possible thermal motion. Because it has no negative values, it is the scale used wherever temperature appears in a physical formula - gas laws, thermodynamics, blackbody radiation."
    },
    {
      "ul": [
        "A Kelvin and a Celsius degree are the same size, so temperature <em>differences</em> are numerically identical in both.",
        "Kelvin is written without a degree symbol: 300 K.",
        "Absolute zero is 0 K, -273.15°C or -459.67°F, and has never been reached. Nothing can be colder, so the converter shows a notice instead of a result for any lower value.",
        "The Rankine scale does the same job for Fahrenheit degrees, but is rarely encountered outside some US engineering fields."
      ]
    },
    {
      "h2": "Everyday reference points",
      "id": "reference"
    },
    {
      "ul": [
        "<strong>Normal body temperature</strong> is about 37°C / 98.6°F, though healthy readings range roughly 36.1-37.2°C.",
        "<strong>Fever</strong> is generally taken as above 38°C / 100.4°F.",
        "<strong>Comfortable room temperature</strong> is around 20-22°C / 68-72°F.",
        "<strong>Refrigerators</strong> should sit at or below 40°F (4°C), as the US FDA puts it, freezers at about -18°C / 0°F (0°F is exactly -17.78°C).",
        "<strong>Baking</strong> commonly runs 180-200°C, about 350-400°F (exactly 356-392°F).",
        "<strong>Water boils at 100°C at sea level,</strong> but lower as altitude increases - around 93°C at 2,000 m."
      ]
    }
  ],
  "faq": [
    {
      "q": "How do I convert Celsius to Fahrenheit?",
      "a": "Multiply the Celsius value by 9/5 (or 1.8) and then add 32. For example, 25°C becomes (25 × 1.8) + 32 = 77°F. The multiplication must come before the addition."
    },
    {
      "q": "How do I convert Fahrenheit to Celsius?",
      "a": "Subtract 32 first, then multiply by 5/9. So 98.6°F becomes (98.6 - 32) × 5/9 = 37°C. Subtracting before multiplying is the step most often got wrong."
    },
    {
      "q": "What is the quickest way to estimate Celsius to Fahrenheit in my head?",
      "a": "Double the Celsius value and add 30. For 20°C that gives 70°F against a true 68°F, and for 30°C it gives 90°F against 86°F. It is accurate enough for weather, though the error grows at higher temperatures."
    },
    {
      "q": "At what temperature are Celsius and Fahrenheit the same?",
      "a": "At -40. Setting the two scales equal and solving gives x = -40, so -40°C is exactly -40°F. It is the only temperature that reads the same on both scales."
    },
    {
      "q": "What is Kelvin used for?",
      "a": "Kelvin is the scientific temperature scale, starting at absolute zero so it never goes negative. That makes it the scale used in physical formulas such as the gas laws and thermodynamics, where a true zero point is required."
    },
    {
      "q": "Why does Kelvin not use a degree symbol?",
      "a": "Because the international units conference (CGPM) renamed the unit in 1967: it had been the degree Kelvin (°K) and became the kelvin, symbol K. The correct form is 300 K, not 300 °K."
    },
    {
      "q": "What is absolute zero?",
      "a": "The theoretical point of minimum thermal motion, equal to 0 K, -273.15°C or -459.67°F. It has never actually been reached, though laboratories have come within billionths of a degree of it."
    },
    {
      "q": "Is a temperature difference the same in Celsius and Kelvin?",
      "a": "Yes. A Kelvin and a Celsius degree are the same size, so a rise of 5°C is also a rise of 5 K. Only the zero points differ, which is why the conversion is a simple addition of 273.15."
    },
    {
      "q": "Why does water boil below 100°C at altitude?",
      "a": "Because boiling occurs when vapor pressure equals atmospheric pressure, and atmospheric pressure falls with altitude. At around 2,000 meters water boils near 93°C, which is why high-altitude cooking takes longer and recipes need adjusting."
    }
  ],
  "related": [
    "conversion/length-converter",
    "conversion/weight-converter",
    "math/scientific-calculator",
    "math/percentage-calculator",
    "math/area-calculator",
    "math/volume-calculator",
    "physics/speed-distance-time",
    "generators/random-number"
  ]
};

export default content;
