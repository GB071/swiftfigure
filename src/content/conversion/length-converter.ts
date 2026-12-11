// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { LENGTH_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: LENGTH_SOURCES,
  "h1": "Length Converter",
  "intro": "Convert between metric and imperial length units.",
  "title": "Length Converter - m, cm, km, ft, in, mi, yd",
  "ogTitle": "Length Converter - Metric &amp; Imperial",
  "description": "Free length and distance converter between meters, centimeters, kilometers, feet, inches, yards and miles, with exact conversion factors.",
  "keywords": "length converter, distance converter, cm to inches, feet to meters, feet to metres, km to miles, metric to imperial, unit converter",
  "features": "Metric and imperial length units, exact conversion factors, instant results",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Enter a value",
      "text": "Type the length you want to convert."
    },
    {
      "name": "Choose the source unit",
      "text": "Select the unit your value is currently in."
    },
    {
      "name": "Read the conversions",
      "text": "The equivalent in every other supported unit appears instantly."
    }
  ],
  "body": [
    {
      "h2": "Converting length and distance",
      "id": "what"
    },
    {
      "lead": "Two systems dominate length measurement: the metric system, built on the meter and scaled by powers of ten, and the imperial or US customary system, built on the inch and scaled by a collection of historical factors. Converting between them is straightforward arithmetic once you know the bridge."
    },
    {
      "p": "The bridge is exact by definition: <strong>1 inch = 2.54 centimeters</strong>. Since 1959 this has been an agreed definition rather than a measurement, which means every metric-to-imperial length conversion is exact rather than approximate."
    },
    {
      "takeaways": [
        "1 inch = 2.54 cm exactly, by international agreement.",
        "Metric units scale by powers of ten, which makes conversion within the system trivial.",
        "Imperial units use mixed factors: 12 inches to a foot, 3 feet to a yard, 1,760 yards to a mile.",
        "1 mile = 1.609344 km exactly; 1 km ≈ 0.621371 miles.",
        "A nautical mile is a different unit again - 1,852 m exactly."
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
          "In meters",
          "Typical use"
        ],
        "num": [
          2
        ],
        "rows": [
          [
            "Millimeter",
            "mm",
            "0.001",
            "Engineering drawings, rainfall"
          ],
          [
            "Centimeter",
            "cm",
            "0.01",
            "Height, clothing, everyday measurement"
          ],
          [
            "Meter",
            "m",
            "1",
            "The SI base unit"
          ],
          [
            "Kilometer",
            "km",
            "1,000",
            "Road distances"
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
          "In inches",
          "In meters",
          "Typical use"
        ],
        "num": [
          2,
          3
        ],
        "rows": [
          [
            "Inch",
            "in",
            "1",
            "0.0254",
            "Screen sizes, small dimensions"
          ],
          [
            "Foot",
            "ft",
            "12",
            "0.3048",
            "Height, room dimensions"
          ],
          [
            "Yard",
            "yd",
            "36",
            "0.9144",
            "Fabric, sports fields"
          ],
          [
            "Mile",
            "mi",
            "63,360",
            "1,609.344",
            "Road distances"
          ]
        ],
        "note": "All four values are exact, following from the 1959 definition of the inch as 2.54 cm."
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
            "Inches",
            "Centimeters",
            "2.54",
            "10 in = 25.4 cm"
          ],
          [
            "Centimeters",
            "Inches",
            "0.393701",
            "30 cm = 11.81 in"
          ],
          [
            "Feet",
            "Meters",
            "0.3048",
            "6 ft = 1.8288 m"
          ],
          [
            "Meters",
            "Feet",
            "3.28084",
            "2 m = 6.56 ft"
          ],
          [
            "Miles",
            "Kilometers",
            "1.609344",
            "10 mi = 16.09 km"
          ],
          [
            "Kilometers",
            "Miles",
            "0.621371",
            "10 km = 6.21 mi"
          ],
          [
            "Yards",
            "Meters",
            "0.9144",
            "100 yd = 91.44 m"
          ],
          [
            "Meters",
            "Yards",
            "1.09361",
            "100 m = 109.36 yd"
          ]
        ]
      }
    },
    {
      "callout": "<strong>Two conversions worth memorizing.</strong> A meter is a bit over three feet, and 5 miles is almost exactly 8 kilometers. That second one is remarkably handy: 50 mph is about 80 km/h, and a 10 km run is a little over 6 miles."
    },
    {
      "h2": "Height conversion reference",
      "id": "height"
    },
    {
      "table": {
        "head": [
          "Feet and inches",
          "Total inches",
          "Centimeters"
        ],
        "num": [
          1,
          2
        ],
        "rows": [
          [
            "5' 0\"",
            "60",
            "152.4"
          ],
          [
            "5' 2\"",
            "62",
            "157.5"
          ],
          [
            "5' 4\"",
            "64",
            "162.6"
          ],
          [
            "5' 6\"",
            "66",
            "167.6"
          ],
          [
            "5' 8\"",
            "68",
            "172.7"
          ],
          [
            "5' 10\"",
            "70",
            "177.8"
          ],
          [
            "6' 0\"",
            "72",
            "182.9"
          ],
          [
            "6' 2\"",
            "74",
            "188.0"
          ]
        ],
        "note": "To convert a height yourself: multiply feet by 12, add the inches, then multiply by 2.54."
      }
    },
    {
      "h2": "Other length units you may meet",
      "id": "other"
    },
    {
      "ul": [
        "<strong>Nautical mile</strong> - 1,852 m exactly, used in aviation and shipping. It was originally one minute of latitude.",
        "<strong>Micron (micrometer)</strong> - one millionth of a meter, used for filtration and machining tolerances.",
        "<strong>Nanometer</strong> - one billionth of a meter, used for wavelengths and semiconductors.",
        "<strong>Light-year</strong> - the distance light travels in a year, about 9.46 trillion km.",
        "<strong>Astronomical unit</strong> - roughly the average Earth-Sun distance, fixed since 2012 at exactly 149,597,870,700 m (about 149.6 million km).",
        "<strong>Hand</strong> - 4 inches, still standard for measuring horses."
      ]
    },
    {
      "h2": "A note on the meter itself",
      "id": "definition"
    },
    {
      "p": "The meter was originally defined as one ten-millionth of the distance from the equator to the North Pole. It later became the length of a platinum-iridium bar kept in France, and since 1983 it has been defined by the speed of light: the distance light travels in a vacuum in 1/299,792,458 of a second."
    },
    {
      "p": "That progression - from a geographic measurement, to a physical object, to a physical constant - is why modern conversions between metric and imperial units are exact. Both systems are now defined in terms of the same underlying standard."
    }
  ],
  "faq": [
    {
      "q": "How many centimeters are in an inch?",
      "a": "Exactly 2.54. This has been the international definition since 1959, so it is an exact figure rather than a rounded measurement, which makes every metric-to-imperial length conversion exact."
    },
    {
      "q": "How do I convert feet to meters?",
      "a": "Multiply by 0.3048. Six feet is 6 × 0.3048 = 1.8288 meters. To go the other way, multiply meters by 3.28084."
    },
    {
      "q": "How many kilometers are in a mile?",
      "a": "Exactly 1.609344 km. A useful approximation is that 5 miles is almost exactly 8 kilometers, which makes mental conversion of speeds and distances easy - 50 mph is about 80 km/h."
    },
    {
      "q": "How do I convert my height to centimeters?",
      "a": "Multiply the feet by 12, add the inches to get total inches, then multiply by 2.54. Someone 5 feet 9 inches tall is (5 × 12) + 9 = 69 inches, which is 69 × 2.54 = 175.3 cm."
    },
    {
      "q": "What is the difference between a mile and a nautical mile?",
      "a": "A statute mile is 1,609.344 meters; a nautical mile is 1,852 meters, about 15 percent longer. The nautical mile was defined as one minute of latitude, which is why it remains standard in aviation and shipping."
    },
    {
      "q": "Why is the inch defined as exactly 2.54 cm?",
      "a": "Before 1959 the inch differed very slightly between countries. The international yard and pound agreement standardized it at exactly 2.54 cm to eliminate those discrepancies, which is why the conversion is exact rather than approximate."
    },
    {
      "q": "Which countries do not use the metric system?",
      "a": "The United States is the only large economy that has not adopted metric for everyday use. Liberia and Myanmar are usually also named, though both have been moving towards metric. The UK uses a mix, with road distances in miles and most other measures metric."
    },
    {
      "q": "How is the meter defined today?",
      "a": "As the distance light travels in a vacuum in 1/299,792,458 of a second. Defining it by a physical constant rather than an object means the standard can be reproduced anywhere without reference to a master artifact."
    }
  ],
  "related": [
    "conversion/weight-converter",
    "conversion/temperature-converter",
    "math/area-calculator",
    "math/volume-calculator",
    "physics/speed-distance-time",
    "math/scientific-calculator",
    "math/percentage-calculator",
    "generators/random-number"
  ]
};

export default content;
