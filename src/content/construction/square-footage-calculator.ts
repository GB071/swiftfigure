// Written for US/UK/EU readers on 2026-12-05. Every figure comes from
// tools/figures/square-footage-calculator.mts. Prices in the examples are
// illustrations, not market prices.
import type { ToolContent } from "@/site/types";
import { SQUARE_FOOTAGE_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: SQUARE_FOOTAGE_SOURCES,
  h1: "Square Footage Calculator",
  intro: "Work out the area of a room, a whole floor or any space in square feet, square meters and square yards, with an optional cost estimate.",
  title: "Square Footage Calculator - Rooms, Floors and Flooring Cost",
  description:
    "Free square footage calculator. Add up rooms and odd shapes in feet or meters to get square feet, square meters and yards, plus flooring to buy and its cost.",
  keywords:
    "square footage calculator, square feet calculator, room square footage, sq ft calculator, square meters calculator, flooring calculator, how many square feet, area of a room",
  features:
    "Several areas added together; rectangles, triangles, circles and trapezoids; feet, inches, yards, meters or centimeters; results in square feet, square meters and square yards; waste allowance; cost per square foot, square meter or square yard; shareable link with your measurements",
  appCategory: "UtilitiesApplication",
  howto: [
    { name: "Choose your unit", text: "Pick the unit you measured in: feet, inches, yards, meters or centimeters." },
    { name: "Enter the first area", text: "Choose its shape and type its measurements, such as the length and width of a room." },
    { name: "Add more areas", text: "Press Add another area for each extra room, or for each part of an L-shaped room." },
    { name: "Add waste and price (optional)", text: "Open More options to add extra for cuts and a price per square foot, meter or yard." },
    { name: "Read the total", text: "See the total in square feet, square meters and square yards, the amount to buy and the cost." },
  ],
  body: [
    { h2: "What this square footage calculator does", id: "what" },
    {
      lead: "Square footage is the floor area of a space in square feet. A room <strong>12 feet</strong> long and <strong>14 feet</strong> wide is 12 × 14 = <strong>168 square feet</strong>, which is <strong>15.61 square meters</strong> or <strong>18.67 square yards</strong>.",
    },
    {
      p: "You need the figure for flooring, carpet, tile, paint for a floor, a home listing, rent per square foot or comparing two homes. The calculator adds up as many areas as you need, so you can measure a whole floor room by room, split an L-shaped room into two rectangles, or include a round bay. Results show in square feet, square meters and square yards whatever unit you measured in.",
    },
    {
      takeaways: [
        "Rectangle: length × width. Triangle: base × height ÷ 2. Circle: π (3.14159...) × diameter² ÷ 4.",
        "Split odd-shaped rooms into simple shapes and add them up.",
        "1 square meter is 10.7639 square feet; 1 square yard is 9 square feet.",
        "Measure in one unit. 6 inches is 0.5 feet, so 12 ft 6 in is 12.5 ft.",
        "Buy extra flooring or tile for cuts: enter it as a waste allowance.",
      ],
    },

    { h2: "How to use the calculator", id: "how-to-use" },
    {
      steps: [
        "<strong>Choose the unit you measured in.</strong> Every measurement uses the same unit. Results always show in square feet, square meters and square yards.",
        "<strong>Enter the first area.</strong> Most rooms are rectangles: enter the length and width. Choose Triangle, Circle or Trapezoid for other shapes.",
        "<strong>Add another area</strong> for each extra room or part of a room. The area of each one shows under it, and the total adds them all.",
        "<strong>Open More options</strong> to add a waste allowance and a price. The price can be per square foot, square meter or square yard, so you can use whatever the store quotes.",
        "<strong>Share the result.</strong> The Share button creates a link with your measurements, handy for sending to a contractor or a store.",
      ],
    },

    { h2: "Square footage formulas", id: "formulas" },
    {
      table: {
        head: ["Shape", "Formula", "Example (feet)", "Area"],
        rows: [
          ["Rectangle or square", "length × width", "12 × 14", "168 sq ft"],
          ["Triangle", "base × height ÷ 2", "base 10, height 6", "30 sq ft"],
          ["Circle", "π × diameter² ÷ 4", "diameter 8", "50.27 sq ft"],
          ["Trapezoid", "(side a + side b) ÷ 2 × height", "sides 4 and 6, height 3", "15 sq ft"],
        ],
        num: [3],
        note: "Height means the distance straight across, at a right angle to the base, not the length of a slanted side.",
      },
    },
    {
      p: "For a trapezoid, sides a and b are the two parallel sides, such as the front and back of an angled bay. If you only know a circle's radius, double it to get the diameter.",
    },

    { h2: "Measuring a room", id: "measuring" },
    {
      ul: [
        "<strong>Measure wall to wall</strong> at floor level, at the longest and widest points. Round up to the nearest inch or centimeter.",
        "<strong>Use one unit.</strong> Convert inches to feet by dividing by 12: 12 ft 6 in is 12.5 ft, so a 12 ft 6 in × 10 ft room is 125 sq ft. Or choose Inches as the unit and enter 150 × 120.",
        "<strong>Split odd shapes.</strong> An L-shaped room becomes two rectangles. A 20 × 12 ft section plus a 10 × 8 ft section is 240 + 80 = <strong>320 sq ft</strong>.",
        "<strong>Leave out fixed units</strong> such as kitchen cabinets or a built-in tub if the flooring will not go under them.",
      ],
    },

    { h2: "Worked examples", id: "examples" },
    { h3: "A whole floor" },
    {
      p: "A living room of 18 × 15 ft, a kitchen of 12 × 11 ft, a bedroom of 12 × 14 ft and a bathroom of 8 × 6 ft are 270 + 132 + 168 + 48 = <strong>618 sq ft</strong>, or 57.41 square meters.",
    },
    { h3: "Flooring cost with waste" },
    {
      p: "Flooring for the 12 × 14 ft room at an example price of $4.50 per square foot costs $756.00 for exactly 168 sq ft. Add 10% for cuts and you buy 184.80 sq ft for <strong>$831.60</strong>. Flooring and tile are sold in whole boxes, so round up to the next box.",
    },
    { h3: "A room measured in meters" },
    {
      p: "A 4 × 3.5 m room is 14 square meters, or 150.69 square feet. Carpet at an example £25 per square meter with 10% extra means buying 15.40 square meters for <strong>£385.00</strong>.",
    },
    { h3: "Carpet priced per square yard" },
    {
      p: "Some US stores price carpet per square yard. The 12 × 14 ft room is 18.67 square yards, so at $30 per square yard it costs <strong>$560.00</strong>. Choose per sq yd next to the price and the calculator converts for you.",
    },

    { h2: "Common room sizes", id: "room-sizes" },
    {
      table: {
        head: ["Room (feet)", "Square feet", "Square meters"],
        rows: [
          ["10 × 10", "100", "9.29"],
          ["10 × 12", "120", "11.15"],
          ["12 × 12", "144", "13.38"],
          ["12 × 14", "168", "15.61"],
          ["14 × 16", "224", "20.81"],
          ["15 × 20", "300", "27.87"],
          ["20 × 20", "400", "37.16"],
        ],
        num: [1, 2],
      },
    },

    { h2: "Square feet, square meters and square yards", id: "units" },
    {
      ul: [
        "<strong>1 square foot</strong> = 0.09290304 square meters (exactly, because 1 foot is 0.3048 meters).",
        "<strong>1 square meter</strong> = 10.7639 square feet.",
        "<strong>1 square yard</strong> = 9 square feet = 0.8361 square meters.",
        "<strong>1 acre</strong> = 43,560 square feet = 4,046.86 square meters.",
      ],
    },
    {
      p: "Homes in the US are measured in square feet. The UK uses both: estate agents often give square feet and square meters, while flooring is usually sold by the square meter. The rest of Europe uses square meters.",
    },

    { h2: "How much extra to buy", id: "waste" },
    {
      p: "Cutting flooring, tile or carpet to fit walls and doorways wastes some material, so installers usually buy more than the exact floor area. How much depends on the material, the pattern and the shape of the room: diagonal layouts and rooms with many corners need more. Ask the store or installer what they recommend for your material, enter it as the waste allowance, and keep a few spare pieces for future repairs.",
    },
  ],
  faq: [
    {
      q: "How do I calculate square footage?",
      a: "Multiply the length by the width in feet. A 12 × 14 ft room is 168 square feet. For odd shapes, split the space into rectangles, triangles or circles, work out each one and add them up.",
    },
    {
      q: "How do I calculate the square footage of an L-shaped room?",
      a: "Split it into two rectangles and add their areas. A 20 × 12 ft part and a 10 × 8 ft part are 240 + 80 = 320 square feet. Enter them as two areas in the calculator.",
    },
    {
      q: "How many square feet is a 12 by 12 room?",
      a: "144 square feet, which is 13.38 square meters.",
    },
    {
      q: "How do I convert square meters to square feet?",
      a: "Multiply by 10.7639. 14 square meters is 150.69 square feet. To go the other way, multiply square feet by 0.09290304.",
    },
    {
      q: "How do I measure in feet and inches?",
      a: "Divide the inches by 12 and add them to the feet: 12 ft 6 in is 12.5 ft. Or choose Inches as the unit and enter every measurement in inches.",
    },
    {
      q: "How much extra flooring should I buy?",
      a: "Enough for cuts and a few spares. The right amount depends on the material and the room, so check with the store or installer and enter it as the waste allowance under More options.",
    },
    {
      q: "What is the square footage of a circle?",
      a: "π × diameter² ÷ 4 (or π × radius²). A circle 8 feet across is 50.27 square feet.",
    },
  ],
  related: ["math/area-calculator", "math/volume-calculator", "conversion/length-converter", "financial/mortgage-calculator", "math/percentage-calculator"],
};

export default content;
