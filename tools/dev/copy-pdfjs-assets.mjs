// Copy the PDF.js data files the PDF to JPG page loads on demand into
// public/pdfjs/<version>/: character maps (CJK and other non-embedded CID
// fonts), standard font data (PDFs that use the 14 standard fonts without
// embedding them), the image decoders as WebAssembly (JPEG 2000, JBIG2 scans)
// and the ICC profile. Re-run after upgrading pdfjs-dist; the version in the
// path keeps caches correct. Run: node tools/dev/copy-pdfjs-assets.mjs
import { cpSync, existsSync, readFileSync, rmSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../..");
const pkg = path.join(root, "node_modules/pdfjs-dist");
const { version } = JSON.parse(readFileSync(path.join(pkg, "package.json"), "utf8"));
const outBase = path.join(root, "public/pdfjs");
if (existsSync(outBase)) rmSync(outBase, { recursive: true });
for (const dir of ["cmaps", "standard_fonts", "wasm", "iccs"]) {
  cpSync(path.join(pkg, dir), path.join(outBase, version, dir), { recursive: true });
}
// The worker is served as a plain static file too, so the bundler never has to
// resolve it (a package path in new URL() hung the Turbopack production build).
cpSync(path.join(pkg, "legacy/build/pdf.worker.min.mjs"), path.join(outBase, version, "pdf.worker.min.mjs"));
console.log(`Copied pdfjs-dist ${version} data to public/pdfjs/${version}/`);
