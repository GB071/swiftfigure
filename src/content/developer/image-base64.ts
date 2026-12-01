// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "Image to Base64 Converter",
  "intro": "Convert images to Base64 data URLs (for embedding in HTML/CSS), or decode a data URL to preview the image.",
  "title": "Image to Base64 Converter - Data URLs",
  "ogTitle": "Image to Base64 Converter - Data URLs",
  "description": "Free image to Base64 converter. Drop an image to get a data URL for CSS or HTML, or decode a data URL back to an image, in your browser.",
  "keywords": "image to base64, base64 image, data URL generator, base64 to image, embed image CSS, data URI",
  "features": "Drag-and-drop encoding, data URL output, decoding back to an image",
  "appCategory": "DeveloperApplication",
  "howto": [
    {
      "name": "Drop or select an image",
      "text": "Any common image format works."
    },
    {
      "name": "Copy the data URL",
      "text": "The Base64 data URL is generated immediately."
    },
    {
      "name": "Paste it into your code",
      "text": "Use it as a CSS background or an img src."
    }
  ],
  "body": [
    {
      "h2": "What is a data URL?",
      "id": "what"
    },
    {
      "lead": "A data URL embeds a file directly inside a document rather than referencing it by address. Instead of pointing at <code>logo.png</code>, you include the image itself as Base64 text within the HTML or CSS."
    },
    {
      "formula": "data:[&lt;mediatype&gt;][;base64],&lt;data&gt;<br><br>data:image/png;base64,iVBORw0KGgoAAAANSUhEUg..."
    },
    {
      "p": "The benefit is one fewer HTTP request. The cost is a 33% size increase, no independent caching, and a larger render-blocking document. Whether that trade is worth it depends almost entirely on the size of the image."
    },
    {
      "takeaways": [
        "Base64 encoding makes a file about 33% larger.",
        "Data URLs save an HTTP request but cannot be cached separately.",
        "Only worth it for very small images - a few kilobytes at most.",
        "Inline SVG is almost always better than a Base64-encoded SVG.",
        "Never inline large images; it delays rendering of the whole document."
      ]
    },
    {
      "h2": "When to inline and when not to",
      "id": "when"
    },
    {
      "table": {
        "head": [
          "Image",
          "Typical size",
          "Inline?",
          "Why"
        ],
        "rows": [
          [
            "Tiny icon",
            "Under 1 KB",
            "Yes",
            "Request overhead exceeds the file"
          ],
          [
            "Small logo",
            "1-5 KB",
            "Maybe",
            "Depends how often it changes"
          ],
          [
            "UI sprite",
            "5-20 KB",
            "Rarely",
            "Better cached separately"
          ],
          [
            "Photograph",
            "50 KB+",
            "No",
            "Blocks rendering, cannot be cached"
          ],
          [
            "Hero image",
            "200 KB+",
            "Never",
            "Seriously damages performance"
          ],
          [
            "SVG icon",
            "Any",
            "Inline as SVG",
            "Smaller than Base64 and styleable with CSS"
          ]
        ]
      }
    },
    {
      "callout": "<strong>For SVG, skip Base64 entirely.</strong> An SVG is already text, so Base64-encoding it makes it 33% larger for no benefit. Inline the SVG markup directly instead - it is smaller, and you can then style it with CSS and animate it, which a Base64 data URL makes impossible."
    },
    {
      "h2": "The caching problem",
      "id": "caching"
    },
    {
      "p": "This is the argument that settles most cases. A referenced image is a separate resource with its own cache entry: downloaded once, reused across every page for as long as the cache header allows."
    },
    {
      "p": "An inlined image has no separate identity. It is part of the stylesheet or the HTML document, so:"
    },
    {
      "ul": [
        "It is re-downloaded whenever that document changes, even though the image did not.",
        "It cannot be served from a CDN edge independently.",
        "It inflates every HTML response if inlined in markup rather than CSS.",
        "Changing one inlined image invalidates the cache for the whole stylesheet."
      ]
    },
    {
      "callout": "<strong>HTTP/2 weakened the main argument for inlining.</strong> The original case rested on request overhead, which was significant when browsers opened a limited number of connections per host. HTTP/2 multiplexes many requests over one connection, making an extra request far cheaper - while the caching penalty of inlining remains exactly the same."
    },
    {
      "h2": "Using data URLs in code",
      "id": "usage"
    },
    {
      "h3": "In CSS"
    },
    {
      "formula": ".icon {<br>&nbsp;&nbsp;background-image: url(\"data:image/png;base64,iVBOR...\");<br>}"
    },
    {
      "h3": "In HTML"
    },
    {
      "formula": "&lt;img src=\"data:image/png;base64,iVBOR...\" alt=\"Description\"&gt;"
    },
    {
      "p": "Both work in every browser. Note that data URLs in CSS are affected by Content Security Policy - a strict <code>img-src</code> directive may need <code>data:</code> added explicitly."
    },
    {
      "h2": "Image format selection",
      "id": "formats"
    },
    {
      "table": {
        "head": [
          "Format",
          "Best for",
          "Transparency",
          "Notes"
        ],
        "rows": [
          [
            "SVG",
            "Icons, logos, line art",
            "Yes",
            "Scales infinitely; inline it directly"
          ],
          [
            "PNG",
            "Screenshots, sharp edges, transparency",
            "Yes",
            "Lossless and often large"
          ],
          [
            "JPEG",
            "Photographs",
            "No",
            "Lossy; adjust quality to taste"
          ],
          [
            "WebP",
            "Almost everything",
            "Yes",
            "Roughly 25-35% smaller than JPEG"
          ],
          [
            "AVIF",
            "Photographs",
            "Yes",
            "Smaller still; slower to encode"
          ]
        ],
        "note": "Optimize the image before encoding. Base64 preserves whatever you give it, so encoding an unoptimized 500 KB PNG produces 665 KB of text."
      }
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Your code and files are processed entirely on your own device - nothing is uploaded, logged or stored."
    }
  ],
  "faq": [
    {
      "q": "What is a Base64 data URL?",
      "a": "A way of embedding a file directly in a document rather than linking to it. The image is encoded as Base64 text and included inline, so the browser does not need a separate request to fetch it."
    },
    {
      "q": "How much larger does Base64 make an image?",
      "a": "About 33 percent, because three bytes of binary data become four text characters. A 30 KB image becomes roughly 40 KB of Base64 text."
    },
    {
      "q": "When should I use a data URL?",
      "a": "Only for very small images - typically under a few kilobytes - where the overhead of a separate request outweighs the size penalty. For anything larger, a referenced file that can be cached independently is better."
    },
    {
      "q": "Should I Base64-encode SVG files?",
      "a": "No. SVG is already text, so Base64 makes it 33 percent larger for no benefit. Inline the SVG markup directly instead - it is smaller and can be styled and animated with CSS, which a data URL prevents."
    },
    {
      "q": "Why is caching a problem with data URLs?",
      "a": "Because an inlined image has no separate cache entry. It is part of the stylesheet or HTML, so it is re-downloaded whenever that file changes, cannot be served independently from a CDN, and changing one image invalidates the cache for the whole document."
    },
    {
      "q": "Did HTTP/2 change the case for inlining?",
      "a": "Yes, substantially. The original argument rested on request overhead, which was significant when browsers limited connections per host. HTTP/2 multiplexes many requests over one connection, making an extra request much cheaper, while the caching penalty of inlining is unchanged."
    },
    {
      "q": "Do data URLs work in every browser?",
      "a": "Yes, in both CSS backgrounds and img elements. One thing to watch is Content Security Policy - a strict img-src directive may need data: added explicitly for inline images to load."
    },
    {
      "q": "Are my images uploaded when I convert them?",
      "a": "No. Encoding happens entirely in your browser using the FileReader API. The image never leaves your device."
    }
  ],
  "related": [
    "image/compress-image",
    "image/convert-image",
    "security/base64",
    "developer/css-minifier",
    "developer/color-picker",
    "developer/hex-rgb",
    "developer/js-minifier",
    "developer/meta-tag-generator",
    "generators/qr-code",
    "developer/json-formatter"
  ]
};

export default content;
