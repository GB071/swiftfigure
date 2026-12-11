// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { SPEED_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: SPEED_SOURCES,
  "h1": "Speed, Distance & Time Calculator",
  "intro": "Enter any two values to find the third. v = d / t.",
  "title": "Speed Distance Time Calculator - Solve for Any One",
  "ogTitle": "Speed, Distance &amp; Time Calculator",
  "description": "Free speed, distance and time calculator. Enter any two values to find the third, with unit conversion, pace charts and worked examples.",
  "keywords": "speed distance time calculator, average speed calculator, travel time calculator, distance formula, journey time",
  "features": "Solve for speed distance or time, multiple units",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Enter any two values",
      "text": "Provide two of speed, distance and time."
    },
    {
      "name": "Choose your units",
      "text": "Select the units for each value."
    },
    {
      "name": "Read the third",
      "text": "The calculator solves for the remaining quantity instantly."
    }
  ],
  "body": [
    {
      "h2": "The speed, distance and time relationship",
      "id": "what"
    },
    {
      "lead": "Speed, distance and time are locked together by one relationship. Know any two and the third follows. It is the same equation rearranged three ways, and it underlies everything from journey planning to running pace."
    },
    {
      "formula": "Speed = Distance ÷ Time<br><br>Distance = Speed × Time<br><br>Time = Distance ÷ Speed"
    },
    {
      "p": "The only real difficulty is unit consistency. If speed is in kilometers per hour, distance must be in kilometers and time in hours. Mixing minutes into an hours-based calculation is the most common source of wrong answers."
    },
    {
      "takeaways": [
        "One relationship, three rearrangements - know two values to get the third.",
        "Units must be consistent: km/h with km and hours, m/s with meters and seconds.",
        "To convert km/h to m/s, divide by 3.6.",
        "Average speed over a journey is total distance ÷ total time, not the average of the speeds.",
        "Pace is the inverse of speed - minutes per kilometer rather than kilometers per hour."
      ]
    },
    {
      "h2": "Worked examples",
      "id": "examples"
    },
    {
      "h3": "Finding speed"
    },
    {
      "ul": [
        "A car travels 240 km in 3 hours: speed = 240 ÷ 3 = <strong>80 km/h</strong>"
      ]
    },
    {
      "h3": "Finding distance"
    },
    {
      "ul": [
        "Cycling at 25 km/h for 90 minutes (1.5 h): distance = 25 × 1.5 = <strong>37.5 km</strong>"
      ]
    },
    {
      "h3": "Finding time"
    },
    {
      "ul": [
        "Driving 450 km at 90 km/h: time = 450 ÷ 90 = <strong>5 hours</strong>"
      ]
    },
    {
      "callout": "<strong>Convert minutes before you divide.</strong> Ninety minutes is 1.5 hours, not 1.30. Entering 1.30 into an hours-based calculation gives an answer that is about 13% wrong. Divide minutes by 60 to get decimal hours.",
      "warn": true
    },
    {
      "h2": "Speed unit conversions",
      "id": "units"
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
            "km/h",
            "m/s",
            "0.277778 (÷ 3.6)",
            "90 km/h = 25 m/s"
          ],
          [
            "m/s",
            "km/h",
            "3.6",
            "10 m/s = 36 km/h"
          ],
          [
            "km/h",
            "mph",
            "0.621371",
            "100 km/h = 62.1 mph"
          ],
          [
            "mph",
            "km/h",
            "1.609344",
            "60 mph = 96.6 km/h"
          ],
          [
            "knots",
            "km/h",
            "1.852",
            "20 kn = 37.0 km/h"
          ],
          [
            "mph",
            "m/s",
            "0.44704",
            "60 mph = 26.8 m/s"
          ]
        ],
        "note": "A knot is one nautical mile per hour, used in aviation and shipping."
      }
    },
    {
      "callout": "<strong>The divide-by-3.6 trick.</strong> To convert km/h to m/s, divide by 3.6. It works because there are 3,600 seconds in an hour and 1,000 meters in a kilometer, and 3,600 ÷ 1,000 = 3.6. So 108 km/h is exactly 30 m/s."
    },
    {
      "h2": "Why average speed is not the average of speeds",
      "id": "average"
    },
    {
      "p": "This catches almost everyone. Drive 60 km at 60 km/h, then 60 km at 120 km/h. The average speed is not 90 km/h."
    },
    {
      "ul": [
        "First leg: 60 ÷ 60 = 1 hour",
        "Second leg: 60 ÷ 120 = 0.5 hours",
        "Total: 120 km in 1.5 hours",
        "Average speed = 120 ÷ 1.5 = <strong>80 km/h</strong>"
      ]
    },
    {
      "p": "The slower leg takes longer, so it carries more weight in the average. Average speed is always total distance divided by total time - never the arithmetic mean of the individual speeds."
    },
    {
      "h2": "Running and cycling pace",
      "id": "pace"
    },
    {
      "p": "Runners think in pace - minutes per kilometer or mile - which is simply the inverse of speed."
    },
    {
      "formula": "Pace (min/km) = 60 ÷ Speed (km/h)<br><br>Speed (km/h) = 60 ÷ Pace (min/km)"
    },
    {
      "table": {
        "head": [
          "Pace (min/km)",
          "Speed (km/h)",
          "5 km time",
          "10 km time",
          "Marathon time"
        ],
        "rows": [
          [
            "4:00",
            "15.0",
            "20:00",
            "40:00",
            "2:48:47"
          ],
          [
            "5:00",
            "12.0",
            "25:00",
            "50:00",
            "3:30:59"
          ],
          [
            "6:00",
            "10.0",
            "30:00",
            "1:00:00",
            "4:13:10"
          ],
          [
            "7:00",
            "8.6",
            "35:00",
            "1:10:00",
            "4:55:22"
          ],
          [
            "8:00",
            "7.5",
            "40:00",
            "1:20:00",
            "5:37:34"
          ]
        ],
        "note": "A marathon is 42.195 km. Times assume the pace is held exactly for the whole distance and are rounded to the nearest second."
      }
    },
    {
      "h2": "Practical uses",
      "id": "uses"
    },
    {
      "ul": [
        "<strong>Journey planning</strong> - estimating arrival times from route distance.",
        "<strong>Running and cycling</strong> - converting between target pace and finish time.",
        "<strong>Aviation and sailing,</strong> where knots and nautical miles are standard.",
        "<strong>Physics problems</strong> involving uniform motion.",
        "<strong>Logistics,</strong> for delivery scheduling and driver hours.",
        "<strong>Stopping distances,</strong> where the relationship between speed and reaction distance matters."
      ]
    },
    {
      "p": "Remember that real journeys include stops, traffic and speed limits. A calculated time is a lower bound, not a prediction, so allow extra time for a long drive."
    }
  ],
  "faq": [
    {
      "q": "What is the formula for speed?",
      "a": "Speed equals distance divided by time. Rearranged, distance equals speed times time, and time equals distance divided by speed. All three are the same relationship written differently, so knowing any two values gives you the third."
    },
    {
      "q": "How do I convert km/h to m/s?",
      "a": "Divide by 3.6. So 90 km/h is 25 m/s. The factor comes from there being 3,600 seconds in an hour and 1,000 meters in a kilometer. To go the other way, multiply m/s by 3.6."
    },
    {
      "q": "How do I calculate average speed?",
      "a": "Divide the total distance by the total time. Do not average the individual speeds - that gives the wrong answer, because slower legs take longer and therefore count for more. Traveling 60 km at 60 km/h then 60 km at 120 km/h averages 80 km/h, not 90."
    },
    {
      "q": "How do I convert minutes to hours for these calculations?",
      "a": "Divide the minutes by 60. Ninety minutes is 1.5 hours, and 45 minutes is 0.75 hours. Entering 1.30 for an hour and a half is a common error that makes the answer about 13 percent wrong."
    },
    {
      "q": "What is pace and how does it relate to speed?",
      "a": "Pace is the inverse of speed, expressed as time per unit distance rather than distance per unit time. Convert between them with 60 divided by the other value: a pace of 5 minutes per kilometer is a speed of 12 km/h."
    },
    {
      "q": "What is a knot?",
      "a": "One nautical mile per hour, equal to 1.852 km/h. It is the standard speed unit in aviation and shipping, because a nautical mile (defined as exactly 1,852 m) is close to one minute of latitude, which makes navigation arithmetic simpler. The calculator itself works in km/h, mph and m/s."
    },
    {
      "q": "How long will my journey actually take?",
      "a": "The calculated time assumes constant speed with no stops, so treat it as a minimum. For a long drive, allow extra time for traffic, junctions and breaks."
    },
    {
      "q": "How do I calculate marathon finish time from pace?",
      "a": "Multiply your pace in minutes per kilometer by 42.195. At 5 minutes per kilometer that is about 3 hours 31 minutes. The pace table above lists common finish times for standard race distances."
    }
  ],
  "related": [
    "conversion/length-converter",
    "conversion/temperature-converter",
    "math/scientific-calculator",
    "math/percentage-calculator",
    "time/date-calculator",
    "math/area-calculator",
    "math/volume-calculator",
    "generators/random-number"
  ]
};

export default content;
