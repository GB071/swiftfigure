// Figures for src/content/developer/js-minifier.ts and css-minifier.ts: the
// savings on each page's own sample, from the same minifiers the pages use.
// Run: node tools/figures/minifiers.mts
import { loadCssMinifier, minifyJs } from "../../src/formulas/minify-lib.ts";

const JS_SAMPLE =
  '// Sample JavaScript\nfunction greet(name) {\n  // Build the message\n  var message = "Hello, " + name + "!";\n  console.log(message);\n  return message;\n}\n\nconst users = ["Alice", "Bob", "Charlie"];\nusers.forEach(function(u) {\n  greet(u);\n});';
const CSS_SAMPLE =
  "/* Sample CSS */\n.container {\n  width: 100%;\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 16px 24px;\n}\n\n.card { background: white; border-radius: 12px; padding: 20px; }\n.card:hover { transform: translateY(-2px); }";
const pct = (a: number, b: number) => ((1 - b / a) * 100).toFixed(1) + "%";

const js = await minifyJs(JS_SAMPLE);
console.log(`JS sample: ${JS_SAMPLE.length} -> ${js.length} chars, ${pct(JS_SAMPLE.length, js.length)} smaller`);
console.log(js);
const css = (await loadCssMinifier())(CSS_SAMPLE);
console.log(`CSS sample: ${CSS_SAMPLE.length} -> ${css.length} chars, ${pct(CSS_SAMPLE.length, css.length)} smaller`);
console.log(css);
console.log("Table rows:", await minifyJs("function f(){ if (false) { x(); } return 1; }"), "|", await minifyJs("function g(){ const x = 5; use(x); }"), "|", (await loadCssMinifier())("a{color:#FFFFFF;margin:0px;font-size:0.5em}"));
