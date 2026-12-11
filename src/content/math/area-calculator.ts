// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Area Calculator",
  "intro": "Calculate area of common 2D shapes.",
  "title": "Area Calculator - Rectangle, Circle, Triangle",
  "ogTitle": "Area Calculator - Rectangle, Circle, Triangle",
  "description": "Free area calculator for rectangles, squares, circles, triangles, trapeziums and more, with every formula explained and worked examples.",
  "keywords": "area calculator, area of a circle, area of a triangle, rectangle area, trapezium area, geometry calculator, square footage",
  "features": "Multiple shapes, instant results, formulas with worked examples",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Choose a shape",
      "text": "Select the shape you need from the list."
    },
    {
      "name": "Enter the dimensions",
      "text": "Type the measurements the formula requires."
    },
    {
      "name": "Read the area",
      "text": "The result appears immediately in square units."
    }
  ],
  "body": [
    {
      "h2": "What is area?",
      "id": "what"
    },
    {
      "lead": "Area is the amount of two-dimensional space a shape covers, always expressed in square units - square meters, square feet, square centimeters. Every area formula ultimately reduces to the same idea: how many unit squares would fit inside the shape."
    },
    {
      "p": "That framing makes the formulas easier to remember. A rectangle is literally rows of squares, so it is length × width. A triangle is half a rectangle with the same base and height, so it is ½ × base × height. Most other formulas are variations on those two."
    },
    {
      "takeaways": [
        "Area is always in square units - always square whichever length unit you used.",
        "A triangle is exactly half a rectangle with the same base and height.",
        "Circle area is πr², not πd² - a very common slip.",
        "All dimensions must be in the same unit before you calculate.",
        "Doubling every length multiplies area by four, not two."
      ]
    },
    {
      "h2": "Area formulas",
      "id": "formulas"
    },
    {
      "table": {
        "head": [
          "Shape",
          "Formula",
          "What you need"
        ],
        "rows": [
          [
            "Square",
            "A = s²",
            "Side length"
          ],
          [
            "Rectangle",
            "A = l × w",
            "Length and width"
          ],
          [
            "Triangle",
            "A = ½ × b × h",
            "Base and perpendicular height"
          ],
          [
            "Circle",
            "A = π × r²",
            "Radius"
          ],
          [
            "Parallelogram",
            "A = b × h",
            "Base and perpendicular height"
          ],
          [
            "Trapezoid",
            "A = ½ × (a + b) × h",
            "Both parallel sides and the height"
          ],
          [
            "Ellipse",
            "A = π × a × b",
            "Both semi-axes"
          ],
          [
            "Regular hexagon",
            "A = (3√3 / 2) × s²",
            "Side length"
          ]
        ]
      }
    },
    {
      "h3": "Triangle from three sides - Heron's formula"
    },
    {
      "formula": "s = (a + b + c) / 2<br>A = √[s(s - a)(s - b)(s - c)]",
      "where": [
        "Use this when you know all three side lengths but not the height."
      ]
    },
    {
      "h2": "Worked examples",
      "id": "examples"
    },
    {
      "ul": [
        "<strong>Rectangle</strong> 5 m × 3 m: A = 15 m²",
        "<strong>Circle</strong> radius 4 m: A = π × 16 ≈ <strong>50.27 m²</strong>",
        "<strong>Triangle</strong> base 6 m, height 4 m: A = ½ × 6 × 4 = <strong>12 m²</strong>",
        "<strong>Trapezoid</strong> parallel sides 8 m and 5 m, height 4 m: A = ½ × 13 × 4 = <strong>26 m²</strong>",
        "<strong>Triangle with sides 3, 4, 5:</strong> s = 6, A = √(6 × 3 × 2 × 1) = √36 = <strong>6</strong>"
      ]
    },
    {
      "callout": "<strong>Radius, not diameter.</strong> The single most common area error is putting the diameter into πr². A circle 10 m across has a radius of 5 m and an area of about 78.54 m². Using 10 as the radius gives 314.16 m² - four times too large.",
      "warn": true
    },
    {
      "h2": "Area unit conversions",
      "id": "units"
    },
    {
      "p": "Because area is squared, conversion factors are the length factor squared - which catches people out regularly."
    },
    {
      "table": {
        "head": [
          "From",
          "To",
          "Multiply by",
          "Note"
        ],
        "rows": [
          [
            "m²",
            "cm²",
            "10,000",
            "100² , not 100"
          ],
          [
            "m²",
            "ft²",
            "10.7639",
            "3.28084²"
          ],
          [
            "ft²",
            "m²",
            "0.092903",
            "0.3048²"
          ],
          [
            "acre",
            "m²",
            "4,046.86",
            "An acre is 43,560 ft²"
          ],
          [
            "hectare",
            "m²",
            "10,000",
            "100 m × 100 m"
          ],
          [
            "hectare",
            "acre",
            "2.47105",
            ""
          ],
          [
            "km²",
            "m²",
            "1,000,000",
            "1,000²"
          ]
        ]
      }
    },
    {
      "callout": "<strong>Scaling is squared too.</strong> Double every dimension of a shape and its area quadruples. A 3 m × 3 m room is 9 m²; a 6 m × 6 m room is 36 m², not 18. This is why a slightly larger room feels disproportionately bigger - and why pizza pricing rewards the larger size."
    },
    {
      "h2": "Working out irregular shapes",
      "id": "irregular"
    },
    {
      "p": "Real rooms and plots of land are rarely simple shapes. Two reliable techniques:"
    },
    {
      "ol": [
        "<strong>Decompose.</strong> Split the shape into rectangles and triangles, calculate each, and add them together. An L-shaped room is two rectangles.",
        "<strong>Subtract.</strong> Take the smallest rectangle that encloses the whole shape, then subtract the areas of the parts that are not included."
      ]
    },
    {
      "p": "For a plot with straight edges and known corner coordinates, the shoelace formula gives an exact answer directly from the coordinate list."
    },
    {
      "h2": "Where area calculations come up",
      "id": "uses"
    },
    {
      "ul": [
        "<strong>Flooring, tiling and carpet</strong> - always add 5-10% for cuts and wastage.",
        "<strong>Paint coverage</strong> - measure wall area, then subtract doors and windows.",
        "<strong>Land and property</strong> - plots quoted in square feet, square meters, acres or hectares.",
        "<strong>Gardening</strong> - fertilizer, turf and mulch are all sold by area coverage.",
        "<strong>Construction estimating</strong> for materials and labor.",
        "<strong>Solar panels,</strong> where usable roof area determines system size."
      ]
    }
  ],
  "faq": [
    {
      "q": "How do I calculate the area of a circle?",
      "a": "Multiply pi by the radius squared: A = πr². For a circle with a 4 meter radius, the area is π × 16, about 50.27 square meters. Make sure you use the radius, which is half the diameter."
    },
    {
      "q": "What is the area formula for a triangle?",
      "a": "Half the base times the perpendicular height: A = ½ × b × h. If you know all three sides but not the height, use Heron's formula instead: calculate s as half the perimeter, then take the square root of s(s-a)(s-b)(s-c)."
    },
    {
      "q": "Why is the triangle formula half of base times height?",
      "a": "Because any triangle is exactly half of a parallelogram with the same base and height. Draw a copy of the triangle rotated 180 degrees and the two together form that parallelogram, whose area is base times height."
    },
    {
      "q": "How do I find the area of an irregular shape?",
      "a": "Split it into rectangles and triangles, work out each area and add them together. Alternatively, take the smallest rectangle that encloses the whole shape and subtract the parts that fall outside it. An L-shaped room is simply two rectangles."
    },
    {
      "q": "How do I convert square meters to square feet?",
      "a": "Multiply by 10.7639. The factor is the length conversion squared - 3.28084² - because area is a squared quantity. To go the other way, multiply square feet by 0.092903."
    },
    {
      "q": "Why does doubling the size quadruple the area?",
      "a": "Because area depends on two dimensions. Doubling both length and width multiplies the area by two twice over, giving four times the original. A 3 m square is 9 m² while a 6 m square is 36 m²."
    },
    {
      "q": "How much paint do I need for a room?",
      "a": "Calculate the area of each wall as height times width, add them together, then subtract the area of doors and windows. Divide by the coverage figure on the tin, which is usually given in square meters per liter, and allow for two coats."
    },
    {
      "q": "What is the difference between an acre and a hectare?",
      "a": "A hectare is 10,000 square meters - a square 100 m on each side. An acre is 4,046.86 square meters, so a hectare is about 2.47 acres. Hectares are metric and used internationally; acres are traditional and still common in the US and UK."
    }
  ],
  "related": [
    "math/volume-calculator",
    "conversion/length-converter",
    "math/scientific-calculator",
    "math/percentage-calculator",
    "conversion/weight-converter",
    "conversion/temperature-converter",
    "physics/speed-distance-time",
    "generators/random-number"
  ]
};

export default content;
