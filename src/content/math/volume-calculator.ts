// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Volume Calculator",
  "intro": "Calculate volume of common 3D shapes.",
  "title": "Volume Calculator - Cube, Sphere, Cylinder &amp; Cone",
  "ogTitle": "Volume Calculator - Cube, Sphere, Cylinder",
  "description": "Free volume calculator for cubes, boxes, spheres, cylinders, cones and pyramids, with every formula explained and a guide to liters and cubic units.",
  "keywords": "volume calculator, volume of a cylinder, volume of a sphere, cubic meters, cubic metres, tank volume calculator, capacity calculator",
  "features": "Cube, box, sphere, cylinder, cone and pyramid, instant results, formula shown for each shape",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Choose a shape",
      "text": "Select the solid you need from the list."
    },
    {
      "name": "Enter the dimensions",
      "text": "Type the measurements the formula requires, all in the same unit."
    },
    {
      "name": "Read the volume",
      "text": "The result appears immediately in cubic units."
    }
  ],
  "body": [
    {
      "h2": "What is volume?",
      "id": "what"
    },
    {
      "lead": "Volume is the amount of three-dimensional space a solid occupies, measured in cubic units. Where area asks how many unit squares fit inside a flat shape, volume asks how many unit cubes fit inside a solid one."
    },
    {
      "p": "Most volume formulas follow a single pattern: <strong>volume = base area × height</strong>. That covers cubes, boxes, cylinders and prisms directly. Cones and pyramids are exactly one third of the prism that encloses them, and the sphere is the one genuinely distinctive case."
    },
    {
      "takeaways": [
        "Volume is in cubic units - always cube whichever length unit you used.",
        "Prisms and cylinders: volume = base area × height.",
        "Cones and pyramids are exactly one third of the equivalent prism.",
        "1 m³ = 1,000 liters, and 1 liter = 1,000 cm³.",
        "Doubling every dimension multiplies volume by eight."
      ]
    },
    {
      "h2": "Volume formulas",
      "id": "formulas"
    },
    {
      "table": {
        "head": [
          "Solid",
          "Formula",
          "What you need"
        ],
        "rows": [
          [
            "Cube",
            "V = s³",
            "Side length"
          ],
          [
            "Rectangular box",
            "V = l × w × h",
            "Length, width and height"
          ],
          [
            "Cylinder",
            "V = π × r² × h",
            "Radius and height"
          ],
          [
            "Sphere",
            "V = (4/3) × π × r³",
            "Radius"
          ],
          [
            "Cone",
            "V = (1/3) × π × r² × h",
            "Radius and height"
          ],
          [
            "Pyramid (any base)",
            "V = (1/3) × base area × h",
            "Base area and height (a square base of side b has area b²)"
          ],
          [
            "Triangular prism",
            "V = ½ × b × h<sub>t</sub> × length",
            "Triangle base, triangle height, prism length"
          ],
          [
            "Capsule",
            "V = πr²h + (4/3)πr³",
            "Radius and cylinder length"
          ]
        ]
      }
    },
    {
      "h2": "Worked examples",
      "id": "examples"
    },
    {
      "ul": [
        "<strong>Box</strong> 2 m × 3 m × 1.5 m: V = <strong>9 m³</strong> = 9,000 liters",
        "<strong>Cylinder</strong> radius 0.5 m, height 2 m: V = π × 0.25 × 2 ≈ <strong>1.571 m³</strong> ≈ 1,571 liters",
        "<strong>Sphere</strong> radius 3 m: V = (4/3) × π × 27 ≈ <strong>113.10 m³</strong>",
        "<strong>Cone</strong> radius 2 m, height 6 m: V = (1/3) × π × 4 × 6 ≈ <strong>25.13 m³</strong>",
        "<strong>Pyramid</strong> with a 4 m square base (base area 16 m²), height 6 m: V = (1/3) × 16 × 6 = <strong>32 m³</strong>. Enter the base area, not the side, in the calculator."
      ]
    },
    {
      "callout": "<strong>Why a cone is exactly one third of a cylinder.</strong> Fill a cone with water and pour it into a cylinder of the same radius and height, and you will need exactly three cones to fill it. The same one-third relationship holds between any pyramid and the prism with the same base and height."
    },
    {
      "h2": "Volume and capacity units",
      "id": "units"
    },
    {
      "table": {
        "head": [
          "Unit",
          "In cubic meters",
          "In liters",
          "Note"
        ],
        "num": [
          1,
          2
        ],
        "rows": [
          [
            "1 cm³",
            "0.000001",
            "0.001",
            "Also called 1 milliliter"
          ],
          [
            "1 liter",
            "0.001",
            "1",
            "1,000 cm³, or a 10 cm cube"
          ],
          [
            "1 m³",
            "1",
            "1,000",
            "Also called a kiloliter"
          ],
          [
            "1 ft³",
            "0.0283168",
            "28.3168",
            ""
          ],
          [
            "1 US gallon",
            "0.00378541",
            "3.78541",
            ""
          ],
          [
            "1 UK gallon",
            "0.00454609",
            "4.54609",
            "About 20% larger than a US gallon"
          ]
        ],
        "note": "Cubic conversions are the length factor cubed. From meters to centimeters the factor is 100³ = 1,000,000, not 100."
      }
    },
    {
      "callout": "<strong>US and UK gallons are not the same.</strong> A UK imperial gallon is about 4.546 liters while a US gallon is about 3.785 - about 17% smaller (or, the other way round, the UK gallon is about 20% larger). Recipes, fuel economy figures and tank capacities all suffer from this, so always check which gallon is meant.",
      "warn": true
    },
    {
      "h2": "Volume scales as the cube",
      "id": "scaling"
    },
    {
      "p": "Doubling every dimension multiplies volume by eight, because all three dimensions increase."
    },
    {
      "table": {
        "head": [
          "Cube side",
          "Volume",
          "Relative to the first"
        ],
        "num": [
          1,
          2
        ],
        "rows": [
          [
            "1 m",
            "1 m³",
            "1×"
          ],
          [
            "2 m",
            "8 m³",
            "8×"
          ],
          [
            "3 m",
            "27 m³",
            "27×"
          ],
          [
            "4 m",
            "64 m³",
            "64×"
          ]
        ],
        "note": "This is why a modest increase in the dimensions of a tank, a room or a package changes its capacity far more than intuition suggests."
      }
    },
    {
      "h2": "Practical uses",
      "id": "uses"
    },
    {
      "ul": [
        "<strong>Water tanks and pools</strong> - capacity in liters from physical dimensions.",
        "<strong>Concrete and aggregate</strong> - ordered in cubic meters or cubic yards.",
        "<strong>Shipping and freight,</strong> where volumetric weight often decides the price rather than actual weight.",
        "<strong>Aquariums,</strong> where volume determines stocking levels and heater sizing.",
        "<strong>HVAC sizing,</strong> which depends on room volume rather than floor area.",
        "<strong>Packaging design</strong> and fill-volume calculations."
      ]
    },
    {
      "p": "For flat measurements use the <a href=\"/math/area-calculator\">area calculator</a>; for converting the resulting dimensions between systems, the <a href=\"/conversion/length-converter\">length converter</a>."
    }
  ],
  "faq": [
    {
      "q": "How do I calculate the volume of a cylinder?",
      "a": "Multiply pi by the radius squared, then by the height: V = πr²h. A cylinder with a 0.5 meter radius and 2 meter height holds π × 0.25 × 2, about 1.571 cubic meters or 1,571 liters."
    },
    {
      "q": "What is the volume formula for a sphere?",
      "a": "V = (4/3) × π × r³. A sphere of radius 3 meters has a volume of (4/3) × π × 27, about 113.10 cubic meters. Note the radius is cubed, so volume grows very quickly with size."
    },
    {
      "q": "How many liters are in a cubic meter?",
      "a": "Exactly 1,000. A cubic meter is also called a kiloliter. Working the other way, one liter is 1,000 cubic centimeters, which is a cube 10 cm on each side."
    },
    {
      "q": "Why is a cone one third of a cylinder?",
      "a": "It is a geometric fact you can verify physically: filling a cone with water and pouring it into a cylinder of the same radius and height takes exactly three cones. The same one-third relationship holds between any pyramid and its equivalent prism."
    },
    {
      "q": "How do I work out the capacity of a water tank?",
      "a": "Calculate the internal volume using the formula for its shape, then convert to liters by multiplying cubic meters by 1,000. For a rectangular tank, that is length times width times depth, all in meters. Use internal dimensions, not external ones."
    },
    {
      "q": "How do I convert cubic meters to cubic feet?",
      "a": "Multiply by 35.3147, which is 3.28084 cubed. Cubic conversion factors are the length factor cubed, which is why they look so much larger than the linear equivalents."
    },
    {
      "q": "Is a US gallon the same as a UK gallon?",
      "a": "No. A US gallon is about 3.785 liters and a UK imperial gallon is about 4.546 liters, roughly 20 percent larger. This affects fuel economy figures, recipes and tank capacities, so always confirm which is meant."
    },
    {
      "q": "Why does volume increase so fast when I scale a shape up?",
      "a": "Because all three dimensions grow at once. Doubling the side of a cube multiplies its volume by eight, and tripling it multiplies volume by twenty-seven. This is why a slightly larger container holds far more than it appears to."
    }
  ],
  "related": [
    "math/area-calculator",
    "conversion/length-converter",
    "conversion/weight-converter",
    "math/scientific-calculator",
    "math/percentage-calculator",
    "conversion/temperature-converter",
    "physics/speed-distance-time",
    "generators/random-number"
  ]
};

export default content;
