// Image compressor benchmark. Runs the SAME encoder module the pages use
// (src/calculators/image/encoders.ts: mozjpeg, libwebp, image-q + oxipng) in
// Node, and uses local Chrome (puppeteer-core) for what the browser does on
// the page: decoding, the canvas encoder baseline and resizing. Quality is
// measured with the same SSIM function as the page (src/formulas/ssim.ts).
//
// Run: node tools/dev/image-bench.mts
//
// Samples are generated here (synthetic, no downloads): a phone-sized UI
// screenshot saved as JPEG q90 (like a messaging-app file), the same
// screenshot as PNG, and a synthetic photo-like image saved as JPEG q92.
// Reference pairs: put an original <name>.<ext> and TinyPNG's output
// <name>.tinypng.<ext> in .bench/ (gitignored); every pair found is measured.
import { createRequire } from "node:module";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { compressOutcome, savedPercent, sizeText, type OutputFormat } from "../../src/formulas/image.ts";
import { ssimRgba, searchQuality } from "../../src/formulas/ssim.ts";
import { AUTO_SSIM, AUTO_Q_MIN, AUTO_Q_MAX } from "../../src/formulas/image.ts";

const ROOT = path.resolve(import.meta.dirname, "../..");
const require = createRequire(path.join(ROOT, "package.json"));
const puppeteer = require("puppeteer-core");
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";

// ---- Node setup: ImageData global and the wasm modules (the browser fetches them itself).
class NodeImageData {
  data: Uint8ClampedArray;
  width: number;
  height: number;
  constructor(data: Uint8ClampedArray, width: number, height: number) {
    this.data = data;
    this.width = width;
    this.height = height;
  }
}
(globalThis as unknown as { ImageData: unknown }).ImageData = NodeImageData;
const wasm = (p: string) => WebAssembly.compile(readFileSync(require.resolve(p)));
const jpegEnc = await import("@jsquash/jpeg/encode.js");
await jpegEnc.init(await wasm("@jsquash/jpeg/codec/enc/mozjpeg_enc.wasm"));
const webpEnc = await import("@jsquash/webp/encode.js");
await webpEnc.init(await wasm("@jsquash/webp/codec/enc/webp_enc_simd.wasm"));
const oxi = await import("@jsquash/oxipng/optimise.js");
await oxi.init(await wasm("@jsquash/oxipng/codec/pkg/squoosh_oxipng_bg.wasm"));
const { encodePixels } = await import("../../src/calculators/image/encoders.ts");

// ---- Chrome: sample generation, decoding, canvas encoder, resizing.
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage();
const b64 = (u: ArrayBufferView | ArrayBuffer) =>
  (u instanceof ArrayBuffer ? Buffer.from(u) : Buffer.from(u.buffer, u.byteOffset, u.byteLength)).toString("base64");
const unb64 = (s: string) => new Uint8ClampedArray(Buffer.from(s, "base64"));

const UI_HTML = `<!doctype html><html><head><meta name=viewport content="width=device-width"><style>
body{margin:0;font:15px/1.5 system-ui,Segoe UI,Arial;color:#1f2937;background:#fff}
.bar{background:#4f46e5;color:#fff;padding:14px 16px;font-weight:700;font-size:18px}
.card{margin:14px 16px;padding:14px;border:1px solid #e5e7eb;border-radius:12px;box-shadow:0 1px 3px #0001}
.row{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #f1f5f9}
.pill{display:inline-block;padding:4px 10px;border-radius:99px;background:#eef2ff;color:#4338ca;margin:2px;font-size:13px}
.btn{display:block;text-align:center;background:#10b981;color:#fff;border-radius:10px;padding:12px;font-weight:600;margin-top:10px}
.chart{height:140px;border-radius:10px;background:conic-gradient(#4f46e5 0 62%,#f59e0b 62% 85%,#ec4899 85%)}
h2{font-size:17px;margin:4px 0 8px} p{margin:6px 0;color:#4b5563}
</style></head><body><div class=bar>Loan Calculator</div>
${Array.from({ length: 4 }, (_, k) => `<div class=card><h2>Section ${k + 1}: monthly payment breakdown</h2>
<div class=row><span>Loan amount</span><b>$${(25000 + k * 7350).toLocaleString("en-US")}</b></div>
<div class=row><span>Interest rate</span><b>${(5.25 + k * 0.6).toFixed(2)}%</b></div>
<div class=row><span>Term</span><b>${36 + k * 12} months</b></div>
${k === 1 ? "<div class=chart></div>" : ""}
<p>Payments are worked out with the standard amortization formula. Each payment covers the interest for the month first; the rest reduces the balance.</p>
<span class=pill>Car</span><span class=pill>Personal</span><span class=pill>Student</span><span class=pill>Home</span>
<div class=btn>Calculate payment</div></div>`).join("")}
</body></html>`;

type Sample = { name: string; bytes: Uint8Array; mime: string; ref?: { bytes: Uint8Array; mime: string } };

async function makeSamples(): Promise<Sample[]> {
  await page.setViewport({ width: 358, height: 800, deviceScaleFactor: 2 });
  await page.setContent(UI_HTML, { waitUntil: "load" });
  const shotJpg = await page.screenshot({ type: "jpeg", quality: 90 });
  const shotPng = await page.screenshot({ type: "png" });
  await page.setViewport({ width: 800, height: 600, deviceScaleFactor: 1 });
  const photo: string = await page.evaluate(() => {
    // Deterministic photo-like image: smooth gradients, soft shapes, fine noise.
    let seed = 12345;
    const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
    const c = document.createElement("canvas");
    c.width = 2000;
    c.height = 1500;
    const x = c.getContext("2d")!;
    const g = x.createLinearGradient(0, 0, 0, 1500);
    g.addColorStop(0, "#7fb2e5");
    g.addColorStop(0.55, "#e9d8b4");
    g.addColorStop(1, "#4a6b3a");
    x.fillStyle = g;
    x.fillRect(0, 0, 2000, 1500);
    x.filter = "blur(18px)";
    for (let i = 0; i < 90; i++) {
      x.fillStyle = `hsla(${Math.floor(rnd() * 360)},${30 + rnd() * 40}%,${30 + rnd() * 40}%,0.55)`;
      x.beginPath();
      x.arc(rnd() * 2000, 600 + rnd() * 900, 30 + rnd() * 220, 0, Math.PI * 2);
      x.fill();
    }
    x.filter = "none";
    const img = x.getImageData(0, 0, 2000, 1500);
    for (let i = 0; i < img.data.length; i += 4) {
      const n = (rnd() - 0.5) * 8;
      img.data[i] += n;
      img.data[i + 1] += n;
      img.data[i + 2] += n;
    }
    x.putImageData(img, 0, 0);
    return c.toDataURL("image/jpeg", 0.92).split(",")[1];
  });
  const samples: Sample[] = [
    { name: "ui-screenshot.jpg (716x1600, Chrome JPEG q90)", bytes: new Uint8Array(shotJpg), mime: "image/jpeg" },
    { name: "ui-screenshot.png (716x1600)", bytes: new Uint8Array(shotPng), mime: "image/png" },
    { name: "photo.jpg (2000x1500 synthetic, JPEG q92)", bytes: new Uint8Array(Buffer.from(photo, "base64")), mime: "image/jpeg" },
  ];
  // Reference pairs from .bench/
  const dir = path.join(ROOT, ".bench");
  if (existsSync(dir)) {
    const files = readdirSync(dir);
    const mimeOf = (f: string) => (/\.png$/i.test(f) ? "image/png" : /\.webp$/i.test(f) ? "image/webp" : "image/jpeg");
    for (const f of files) {
      const m = f.match(/^(.*)\.tinypng\.(\w+)$/i);
      if (!m) continue;
      const orig = files.find((o) => o !== f && o.startsWith(m[1] + ".") && !o.includes(".tinypng."));
      if (!orig) continue;
      samples.push({
        name: `.bench/${orig}`,
        bytes: new Uint8Array(readFileSync(path.join(dir, orig))),
        mime: mimeOf(orig),
        ref: { bytes: new Uint8Array(readFileSync(path.join(dir, f))), mime: mimeOf(f) },
      });
    }
  }
  return samples;
}

/** Decode in Chrome (EXIF-oriented), over white when `white`. */
async function decode(bytes: Uint8Array, mime: string, white: boolean) {
  const r: { w: number; h: number; px: string } = await page.evaluate(
    async (s: string, m: string, wh: boolean) => {
      const blob = new Blob([Uint8Array.from(atob(s), (ch) => ch.charCodeAt(0))], { type: m });
      const bmp = await createImageBitmap(blob, { imageOrientation: "from-image" });
      const c = document.createElement("canvas");
      c.width = bmp.width;
      c.height = bmp.height;
      const x = c.getContext("2d")!;
      if (wh) {
        x.fillStyle = "#fff";
        x.fillRect(0, 0, c.width, c.height);
      }
      x.drawImage(bmp, 0, 0);
      const d = x.getImageData(0, 0, c.width, c.height).data;
      let bin = "";
      for (let i = 0; i < d.length; i += 0x8000) bin += String.fromCharCode(...d.subarray(i, i + 0x8000));
      return { w: c.width, h: c.height, px: btoa(bin) };
    },
    b64(bytes),
    mime,
    white,
  );
  return { width: r.w, height: r.h, rgba: unb64(r.px) };
}

/** The browser's canvas encoder (the old behavior) at quality q. */
async function canvasEncode(rgba: Uint8ClampedArray, w: number, h: number, mime: string, q: number): Promise<Uint8Array> {
  const out: string = await page.evaluate(
    async (s: string, ww: number, hh: number, m: string, qq: number) => {
      const c = document.createElement("canvas");
      c.width = ww;
      c.height = hh;
      c.getContext("2d")!.putImageData(new ImageData(Uint8ClampedArray.from(atob(s), (ch) => ch.charCodeAt(0)), ww, hh), 0, 0);
      const blob: Blob = await new Promise((res) => c.toBlob((b) => res(b!), m, qq / 100));
      const u = new Uint8Array(await blob.arrayBuffer());
      let bin = "";
      for (let i = 0; i < u.length; i += 0x8000) bin += String.fromCharCode(...u.subarray(i, i + 0x8000));
      return btoa(bin);
    },
    b64(rgba),
    w,
    h,
    mime,
    q,
  );
  return new Uint8Array(Buffer.from(out, "base64"));
}

const fmt = (n: number, d = 4) => n.toFixed(d);
const pct = (before: number, after: number) => `${savedPercent(before, after) >= 0 ? "-" : "+"}${Math.abs(savedPercent(before, after)).toFixed(1)}%`;

const samples = await makeSamples();
console.log(`SSIM threshold for Auto: ${AUTO_SSIM}, quality search ${AUTO_Q_MIN}-${AUTO_Q_MAX}\n`);

for (const s of samples) {
  const white = s.mime === "image/jpeg";
  const src = await decode(s.bytes, s.mime, true);
  const inFmt: OutputFormat = s.mime === "image/png" ? "png" : s.mime === "image/webp" ? "webp" : "jpeg";
  console.log(`== ${s.name}: ${src.width}x${src.height}, ${s.bytes.length} bytes (${sizeText(s.bytes.length)})`);
  console.log("setting".padEnd(30) + "bytes".padStart(10) + "change".padStart(9) + "SSIM".padStart(9) + "  never-larger rule");
  const row = async (label: string, out: Uint8Array, outMime: string) => {
    const dec = await decode(out, outMime, true);
    const score = ssimRgba(src.rgba, dec.rgba, src.width, src.height);
    const outFmt: OutputFormat = outMime === "image/png" ? "png" : outMime === "image/webp" ? "webp" : "jpeg";
    const o = compressOutcome(s.bytes.length, inFmt, out.length, outFmt);
    console.log(
      label.padEnd(30) + String(out.length).padStart(10) + pct(s.bytes.length, out.length).padStart(9) + fmt(score).padStart(9) + "  " + (o.keepOriginal ? "keeps original" : "uses new file"),
    );
    return score;
  };
  if (s.ref) await row("REFERENCE (TinyPNG)", s.ref.bytes, s.ref.mime);
  const lossyInput = white;
  // Canvas baseline (what the page did before the wasm encoders).
  await row("canvas JPEG q75 (browser)", await canvasEncode(src.rgba, src.width, src.height, "image/jpeg", 75), "image/jpeg");
  for (const q of s.ref ? [40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90] : [60, 70, 75, 80, 85]) {
    await row(`mozjpeg q${q}`, new Uint8Array(await encodePixels("mozjpeg", src.rgba.slice(), src.width, src.height, q)), "image/jpeg");
  }
  // Auto: same search as the page.
  const cache = new Map<number, Uint8Array>();
  const autoQ = await searchQuality(
    async (q) => {
      const out = new Uint8Array(await encodePixels("mozjpeg", src.rgba.slice(), src.width, src.height, q));
      cache.set(q, out);
      const dec = await decode(out, "image/jpeg", true);
      return ssimRgba(src.rgba, dec.rgba, src.width, src.height);
    },
    AUTO_SSIM,
    AUTO_Q_MIN,
    AUTO_Q_MAX,
  );
  await row(`mozjpeg Auto (picked q${autoQ})`, cache.get(autoQ)!, "image/jpeg");
  await row("canvas WebP q75 (browser)", await canvasEncode(src.rgba, src.width, src.height, "image/webp", 75), "image/webp");
  await row("libwebp q75", new Uint8Array(await encodePixels("webp", src.rgba.slice(), src.width, src.height, 75)), "image/webp");
  if (!lossyInput || s.mime === "image/png") {
    await row("canvas PNG (browser)", await canvasEncode(src.rgba, src.width, src.height, "image/png", 100), "image/png");
    await row("PNG 256 colors + oxipng", new Uint8Array(await encodePixels("png-quant", src.rgba.slice(), src.width, src.height, 0)), "image/png");
    await row("PNG lossless (oxipng)", new Uint8Array(await encodePixels("png-lossless", src.rgba.slice(), src.width, src.height, 0)), "image/png");
  }
  console.log("");
}

// ---- Resize quality: 25% downscale of the photo, against an exact 4x4 box-filter reference.
{
  const photo = samples[2];
  const src = await decode(photo.bytes, photo.mime, true);
  const W = src.width / 4;
  const H = src.height / 4;
  const ref = new Uint8ClampedArray(W * H * 4);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++)
      for (let c = 0; c < 4; c++) {
        let sum = 0;
        for (let dy = 0; dy < 4; dy++) for (let dx = 0; dx < 4; dx++) sum += src.rgba[((y * 4 + dy) * src.width + x * 4 + dx) * 4 + c];
        ref[(y * W + x) * 4 + c] = Math.round(sum / 16);
      }
  const res: Record<string, string> = await page.evaluate(
    async (s: string, sw: number, sh: number, w: number, h: number) => {
      const bytes = Uint8ClampedArray.from(atob(s), (ch) => ch.charCodeAt(0));
      const base = document.createElement("canvas");
      base.width = sw;
      base.height = sh;
      base.getContext("2d")!.putImageData(new ImageData(bytes, sw, sh), 0, 0);
      const grab = (c: HTMLCanvasElement) => {
        const d = c.getContext("2d")!.getImageData(0, 0, w, h).data;
        let bin = "";
        for (let i = 0; i < d.length; i += 0x8000) bin += String.fromCharCode(...d.subarray(i, i + 0x8000));
        return btoa(bin);
      };
      const one = (q: ImageSmoothingQuality | "off") => {
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        const x = c.getContext("2d")!;
        x.imageSmoothingEnabled = q !== "off";
        if (q !== "off") x.imageSmoothingQuality = q;
        x.drawImage(base, 0, 0, w, h);
        return grab(c);
      };
      // Halve repeatedly with "high" until within 2x, then the last step.
      const steps = () => {
        let cur: HTMLCanvasElement = base;
        let cw = sw, ch = sh;
        while (cw / 2 >= w && ch / 2 >= h) {
          const n = document.createElement("canvas");
          n.width = Math.round(cw / 2);
          n.height = Math.round(ch / 2);
          const x = n.getContext("2d")!;
          x.imageSmoothingQuality = "high";
          x.drawImage(cur, 0, 0, n.width, n.height);
          cur = n;
          cw = n.width;
          ch = n.height;
        }
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        const x = c.getContext("2d")!;
        x.imageSmoothingQuality = "high";
        x.drawImage(cur, 0, 0, w, h);
        return grab(c);
      };
      return { off: one("off"), low: one("low"), high: one("high"), steps: steps() };
    },
    b64(src.rgba),
    src.width,
    src.height,
    W,
    H,
  );
  console.log(`== Resize ${src.width}x${src.height} to ${W}x${H}: SSIM against an exact box-filter downscale`);
  for (const [k, label] of [
    ["off", "no smoothing (nearest)"],
    ["low", "canvas, smoothing low"],
    ["high", "canvas, smoothing high (used)"],
    ["steps", "halving steps, high"],
  ] as const)
    console.log(label.padEnd(32) + fmt(ssimRgba(ref, unb64(res[k]), W, H)).padStart(9));
}

await browser.close();
