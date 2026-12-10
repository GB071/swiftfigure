// Converted from the static site on 2026-11-30. This file is now the source.
import type { ToolContent } from "@/site/types";

const content: ToolContent = {
  "h1": "JS Minifier & Beautifier",
  "intro": "Minify JavaScript with Terser - shorter local names, dead code removed, no comments or whitespace - or beautify minified JS.",
  "title": "JavaScript Minifier &amp; Beautifier - Compress JS",
  "ogTitle": "JavaScript Minifier &amp; Beautifier",
  "description": "Free JavaScript minifier and beautifier using Terser: rename locals, drop dead code and whitespace, or reformat minified JS, all in your browser.",
  "keywords": "JavaScript minifier, minify JS, JS compressor, JavaScript beautifier, format JavaScript, uglify",
  "features": "Minification and beautification, comment stripping, size comparison",
  "appCategory": "DeveloperApplication",
  "howto": [
    {
      "name": "Paste your JavaScript",
      "text": "Drop in the code you want to process."
    },
    {
      "name": "Choose minify or beautify",
      "text": "Compress for production, or expand minified code for reading."
    },
    {
      "name": "Copy the result",
      "text": "The processed code is ready to use."
    }
  ],
  "body": [
    {
      "h2": "What JavaScript minification does",
      "id": "what"
    },
    {
      "lead": "Minifying JavaScript removes comments and unnecessary whitespace, and - in full-featured minifiers - renames local variables to single letters. The code behaves identically and can be dramatically smaller."
    },
    {
      "p": "JavaScript benefits from minification more than CSS does, because identifier renaming has no CSS equivalent. A descriptive local variable name appearing fifty times becomes a single character fifty times."
    },
    {
      "takeaways": [
        "Minification strips comments and whitespace; full minifiers also rename local variables.",
        "The sample on this page shrinks from 238 to 139 characters, 41.6% smaller.",
        "JavaScript is the most expensive asset on a page - it must be parsed and executed, not just painted.",
        "Source maps let you debug minified code as if it were the original.",
        "This tool runs Terser, which parses the code: it renames local variables and removes dead code, and reports syntax errors instead of producing broken output."
      ]
    },
    {
      "h2": "What a minifier does",
      "id": "operations"
    },
    {
      "table": {
        "head": [
          "Operation",
          "Before",
          "After",
          "Done here?"
        ],
        "rows": [
          [
            "Remove comments",
            "// explanation",
            "(removed)",
            "Yes"
          ],
          [
            "Remove whitespace",
            "let x = 1;",
            "let x=1;",
            "Yes"
          ],
          [
            "Collapse line breaks",
            "Multiple lines",
            "Fewer lines",
            "Yes"
          ],
          [
            "Rename local variables",
            "let userCount",
            "let a",
            "Yes"
          ],
          [
            "Remove dead code",
            "if (false) { ... }",
            "(removed)",
            "Yes"
          ],
          [
            "Inline single-use constants",
            "const x = 5; use(x)",
            "use(5)",
            "Yes, inside functions"
          ],
          [
            "Tree shaking",
            "Unused exports",
            "(removed)",
            "No"
          ]
        ],
        "note": "Renaming, dead code removal and inlining need full parsing and scope analysis, which Terser does. Top-level names are kept, since the code may share a page with other scripts. Tree shaking needs a bundler that sees every module, such as esbuild or Rollup."
      }
    },
    {
      "callout": "<strong>Renaming is safe because Terser understands scope.</strong> It shortens only local names, keeps top-level ones, and handles code written without semicolons. Code that uses <code>eval</code>, <code>with</code>, or reads function names at run time can still be affected, so test the output. For production builds, run a minifier in your build pipeline so it happens on every release."
    },
    {
      "h2": "Why JavaScript size matters more than other assets",
      "id": "cost"
    },
    {
      "p": "A kilobyte of JavaScript is more expensive than a kilobyte of any other resource, because it is not merely downloaded - it must be parsed, compiled and executed on the main thread."
    },
    {
      "table": {
        "head": [
          "Asset",
          "Download",
          "Parse",
          "Execute",
          "Blocks rendering?"
        ],
        "rows": [
          [
            "Image",
            "Yes",
            "Decode",
            "No",
            "No"
          ],
          [
            "CSS",
            "Yes",
            "Yes",
            "No",
            "Yes"
          ],
          [
            "JavaScript",
            "Yes",
            "Yes",
            "Yes",
            "Yes, unless deferred"
          ]
        ],
        "note": "On a mid-range phone, parsing and executing JavaScript can take several times longer than downloading it. This is why bundle size matters disproportionately on mobile."
      }
    },
    {
      "h2": "Source maps",
      "id": "source-maps"
    },
    {
      "p": "A source map is a file linking minified code back to the original, so browser developer tools can show you readable source, correct line numbers and original variable names while you debug production code."
    },
    {
      "ul": [
        "<strong>Generate them in your build,</strong> which every modern bundler does by default.",
        "<strong>Reference them</strong> with a <code>//# sourceMappingURL=</code> comment at the end of the file.",
        "<strong>Decide deliberately whether to deploy them publicly.</strong> Public maps make debugging easy for you and also expose your original source to anyone.",
        "<strong>A common compromise</strong> is uploading maps to your error tracking service without serving them from the site."
      ]
    },
    {
      "callout": "<strong>Without a source map, a production stack trace is close to useless.</strong> \"TypeError at a.js:1:4823\" tells you almost nothing. Error tracking services accept uploaded source maps and translate stack traces automatically, which is worth setting up before you need it rather than after."
    },
    {
      "h2": "Reducing bundle size properly",
      "id": "strategy"
    },
    {
      "ol": [
        "<strong>Audit your dependencies.</strong> A single convenience library can outweigh all of your own code.",
        "<strong>Enable tree shaking</strong> and import only what you use, not whole namespaces.",
        "<strong>Code-split by route</strong> so a visitor downloads only what the current page needs.",
        "<strong>Lazy-load anything below the fold</strong> or behind an interaction.",
        "<strong>Prefer modern syntax</strong> and avoid shipping transpiled code with polyfills to browsers that do not need them.",
        "<strong>Minify and compress</strong> as the last step, not the first.",
        "<strong>Measure with a bundle analyzer</strong> - the largest contributors are frequently not the ones you expect."
      ]
    },
    {
      "h2": "Beautifying minified code",
      "id": "beautify"
    },
    {
      "p": "Beautifying restores formatting to minified JavaScript, which is useful for reading a third-party library or investigating something in production. It restores structure, not information:"
    },
    {
      "ul": [
        "<strong>Indentation and line breaks</strong> come back.",
        "<strong>Comments do not.</strong> They were removed permanently.",
        "<strong>Original variable names do not</strong> if the code was renamed - <code>a</code>, <code>b</code>, <code>c</code> is what you get.",
        "<strong>Module structure</strong> is generally unrecoverable after bundling."
      ]
    },
    {
      "callout": "<strong>Everything runs in your browser.</strong> Your code and files are processed entirely on your own device - nothing is uploaded, logged or stored."
    }
  ],
  "faq": [
    {
      "q": "What does minifying JavaScript do?",
      "a": "It removes comments and unnecessary whitespace, and in full-featured minifiers renames local variables to single characters. The code behaves identically; the sample on this page is 41.6% smaller."
    },
    {
      "q": "Does this tool rename variables?",
      "a": "Yes, local variables and function parameters, using Terser's scope analysis. Top-level names stay as written, because other scripts on the page may refer to them. License comments that start with /*! or contain @license are kept."
    },
    {
      "q": "Does minification change how my code behaves?",
      "a": "It should not. Whitespace and comment removal is entirely safe. More aggressive transformations such as renaming and dead code elimination are safe in almost all cases, but can break code that inspects function names or uses eval."
    },
    {
      "q": "What is a source map?",
      "a": "A file linking minified code back to the original source, so browser developer tools show readable code, correct line numbers and original variable names while debugging. Without one, a production stack trace pointing to line 1 column 4823 tells you almost nothing."
    },
    {
      "q": "Should I deploy source maps publicly?",
      "a": "It is a trade-off. Public maps make debugging production issues straightforward and also expose your original source to anyone who looks. A common compromise is uploading maps to your error tracking service without serving them from the site."
    },
    {
      "q": "Why does JavaScript size matter more than image size?",
      "a": "Because JavaScript must be parsed, compiled and executed on the main thread, not merely downloaded and decoded. On a mid-range phone, processing can take several times longer than downloading, which is why bundle size hurts mobile performance disproportionately."
    },
    {
      "q": "What reduces bundle size more than minification?",
      "a": "Auditing dependencies and code splitting. A single convenience library can outweigh all your own code, and shipping every route's JavaScript to every visitor is far more costly than any amount of whitespace. Use a bundle analyzer - the biggest contributors are rarely the expected ones."
    },
    {
      "q": "Can I recover the original code from minified JavaScript?",
      "a": "Only partially. Beautifying restores indentation and line breaks, but comments are gone permanently and renamed variables stay as single letters. Module structure is generally unrecoverable after bundling."
    }
  ],
  "related": [
    "developer/css-minifier",
    "developer/json-formatter",
    "developer/regex-tester",
    "developer/color-picker",
    "developer/meta-tag-generator",
    "developer/image-base64",
    "developer/hex-rgb",
    "security/base64"
  ]
};

export default content;
