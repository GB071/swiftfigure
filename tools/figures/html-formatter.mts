// Examples for src/content/developer/html-formatter.ts.
// Run: node tools/figures/html-formatter.mts
// Uses the same functions as the formatter component.
import { beautifyHtml, formatHtml, minifyHtml } from "../../src/formulas/html-format.ts";

const messy = '<div class="card"><h2>Plans</h2><p>Pick a plan.   <a href="/pricing">See <b>all</b> prices</a></p><ul><li>Basic<li>Pro</ul><br><pre>  keep\n    spacing</pre></div>';
console.log("== Input\n" + messy);
console.log("\n== Beautified (2 spaces)\n" + beautifyHtml(messy));
console.log("\n== Minified\n" + minifyHtml(beautifyHtml(messy)));

const page = '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <!-- Page metadata -->\n    <meta charset="utf-8">\n    <title>Pricing</title>\n  </head>\n  <body>\n    <main>\n      <h1>Pricing</h1>\n      <p>Simple plans, <strong>no</strong> contracts.</p>\n    </main>\n  </body>\n</html>\n';
const m = formatHtml(page, "minify");
console.log("\n== Size: indented page vs minified");
console.log(`in ${m.inBytes} B, out ${m.outBytes} B, saved ${(Math.round((1 - m.outBytes / m.inBytes) * 1000) / 10)}%`);
console.log(m.out);

console.log("\n== Stray / unclosed");
const s = formatHtml("<div><span>Note</div></p>", "beautify");
console.log(s.out, "| stray", s.stray, "| unclosed", s.unclosed);

console.log("\n== Inline spacing");
console.log(minifyHtml("<p>\n  <b>one</b>\n  <i>two</i>\n</p>"));
console.log(minifyHtml("<p><b>one</b><i>two</i></p>"));
