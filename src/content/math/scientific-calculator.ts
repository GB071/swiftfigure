// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Scientific Calculator",
  "intro": "Trigonometry, logarithms, exponents, and more.",
  "title": "Scientific Calculator - Trig, Logs, Powers Online",
  "ogTitle": "Scientific Calculator Online",
  "description": "Free online scientific calculator with trigonometry, logarithms, powers, roots, factorials and constants. Works on desktop and mobile, no download.",
  "keywords": "scientific calculator, online calculator, trigonometry calculator, logarithm calculator, sin cos tan, square root calculator",
  "features": "Trigonometric functions in degrees or radians, logarithms, powers and roots, factorial, remainder, constants, keyboard input",
  "appCategory": "UtilitiesApplication",
  "howto": [
    {
      "name": "Enter your numbers",
      "text": "Use the on-screen buttons or your keyboard."
    },
    {
      "name": "Choose a function",
      "text": "Apply trigonometric, logarithmic, power or root operations."
    },
    {
      "name": "Read the result",
      "text": "Press equals to evaluate the expression."
    }
  ],
  "body": [
    {
      "h2": "A scientific calculator in your browser",
      "id": "what"
    },
    {
      "lead": "This calculator handles everything a standard scientific model does - trigonometry, logarithms, exponents, roots, factorials and the common constants - without needing to be installed or bought. It runs entirely in your browser, so nothing you type is sent anywhere."
    },
    {
      "takeaways": [
        "Supports trigonometry, logarithms, powers, roots, factorials and constants.",
        "Operator precedence follows the standard order of operations.",
        "Trigonometric functions use degrees by default; switch to radians with the RAD button.",
        "log means base 10 and ln means base e; mixing them is a common error.",
        "Brackets you leave open close when you press =, so sin 30 = gives 0.5. Ans reuses the last answer."
      ]
    },
    {
      "h2": "Functions available",
      "id": "functions"
    },
    {
      "table": {
        "head": [
          "Function",
          "Notation",
          "What it does",
          "Example"
        ],
        "rows": [
          [
            "Square root",
            "√x",
            "The number that squares to x",
            "√16 = 4"
          ],
          [
            "Power",
            "x^y",
            "x raised to the power y",
            "2^10 = 1,024"
          ],
          [
            "Square",
            "x^y with y = 2",
            "x multiplied by itself",
            "7^2 = 49"
          ],
          [
            "Sine",
            "sin",
            "Trigonometric sine",
            "sin 30° = 0.5"
          ],
          [
            "Cosine",
            "cos",
            "Trigonometric cosine",
            "cos 60° = 0.5"
          ],
          [
            "Tangent",
            "tan",
            "Trigonometric tangent",
            "tan 45° = 1"
          ],
          [
            "Inverse sine, cosine, tangent",
            "sin⁻¹, cos⁻¹, tan⁻¹",
            "The angle with that sine, cosine or tangent",
            "sin⁻¹ 0.5 = 30°"
          ],
          [
            "Common log",
            "log",
            "Logarithm base 10",
            "log 1000 = 3"
          ],
          [
            "Natural log",
            "ln",
            "Logarithm base e",
            "ln e = 1"
          ],
          [
            "Factorial",
            "n!",
            "Product of all integers up to n",
            "5! = 120"
          ],
          [
            "Remainder",
            "mod",
            "What is left after whole-number division",
            "10 mod 3 = 1"
          ],
          [
            "Pi",
            "π",
            "Circle constant",
            "≈ 3.14159265"
          ],
          [
            "Euler's number",
            "e",
            "Base of natural logarithms",
            "≈ 2.71828183"
          ]
        ]
      }
    },
    {
      "h2": "Order of operations",
      "id": "precedence"
    },
    {
      "p": "Expressions are evaluated in the standard order, often remembered as BODMAS or PEMDAS:"
    },
    {
      "ol": [
        "<strong>Brackets</strong> - innermost first",
        "<strong>Orders</strong> - exponents and roots",
        "<strong>Division and multiplication</strong> - left to right",
        "<strong>Addition and subtraction</strong> - left to right"
      ]
    },
    {
      "p": "So 2 + 3 × 4 is 14, not 20, because multiplication is evaluated before addition. Use brackets whenever you want a different order: (2 + 3) × 4 = 20."
    },
    {
      "callout": "<strong>When in doubt, add brackets.</strong> They cost nothing and remove all ambiguity. This matters most with negative numbers and exponents: on paper -3² is -9, because the exponent binds tighter than the minus sign, whereas (-3)² is 9. This calculator follows the paper convention, as handheld calculators do: -3^2 gives -9. Enter (-3)^2 for 9."
    },
    {
      "h2": "Degrees and radians",
      "id": "angles"
    },
    {
      "p": "Trigonometric functions can interpret an angle in either degrees or radians, and getting this wrong produces answers that are silently and completely wrong. This calculator starts in degrees; the DEG and RAD buttons above the display switch the mode for sin, cos, tan and their inverses, which then return degrees or radians to match."
    },
    {
      "table": {
        "head": [
          "Degrees",
          "Radians",
          "sin",
          "cos",
          "tan"
        ],
        "rows": [
          [
            "0°",
            "0",
            "0",
            "1",
            "0"
          ],
          [
            "30°",
            "π/6",
            "0.5",
            "0.866",
            "0.577"
          ],
          [
            "45°",
            "π/4",
            "0.707",
            "0.707",
            "1"
          ],
          [
            "60°",
            "π/3",
            "0.866",
            "0.5",
            "1.732"
          ],
          [
            "90°",
            "π/2",
            "1",
            "0",
            "undefined (shows Error)"
          ],
          [
            "180°",
            "π",
            "0",
            "-1",
            "0"
          ]
        ],
        "note": "Values rounded to 3 decimals. To convert: radians = degrees × π / 180. Degrees = radians × 180 / π."
      }
    },
    {
      "callout": "<strong>Check the angle mode first.</strong> sin(30) is 0.5 in degree mode but -0.988 in radian mode. Both are valid answers to different questions, and nothing warns you that you asked the wrong one. The highlighted DEG or RAD button shows the current mode; verify with a known value such as sin 30° = 0.5 before trusting a result.",
      "warn": true
    },
    {
      "h2": "Logarithms in practice",
      "id": "logs"
    },
    {
      "p": "A logarithm answers \"what power do I need?\" - log₁₀(1000) = 3 because 10³ = 1,000."
    },
    {
      "ul": [
        "<strong>log</strong> means base 10, standard for scientific notation, decibels and pH.",
        "<strong>ln</strong> means base e ≈ 2.71828, which appears throughout growth and decay problems.",
        "<strong>Any base</strong> can be computed with the change-of-base rule: log<sub>b</sub>(x) = ln(x) ÷ ln(b)."
      ]
    },
    {
      "p": "The useful property is that logarithms turn multiplication into addition: log(a × b) = log(a) + log(b). Before electronic calculators this was how large multiplications were done, using printed log tables and slide rules."
    },
    {
      "h2": "Useful identities",
      "id": "identities"
    },
    {
      "table": {
        "head": [
          "Identity",
          "Meaning"
        ],
        "rows": [
          [
            "sin²θ + cos²θ = 1",
            "The fundamental Pythagorean identity"
          ],
          [
            "tan θ = sin θ / cos θ",
            "Definition of tangent"
          ],
          [
            "a^m × a^n = a^(m+n)",
            "Multiplying powers adds exponents"
          ],
          [
            "(a^m)^n = a^(m×n)",
            "A power of a power multiplies exponents"
          ],
          [
            "a^0 = 1",
            "Anything to the power zero is one"
          ],
          [
            "a^(-n) = 1 / a^n",
            "A negative exponent means a reciprocal"
          ],
          [
            "√a = a^(1/2)",
            "Roots are fractional powers"
          ],
          [
            "e^(ln x) = x",
            "Exponential and natural log are inverses"
          ]
        ]
      }
    },
    {
      "h2": "Things that produce an error",
      "id": "errors"
    },
    {
      "ul": [
        "<strong>Division by zero</strong> is undefined and shows Error.",
        "<strong>The square root of a negative number</strong> has no real value - it requires complex numbers.",
        "<strong>The logarithm of zero or a negative number</strong> is undefined in the real numbers.",
        "<strong>tan 90°</strong> is undefined, because cosine is zero there.",
        "<strong>Factorials of non-integers or negatives</strong> are not defined by the standard factorial function.",
        "<strong>Very large factorials</strong> exceed the range of floating-point arithmetic - 170! is the largest this calculator can show; 171! overflows.",
        "<strong>An operator with nothing after it</strong>, as in 5 + or 2 × ÷ 3, shows Error. A bracket left open is fine: it closes when you press =."
      ]
    },
    {
      "callout": "<strong>Floating-point arithmetic is not exact.</strong> Computers store numbers in binary, and some decimal fractions have no exact binary representation. This is why 0.1 + 0.2 can display as 0.30000000000000004 in some environments. The error is around 1 part in 10¹⁶ and never matters in practical use, but it is worth knowing it is a property of the arithmetic rather than a bug. This calculator rounds results to 12 significant digits, so it shows 0.3, and a trigonometric result within a trillionth of zero, such as sin 180°, is shown as 0."
    }
  ],
  "faq": [
    {
      "q": "Do I have to close the brackets?",
      "a": "No. Brackets still open show faintly at the end of the display and close when you press =, so sin 3 0 = gives 0.5 in degree mode. A number written next to a bracket, a function or a constant multiplies it: 2π is 6.28318530718 and 2(3 + 4) is 14."
    },
    {
      "q": "Is this scientific calculator free?",
      "a": "Yes, entirely free with no sign-up, no download and no limit on use. It runs in your browser, so the numbers you enter stay on your own device."
    },
    {
      "q": "What is the difference between log and ln?",
      "a": "log is the logarithm to base 10, so log(1000) = 3. ln is the natural logarithm to base e, approximately 2.71828, so ln(e) = 1. Using one where the other is meant is one of the most common calculator errors."
    },
    {
      "q": "Why does sin(30) give a different answer than I expect?",
      "a": "Almost certainly because of the angle mode. In degree mode sin(30) is 0.5; in radian mode it is about -0.988. This calculator starts in degrees; check which of DEG and RAD is highlighted before trusting a trigonometric result, and verify with a known value such as sin 30° = 0.5."
    },
    {
      "q": "How do I convert between degrees and radians?",
      "a": "Multiply degrees by π/180 to get radians, or multiply radians by 180/π to get degrees. So 90 degrees is π/2 radians, approximately 1.5708."
    },
    {
      "q": "What order does the calculator evaluate operations in?",
      "a": "The standard order: brackets first, then exponents and roots, then multiplication and division left to right, then addition and subtraction left to right. So 2 + 3 × 4 is 14, not 20. Use brackets whenever you want a different order."
    },
    {
      "q": "What is a factorial?",
      "a": "The product of all positive integers up to a number, written with an exclamation mark. 5! is 5 × 4 × 3 × 2 × 1 = 120. Factorials grow extremely fast and are used mainly in probability and combinatorics."
    },
    {
      "q": "Why can I not take the square root of a negative number?",
      "a": "Because no real number multiplied by itself gives a negative result. Square roots of negatives exist in the complex numbers, expressed using the imaginary unit i, but a standard scientific calculator works only with real numbers."
    },
    {
      "q": "Can I use my keyboard instead of the buttons?",
      "a": "Yes. Digits, the decimal point, brackets and + - * / work directly from the keyboard, ^ for powers and ! for factorial, with Enter for equals, Backspace to delete and Escape to clear; % types mod (remainder). Functions such as sin and log use the buttons."
    },
    {
      "q": "Is there a percent key?",
      "a": "No. The mod key (also % on the keyboard) gives the remainder after division, so 10 mod 3 = 1, as % does in most programming languages. For percentages, such as 15% of 200, use the percentage calculator."
    },
    {
      "q": "Why does 0.1 + 0.2 not give exactly 0.3?",
      "a": "Because computers store numbers in binary and some decimal fractions cannot be represented exactly. The resulting error is around one part in ten quadrillion and never matters in practice, but it is a property of floating-point arithmetic rather than a fault in the calculator."
    }
  ],
  "related": [
    "math/percentage-calculator",
    "math/area-calculator",
    "math/volume-calculator",
    "conversion/length-converter",
    "conversion/temperature-converter",
    "physics/speed-distance-time",
    "generators/random-number",
    "financial/compound-interest-calculator"
  ]
};

export default content;
