// Real minifiers for the JS and CSS minifier pages, loaded on demand so only
// those pages download them (2026-12-10):
// - Terser (BSD-2-Clause, https://terser.org): parses the code, removes dead
//   code, shortens local names and compresses expressions. Also used to
//   beautify, since it re-prints from the parsed code.
// - csso (MIT, https://github.com/css/csso): minifies CSS with structural
//   optimizations (shorter colors and values, merged rules and declarations).
// The earlier hand-written minifiers only removed comments and whitespace.

/** Minified JavaScript. License comments (/*! ... *\/ or @license) are kept. Throws on a syntax error. */
export async function minifyJs(code: string): Promise<string> {
  const { minify } = await import("terser");
  const r = await minify(code, {
    compress: true,
    // Top-level names stay: the code may be one of several scripts on a page.
    mangle: true,
    format: { comments: "some" },
  });
  return r.code ?? "";
}

/** Re-printed, indented JavaScript with comments kept. Throws on a syntax error. */
export async function beautifyJs(code: string): Promise<string> {
  const { minify } = await import("terser");
  const r = await minify(code, { compress: false, mangle: false, format: { beautify: true, comments: "all", indent_level: 2 } });
  return r.code ?? "";
}

/** Minified CSS. Comments starting with /*! are kept. */
export async function loadCssMinifier(): Promise<(css: string) => string> {
  const csso = await import("csso");
  return (css) => csso.minify(css, { restructure: true, comments: "exclamation" }).css;
}
