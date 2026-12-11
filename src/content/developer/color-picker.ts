// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";
import { COLOR_SOURCES } from "@/formulas/tool-sources";

const content: ToolContent = {
  sources: COLOR_SOURCES,
  "h1": "Color Picker",
  "intro": "Interactive visual color picker. Drag the marker to choose saturation and brightness, use the hue slider for color.",
  "title": "Color Picker - HEX, RGB, HSL &amp; CSS Variables",
  "ogTitle": "Color Picker - HEX, RGB, HSL &amp; CSS",
  "description": "Free visual color picker with HEX, RGB, HSL and CSS variable output. Pick any color and copy the code in the format you need.",
  "keywords": "color picker, colour picker, hex color picker, RGB picker, HSL color, CSS color, color code",
  "features": "Visual saturation and hue selection, HEX, RGB, HSL and CSS variable output",
  "appCategory": "DeveloperApplication",
  "howto": [
    {
      "name": "Pick a hue",
      "text": "Drag the hue slider to choose the base color."
    },
    {
      "name": "Choose saturation and brightness",
      "text": "Click anywhere in the square to refine it."
    },
    {
      "name": "Copy the code",
      "text": "Copy the value in HEX, RGB, HSL or CSS variable form."
    }
  ],
  "body": [
    {
      "h2": "Color on the web",
      "id": "what"
    },
    {
      "lead": "Every color on a screen is a mixture of red, green and blue light. The various notations - HEX, RGB, HSL - are just different ways of writing the same mixture, and every one of them converts losslessly into the others."
    },
    {
      "p": "Which you use is a question of what you are doing. HEX is compact and universal. RGB maps directly onto how the screen works. HSL is the one you can reason about intuitively, which makes it far better for building a color system."
    },
    {
      "takeaways": [
        "HEX, RGB and HSL are interchangeable notations for the same color.",
        "HSL is the easiest to adjust by hand - change lightness to get a tint or shade.",
        "Contrast ratio, not color choice, determines accessibility.",
        "Aim for 4.5:1 contrast for body text and 3:1 for large text.",
        "Never use color alone to convey information."
      ]
    },
    {
      "h2": "The notations compared",
      "id": "notations"
    },
    {
      "table": {
        "head": [
          "Format",
          "Example",
          "Strength",
          "Weakness"
        ],
        "rows": [
          [
            "HEX",
            "#6366F1",
            "Compact, universally supported",
            "Impossible to read by eye"
          ],
          [
            "RGB",
            "rgb(99 102 241)",
            "Maps to how screens work",
            "Hard to adjust intuitively"
          ],
          [
            "RGBA",
            "rgb(99 102 241 / 0.5)",
            "Adds transparency",
            "Same"
          ],
          [
            "HSL",
            "hsl(239 84% 67%)",
            "Intuitive to adjust",
            "Perceptually uneven"
          ],
          [
            "HWB",
            "hwb(239 39% 5%)",
            "Natural for tints and shades",
            "Less familiar"
          ],
          [
            "OKLCH",
            "oklch(58.5% 0.204 277)",
            "Perceptually uniform",
            "Newer browser support"
          ]
        ],
        "note": "OKLCH is worth knowing about: unlike HSL, equal changes in its lightness value look like equal changes to the eye, which makes generating a balanced palette far easier."
      }
    },
    {
      "h2": "Understanding HSL",
      "id": "hsl"
    },
    {
      "ul": [
        "<strong>Hue (0-360°)</strong> is the position on the color wheel. 0 is red, 120 green, 240 blue.",
        "<strong>Saturation (0-100%)</strong> is intensity. 0% is gray; 100% is fully vivid.",
        "<strong>Lightness (0-100%)</strong> runs from black at 0% through the pure hue at 50% to white at 100%."
      ]
    },
    {
      "p": "This structure is why HSL is so useful in practice. To create a hover state, lower the lightness by ten points. To create a muted variant, lower the saturation. To find a complementary color, add 180 to the hue. None of those operations is remotely intuitive in HEX."
    },
    {
      "callout": "<strong>Building a palette from one color.</strong> Take your brand hue and generate a scale by varying lightness - 95% for a faint background, 90% for a soft border, 50% for the base, 40% for hover, 25% for text on a light background. Keeping hue and saturation roughly constant produces a family that visibly belongs together."
    },
    {
      "h2": "Color and accessibility",
      "id": "accessibility"
    },
    {
      "p": "The Web Content Accessibility Guidelines define minimum contrast ratios between text and its background. These are not stylistic preferences - they are what makes text legible for people with low vision, and in bright sunlight for everyone."
    },
    {
      "table": {
        "head": [
          "Content",
          "WCAG AA",
          "WCAG AAA"
        ],
        "rows": [
          [
            "Body text",
            "4.5:1",
            "7:1"
          ],
          [
            "Large text (18pt+, or 14pt bold)",
            "3:1",
            "4.5:1"
          ],
          [
            "UI components and graphics",
            "3:1",
            "-"
          ],
          [
            "Decorative elements",
            "No requirement",
            "-"
          ]
        ],
        "note": "Contrast ratios run from 1:1 (identical) to 21:1 (black on white). Most brand colors fail AA as text on white without darkening."
      }
    },
    {
      "callout": "<strong>Light gray text is the most common accessibility failure on the web.</strong> #999999 on white gives a ratio of about 2.85:1, well below the 4.5:1 minimum. It looks elegant to a designer with good eyesight on a calibrated monitor, and it is genuinely hard to read for a substantial number of people.",
      "warn": true
    },
    {
      "h2": "Color blindness",
      "id": "colour-blindness"
    },
    {
      "p": "About 1 in 12 men (around 8%) have some form of color vision deficiency, and far fewer women, according to the US National Eye Institute. The most common forms affect red-green discrimination."
    },
    {
      "ul": [
        "<strong>Never use color alone</strong> to convey meaning. Add an icon, a label, a pattern or a shape.",
        "<strong>Red and green are the worst pairing</strong> - precisely the one used for success and error states everywhere.",
        "<strong>Blue and orange</strong> is a far safer high-contrast pairing.",
        "<strong>Vary lightness as well as hue</strong> so a grayscale version remains distinguishable.",
        "<strong>Test by viewing your design in grayscale,</strong> which is a quick and surprisingly effective check."
      ]
    },
    {
      "h2": "CSS custom properties",
      "id": "css-vars"
    },
    {
      "p": "Defining colors as CSS variables makes theming and maintenance far easier than scattering hex codes through a stylesheet:"
    },
    {
      "formula": ":root {<br>&nbsp;&nbsp;--brand: #6366F1;<br>&nbsp;&nbsp;--brand-hover: #4F46E5;<br>&nbsp;&nbsp;--text: #1C1917;<br>}<br><br>.button { background: var(--brand); }"
    },
    {
      "p": "Because custom properties cascade, a dark theme becomes a matter of redefining the variables inside a media query or under a data attribute, rather than rewriting every rule."
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Your code and files are processed entirely on your own device - nothing is uploaded, logged or stored."
    }
  ],
  "faq": [
    {
      "q": "What is the difference between HEX, RGB and HSL?",
      "a": "They are three notations for the same color. HEX is a compact six-digit form, RGB states the red, green and blue components directly, and HSL uses hue, saturation and lightness. All convert losslessly between one another."
    },
    {
      "q": "Which color format should I use in CSS?",
      "a": "HEX is fine for fixed values and is universally understood. HSL is better when you need to generate variations, because adjusting lightness or saturation is straightforward. OKLCH is worth adopting for new work, since it is perceptually uniform."
    },
    {
      "q": "How do I create a lighter or darker version of a color?",
      "a": "Convert to HSL and change the lightness value. Raising it produces a tint, lowering it a shade, and keeping hue and saturation constant means the result still visibly belongs to the same family."
    },
    {
      "q": "What contrast ratio do I need for accessibility?",
      "a": "WCAG AA requires 4.5:1 for body text and 3:1 for large text or UI components. AAA requires 7:1 for body text. Most brand colors fail AA as text on white without being darkened first."
    },
    {
      "q": "Why is light gray text a problem?",
      "a": "Because it usually fails contrast requirements. #999999 on white gives about 2.85:1, well below the 4.5:1 minimum. It looks refined on a designer's calibrated monitor and is genuinely difficult to read for many people and in bright light."
    },
    {
      "q": "How do I make colors work for color-blind users?",
      "a": "Never rely on color alone to convey meaning - add an icon, label or pattern. Avoid red-green as the only distinction, since that is the most common deficiency. Vary lightness as well as hue, and check your design in grayscale."
    },
    {
      "q": "What are CSS custom properties for colors?",
      "a": "Variables defined once, typically on :root, and referenced throughout the stylesheet with var(). They make maintenance and theming far easier, since a dark theme becomes a matter of redefining the variables rather than rewriting every rule."
    },
    {
      "q": "What is OKLCH and should I use it?",
      "a": "A newer color space that is perceptually uniform, meaning equal numeric changes look like equal visual changes. HSL does not have this property, which is why an HSL palette can look unevenly weighted. OKLCH is well supported in current browsers and makes generating balanced scales much easier."
    }
  ],
  "related": [
    "developer/hex-rgb",
    "developer/css-minifier",
    "seo/meta-tag-generator",
    "developer/image-base64",
    "developer/js-minifier",
    "developer/json-formatter",
    "generators/qr-code",
    "developer/regex-tester"
  ]
};

export default content;
