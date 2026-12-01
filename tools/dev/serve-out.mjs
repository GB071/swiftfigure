#!/usr/bin/env node
/**
 * Serve the static build in out/ with clean URLs, like Cloudflare Pages:
 * /financial/loan-calculator -> out/financial/loan-calculator.html.
 *
 *   npm run build && node tools/dev/serve-out.mjs [port]   (default 4000)
 */
import fs from "node:fs";
import http from "node:http";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../../out");
const PORT = Number(process.argv[2] || 4000);
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".wasm": "application/wasm", ".css": "text/css", ".json": "application/json",
  ".txt": "text/plain; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon",
  ".webmanifest": "application/manifest+json", ".xml": "application/xml", ".woff2": "font/woff2",
};

/**
 * Next.js 16 on Windows writes prefetch segment files as folders
 * (__next.financial/loan-calculator/__PAGE__.txt) instead of the dotted
 * names the browser requests (__next.financial.loan-calculator.__PAGE__.txt),
 * because its export code only converts "/" and Windows paths use "\".
 * Linux builds (Cloudflare) are correct; map the name here for local tests.
 */
function windowsSegmentPath(p) {
  const m = p.match(/^(.*\/)__next\.([^/]+)\.txt$/);
  if (!m) return null;
  const parts = m[2].split(".");
  if (parts.length < 2) return null;
  return `${m[1]}__next.${parts[0]}/${parts.slice(1).join("/")}.txt`;
}

function resolve(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0]).replace(/\/+$/, "") || "/";
  const seg = windowsSegmentPath(clean);
  const candidates = clean === "/" ? ["index.html"] : [clean, clean + ".html", path.join(clean, "index.html"), ...(seg ? [seg] : [])];
  for (const c of candidates) {
    const f = path.join(ROOT, c);
    if (f.startsWith(ROOT) && fs.existsSync(f) && fs.statSync(f).isFile()) return f;
  }
  return null;
}

http
  .createServer((req, res) => {
    // Never crash: out/ may be deleted and rebuilt while this server runs.
    try {
      const file = resolve(req.url || "/");
      const target = file ?? path.join(ROOT, "404.html");
      if (!fs.existsSync(target)) {
        res.writeHead(503, { "content-type": "text/plain" });
        res.end("Site is rebuilding. Refresh in a few seconds.");
        return;
      }
      res.writeHead(file ? 200 : 404, { "content-type": TYPES[path.extname(target)] || "application/octet-stream" });
      fs.createReadStream(target)
        .on("error", () => res.destroy())
        .pipe(res);
    } catch {
      res.writeHead(500);
      res.end();
    }
  })
  .listen(PORT, () => console.log(`Serving out/ at http://localhost:${PORT}`));
