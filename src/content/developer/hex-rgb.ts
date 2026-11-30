// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "HEX to RGB Converter",
  "intro": "Pick a color visually or type any format - HEX, RGB or HSL - and get all formats instantly.",
  "title": "HEX to RGB Converter - With HSL Output",
  "ogTitle": "HEX to RGB Converter - With HSL",
  "description": "Free HEX to RGB converter that works both ways and shows HSL too. Convert colour codes instantly with a live preview swatch.",
  "keywords": "hex to rgb, rgb to hex, color converter, hex color code, RGB values, HSL converter, color code converter",
  "features": "Two-way HEX and RGB conversion, HSL output, live preview",
  "appCategory": "DeveloperApplication",
  "howto": [
    {
      "name": "Enter a colour",
      "text": "Type a HEX code or RGB values."
    },
    {
      "name": "Read the conversions",
      "text": "The other formats update instantly, with a preview swatch."
    },
    {
      "name": "Copy what you need",
      "text": "Each format can be copied directly."
    }
  ],
  "body": [
    {
      "h2": "How HEX and RGB relate",
      "id": "what"
    },
    {
      "lead": "A HEX colour code is simply RGB values written in hexadecimal. #FF5733 means red 255, green 87, blue 51 - the same three numbers, in base 16 instead of base 10."
    },
    {
      "formula": "#FF5733<br>&nbsp;&nbsp;FF = 255 (red)<br>&nbsp;&nbsp;57 = 87 (green)<br>&nbsp;&nbsp;33 = 51 (blue)<br><br>rgb(255, 87, 51)"
    },
    {
      "p": "Hexadecimal is used because two hex digits express exactly the range 0-255 in a fixed width, which makes a colour a tidy six characters rather than a variable-length list of numbers."
    },
    {
      "takeaways": [
        "Each pair of hex digits is one colour channel, 00 to FF (0 to 255).",
        "Three-digit shorthand doubles each digit: #F53 means #FF5533.",
        "Eight digits adds an alpha channel: #FF5733CC.",
        "Hex is case-insensitive - #ff5733 and #FF5733 are identical.",
        "HSL is derived from the same RGB values and is often easier to adjust."
      ]
    },
    {
      "h2": "Converting by hand",
      "id": "manual"
    },
    {
      "h3": "HEX to RGB"
    },
    {
      "ol": [
        "Split the six digits into three pairs.",
        "Convert each pair from hexadecimal to decimal.",
        "For a pair, multiply the first digit by 16 and add the second."
      ]
    },
    {
      "p": "For FF: F is 15, so 15 × 16 + 15 = 255. For 57: 5 × 16 + 7 = 87. For 33: 3 × 16 + 3 = 51."
    },
    {
      "h3": "RGB to HEX"
    },
    {
      "ol": [
        "Divide each value by 16; the quotient is the first digit and the remainder the second.",
        "Convert values 10-15 to the letters A-F.",
        "Pad single digits with a leading zero."
      ]
    },
    {
      "table": {
        "head": [
          "Hex digit",
          "Decimal",
          "Hex digit",
          "Decimal"
        ],
        "num": [
          1,
          3
        ],
        "rows": [
          [
            "0-9",
            "Same",
            "C",
            "12"
          ],
          [
            "A",
            "10",
            "D",
            "13"
          ],
          [
            "B",
            "11",
            "E",
            "14"
          ],
          [
            "",
            "",
            "F",
            "15"
          ]
        ]
      }
    },
    {
      "h2": "Shorthand and alpha",
      "id": "variants"
    },
    {
      "table": {
        "head": [
          "Form",
          "Example",
          "Means"
        ],
        "rows": [
          [
            "6 digits",
            "#FF5733",
            "Standard RGB"
          ],
          [
            "3 digits",
            "#F53",
            "Shorthand - each digit doubled, so #FF5533"
          ],
          [
            "8 digits",
            "#FF5733CC",
            "RGB plus alpha, CC being 80% opaque"
          ],
          [
            "4 digits",
            "#F53C",
            "Shorthand with alpha"
          ]
        ],
        "note": "Three-digit shorthand can only express 4,096 colours rather than 16.7 million, since each channel is limited to 16 values. It is a convenience for round numbers like #FFF or #333, not a general shortcut."
      }
    },
    {
      "h2": "Common colour values",
      "id": "common"
    },
    {
      "table": {
        "head": [
          "Colour",
          "HEX",
          "RGB",
          "HSL"
        ],
        "rows": [
          [
            "White",
            "#FFFFFF",
            "rgb(255, 255, 255)",
            "hsl(0, 0%, 100%)"
          ],
          [
            "Black",
            "#000000",
            "rgb(0, 0, 0)",
            "hsl(0, 0%, 0%)"
          ],
          [
            "Red",
            "#FF0000",
            "rgb(255, 0, 0)",
            "hsl(0, 100%, 50%)"
          ],
          [
            "Green",
            "#00FF00",
            "rgb(0, 255, 0)",
            "hsl(120, 100%, 50%)"
          ],
          [
            "Blue",
            "#0000FF",
            "rgb(0, 0, 255)",
            "hsl(240, 100%, 50%)"
          ],
          [
            "Yellow",
            "#FFFF00",
            "rgb(255, 255, 0)",
            "hsl(60, 100%, 50%)"
          ],
          [
            "Cyan",
            "#00FFFF",
            "rgb(0, 255, 255)",
            "hsl(180, 100%, 50%)"
          ],
          [
            "Magenta",
            "#FF00FF",
            "rgb(255, 0, 255)",
            "hsl(300, 100%, 50%)"
          ],
          [
            "Mid grey",
            "#808080",
            "rgb(128, 128, 128)",
            "hsl(0, 0%, 50%)"
          ]
        ],
        "note": "A colour is a shade of grey precisely when all three channels are equal, which is why every grey has 0% saturation in HSL."
      }
    },
    {
      "h2": "Why 16.7 million colours",
      "id": "gamut"
    },
    {
      "p": "Each channel has 256 possible values, so the total is 256³ = 16,777,216. This is \"24-bit true colour\", eight bits per channel, and it comfortably exceeds the number of distinct colours the human eye can discriminate in most viewing conditions."
    },
    {
      "p": "Modern displays increasingly support wider gamuts and deeper bit depths - 10 bits per channel gives over a billion values - which is why CSS added colour functions such as <code>color(display-p3 ...)</code> that can address colours outside the traditional sRGB range."
    },
    {
      "h2": "Alpha and opacity",
      "id": "alpha"
    },
    {
      "table": {
        "head": [
          "Opacity",
          "Hex alpha",
          "Decimal"
        ],
        "num": [
          0,
          2
        ],
        "rows": [
          [
            "100%",
            "FF",
            "1.0"
          ],
          [
            "75%",
            "BF",
            "0.75"
          ],
          [
            "50%",
            "80",
            "0.5"
          ],
          [
            "25%",
            "40",
            "0.25"
          ],
          [
            "10%",
            "1A",
            "0.1"
          ],
          [
            "0%",
            "00",
            "0.0"
          ]
        ]
      }
    },
    {
      "callout": "<strong>Alpha is not the same as the opacity property.</strong> An alpha channel on a colour affects only that colour - a semi-transparent background with fully opaque text on top. The CSS <code>opacity</code> property applies to the whole element including its contents, so the text fades too. The distinction matters more often than people expect."
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Your code and files are processed entirely on your own device - nothing is uploaded, logged or stored."
    }
  ],
  "faq": [
    {
      "q": "How do I convert HEX to RGB?",
      "a": "Split the six digits into three pairs and convert each from hexadecimal to decimal. For a pair, multiply the first digit by 16 and add the second, treating A to F as 10 to 15. So FF becomes 255 and 57 becomes 87."
    },
    {
      "q": "What does a HEX colour code represent?",
      "a": "The red, green and blue channel values written in hexadecimal. #FF5733 means red 255, green 87, blue 51. Two hex digits express the full 0 to 255 range in a fixed width, which is why the format is exactly six characters."
    },
    {
      "q": "What is three-digit HEX shorthand?",
      "a": "A shortened form where each digit is doubled, so #F53 means #FF5533. It can only express 4,096 colours rather than 16.7 million, so it is a convenience for round values like #FFF or #333 rather than a general shortcut."
    },
    {
      "q": "What does an 8-digit HEX code mean?",
      "a": "The first six digits are the RGB colour and the last two are the alpha channel controlling opacity. FF is fully opaque, 80 is about 50 percent, and 00 is fully transparent."
    },
    {
      "q": "Is HEX case-sensitive?",
      "a": "No. #FF5733 and #ff5733 are identical. Uppercase is the more common convention in design tools, lowercase in many codebases. Pick one and be consistent within a project."
    },
    {
      "q": "Why are there 16.7 million colours?",
      "a": "Because each of the three channels has 256 possible values, and 256 cubed is 16,777,216. This is 24-bit true colour, which exceeds what the human eye can distinguish in most viewing conditions."
    },
    {
      "q": "How do I know if a colour is grey?",
      "a": "All three channels are equal - #808080, #333333, #CCCCCC. In HSL this shows as 0 percent saturation, since there is no colour information at all, only lightness."
    },
    {
      "q": "What is the difference between alpha and the CSS opacity property?",
      "a": "An alpha channel affects only the colour it belongs to, so a semi-transparent background can carry fully opaque text. The opacity property applies to the entire element including its contents, fading the text as well."
    }
  ],
  "related": [
    "developer/color-picker",
    "developer/css-minifier",
    "developer/image-base64",
    "developer/meta-tag-generator",
    "developer/js-minifier",
    "developer/json-formatter",
    "developer/regex-tester",
    "generators/qr-code"
  ]
};

export default content;
