// Pure helpers for the image tools (compress, resize, convert, PDF to JPG).
// No DOM here: the components do the canvas work, these do the arithmetic and
// naming, so tests and tools/figures/*.mts can use them under Node.

export type OutputFormat = "jpeg" | "png" | "webp";

export const FORMATS: Record<OutputFormat, { mime: string; ext: string; label: string; lossy: boolean }> = {
  jpeg: { mime: "image/jpeg", ext: "jpg", label: "JPG", lossy: true },
  png: { mime: "image/png", ext: "png", label: "PNG", lossy: false },
  webp: { mime: "image/webp", ext: "webp", label: "WebP", lossy: true },
};

/** Largest side and pixel count we ask a canvas for. Browsers fail (toBlob gives null) beyond their own limits, which are lower on phones. */
export const MAX_SIDE = 16384;
export const MAX_PIXELS = 16384 * 16384;

/** Upload size caps, checked before any decoding. */
export const MAX_IMAGE_BYTES = 50 * 1024 * 1024;
export const MAX_PDF_BYTES = 100 * 1024 * 1024;

/* ------------------------------------------------------------- Formats */

const INPUT_TYPES: Record<string, string> = {
  "image/jpeg": "JPG",
  "image/jpg": "JPG",
  "image/pjpeg": "JPG",
  "image/png": "PNG",
  "image/webp": "WebP",
  "image/gif": "GIF",
  "image/bmp": "BMP",
  "image/x-ms-bmp": "BMP",
  "image/avif": "AVIF",
};

const INPUT_EXTS: Record<string, string> = {
  jpg: "JPG",
  jpeg: "JPG",
  jfif: "JPG",
  png: "PNG",
  webp: "WebP",
  gif: "GIF",
  bmp: "BMP",
  avif: "AVIF",
};

/** File extension in lower case, without the dot ("" when there is none). */
export function extensionOf(name: string): string {
  const base = name.split(/[\\/]/).pop() ?? "";
  const i = base.lastIndexOf(".");
  return i > 0 ? base.slice(i + 1).toLowerCase() : "";
}

/** Name without its extension: "holiday.photo.JPG" -> "holiday.photo". */
export function baseName(name: string): string {
  const base = name.split(/[\\/]/).pop() ?? "";
  const i = base.lastIndexOf(".");
  const stem = i > 0 ? base.slice(0, i) : base;
  return stem.trim() || "image";
}

/**
 * The input format label ("JPG", "PNG", ...) for a file we accept, or null.
 * The MIME type wins; the extension is the fallback because some systems
 * report an empty type for AVIF or BMP files.
 */
export function inputFormat(type: string, name: string): string | null {
  const t = (type || "").toLowerCase();
  if (INPUT_TYPES[t]) return INPUT_TYPES[t];
  if (t && !t.startsWith("image/") && t !== "application/octet-stream") return null;
  return INPUT_EXTS[extensionOf(name)] ?? null;
}

/** Output format matching an input label; formats the canvas cannot write become PNG. */
export function sameFormat(label: string | null): OutputFormat {
  if (label === "JPG") return "jpeg";
  if (label === "WebP") return "webp";
  return "png";
}

/** The format a MIME type stands for, or null (used to spot a browser that wrote PNG instead of WebP). */
export function formatOfMime(mime: string): OutputFormat | null {
  const m = (mime || "").toLowerCase();
  for (const k of Object.keys(FORMATS) as OutputFormat[]) if (FORMATS[k].mime === m) return k;
  return null;
}

/** "photo.png" + webp -> "photo.webp"; with a suffix, "photo-compressed.webp". */
export function outputName(name: string, format: OutputFormat, suffix = ""): string {
  return baseName(name) + suffix + "." + FORMATS[format].ext;
}

/** "report.pdf", page 3 of 12, jpeg -> "report-page-03.jpg" (zero padded so files sort in page order). */
export function pageFileName(pdfName: string, page: number, pageCount: number, format: OutputFormat): string {
  const width = String(Math.max(pageCount, 1)).length;
  return `${baseName(pdfName)}-page-${String(page).padStart(width, "0")}.${FORMATS[format].ext}`;
}

/** Quality slider (1-100) to the 0-1 value canvas.toBlob takes. */
export function qualityArg(percent: number): number {
  return Math.min(100, Math.max(1, Math.round(percent))) / 100;
}

/* --------------------------------------------------------------- Sizes */

export type SizeParts = { value: number; unit: "bytes" | "KB" | "MB" | "GB"; decimals: number };

/**
 * A file size split for display, in binary units (1 KB = 1,024 bytes), the way
 * Windows reports sizes. Under 1 KB in whole bytes; KB and MB to 1 decimal
 * below 100 and whole numbers above; GB to 2 decimals.
 */
export function sizeParts(bytes: number): SizeParts {
  const b = Math.max(0, bytes || 0);
  if (b < 1024) return { value: Math.round(b), unit: "bytes", decimals: 0 };
  const units = ["KB", "MB", "GB"] as const;
  // Decimals follow the value as it will display, so 99.96 KB shows "100 KB", not "100.0 KB".
  const decimalsFor = (v: number, u: number) => (units[u] === "GB" ? 2 : Number(v.toFixed(1)) < 100 ? 1 : 0);
  let v = b / 1024;
  let u = 0;
  // Promote when the value would display as 1,024 or more in this unit (1023.6 KB shows "1.0 MB", not "1,024 KB").
  while (u < units.length - 1 && Number(v.toFixed(decimalsFor(v, u))) >= 1024) {
    v /= 1024;
    u++;
  }
  return { value: v, unit: units[u], decimals: decimalsFor(v, u) };
}

/** Plain-text size, fixed US format (for figure scripts and tests): "1.5 MB". */
export function sizeText(bytes: number): string {
  const p = sizeParts(bytes);
  const fixed = p.value.toFixed(p.decimals);
  const [int, frac] = fixed.split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return (frac ? `${grouped}.${frac}` : grouped) + " " + p.unit;
}

/** Percentage saved going from `before` to `after` bytes. Negative when the new file is bigger. */
export function savedPercent(before: number, after: number): number {
  if (!(before > 0)) return 0;
  return ((before - after) / before) * 100;
}

/* ---------------------------------------------------------- Dimensions */

export type Size = { width: number; height: number };

const px = (n: number) => Math.max(1, Math.round(n));

/** Height that keeps the aspect ratio for a new width. */
export function heightForWidth(orig: Size, width: number): number {
  return px((width * orig.height) / orig.width);
}

/** Width that keeps the aspect ratio for a new height. */
export function widthForHeight(orig: Size, height: number): number {
  return px((height * orig.width) / orig.height);
}

/**
 * Target size from typed width/height. With the ratio locked, whichever side
 * was typed last (`driver`) sets the other; a blank or zero side is filled
 * from the other one. Unlocked, a blank side keeps the original.
 */
export function resizeByPixels(orig: Size, width: number, height: number, lock: boolean, driver: "width" | "height" = "width"): Size {
  const w = width > 0 ? width : 0;
  const h = height > 0 ? height : 0;
  if (lock) {
    if (driver === "width" && w) return { width: px(w), height: heightForWidth(orig, w) };
    if (driver === "height" && h) return { width: widthForHeight(orig, h), height: px(h) };
    if (w) return { width: px(w), height: heightForWidth(orig, w) };
    if (h) return { width: widthForHeight(orig, h), height: px(h) };
    return { ...orig };
  }
  return { width: w ? px(w) : orig.width, height: h ? px(h) : orig.height };
}

/** Both sides scaled by `percent` (50 = half), rounded to whole pixels, at least 1. */
export function resizeByPercent(orig: Size, percent: number): Size {
  const f = Math.max(0, percent) / 100;
  return { width: px(orig.width * f), height: px(orig.height * f) };
}

/** Why a target size cannot be drawn, or null when it is fine. */
export function sizeProblem(size: Size): string | null {
  if (!(size.width >= 1 && size.height >= 1)) return "Enter a width and height of at least 1 pixel.";
  if (size.width > MAX_SIDE || size.height > MAX_SIDE)
    return `That is too large for a browser canvas. Keep each side at or below 16,384 pixels.`;
  if (size.width * size.height > MAX_PIXELS) return "That image has too many pixels for a browser canvas. Choose a smaller size.";
  return null;
}

/** Megapixels, e.g. 4000 x 3000 -> 12. */
export function megapixels(size: Size): number {
  return (size.width * size.height) / 1e6;
}

/** Simplified aspect ratio, e.g. 1920 x 1080 -> "16:9". */
export function aspectRatio(size: Size): string {
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
  const w = Math.round(size.width);
  const h = Math.round(size.height);
  if (!(w > 0 && h > 0)) return "-";
  const g = gcd(w, h);
  return `${w / g}:${h / g}`;
}

/* ----------------------------------------------------------------- PDF */

/** PDF sizes are in points, 72 to the inch, so the render scale for a DPI is DPI / 72. */
export const PDF_POINTS_PER_INCH = 72;

export function pdfScale(dpi: number): number {
  return dpi / PDF_POINTS_PER_INCH;
}

/** Pixel size of a page rendered at `dpi`; pdf.js viewports are in CSS pixels and we floor them as pdf.js does. */
export function pdfPagePixels(widthPt: number, heightPt: number, dpi: number): Size {
  const s = pdfScale(dpi);
  return { width: Math.max(1, Math.floor(widthPt * s)), height: Math.max(1, Math.floor(heightPt * s)) };
}

/** Largest DPI (whole number, at most `dpi`) that keeps a page inside the canvas limits. */
export function safeDpi(widthPt: number, heightPt: number, dpi: number): number {
  let d = Math.max(1, Math.floor(dpi));
  while (d > 1 && sizeProblem(pdfPagePixels(widthPt, heightPt, d))) d--;
  return d;
}

export const DPI_OPTIONS = [72, 96, 150, 200, 300] as const;

/* ----------------------------------------------------------- Compressor */

/** Longest-side caps offered by the compressor (0 = off). */
export const MAX_SIDE_OPTIONS = [0, 2560, 1920, 1280, 1024] as const;

/** Scale down so the longest side is at most `maxSide`; never enlarges. `maxSide` 0 means no limit. */
export function fitWithin(orig: Size, maxSide: number): Size {
  if (!(maxSide > 0) || Math.max(orig.width, orig.height) <= maxSide) return { width: orig.width, height: orig.height };
  return orig.width >= orig.height
    ? { width: Math.round(maxSide), height: heightForWidth(orig, maxSide) }
    : { width: widthForHeight(orig, maxSide), height: Math.round(maxSide) };
}

export type CompressOutcome = {
  /** Hand back the original file unchanged instead of the new encode. */
  keepOriginal: boolean;
  /** Bytes of what the visitor will download. */
  bytes: number;
  /** Percentage saved against the original, never negative when the format is unchanged. */
  savedPct: number;
  /** The result is bigger than the original (only possible when the format changed). */
  larger: boolean;
};

/**
 * The "never bigger" rule. When the output format matches the input format
 * and the new file is not smaller, the original is kept and reported as 0%
 * saved. When the format changed the visitor asked for a conversion, so the
 * new file is kept even if it is larger, and flagged as such.
 */
export function compressOutcome(origBytes: number, origFormat: OutputFormat | null, outBytes: number, outFormat: OutputFormat): CompressOutcome {
  const sameFmt = origFormat === outFormat;
  if (sameFmt && outBytes >= origBytes) return { keepOriginal: true, bytes: origBytes, savedPct: 0, larger: false };
  const saved = savedPercent(origBytes, outBytes);
  return { keepOriginal: false, bytes: outBytes, savedPct: Math.max(0, saved), larger: outBytes > origBytes };
}

/* ---------------------------------------------------------------- Batch */

/** Batch caps: files per list, and decoded pixels across the list (each pixel takes 4 bytes of memory). */
export const MAX_BATCH_FILES = 20;
export const MAX_BATCH_PIXELS = 400_000_000;

/**
 * Make file names unique for a ZIP, keeping their order: the first
 * "photo.jpg" stays, later ones become "photo-1.jpg", "photo-2.jpg", skipping
 * any name already taken. Case-insensitive, since Windows and macOS are.
 */
export function uniqueNames(names: string[]): string[] {
  const taken = new Set<string>();
  return names.map((name) => {
    const dot = name.lastIndexOf(".");
    const stem = dot > 0 ? name.slice(0, dot) : name;
    const ext = dot > 0 ? name.slice(dot) : "";
    let candidate = name;
    for (let n = 1; taken.has(candidate.toLowerCase()); n++) candidate = `${stem}-${n}${ext}`;
    taken.add(candidate.toLowerCase());
    return candidate;
  });
}

export type BatchSummary = { count: number; before: number; after: number; savedBytes: number; savedPct: number };

/** Totals over the finished files: bytes before and after, and the saving (negative if the list grew). */
export function batchSummary(files: { before: number; after: number }[]): BatchSummary {
  const before = files.reduce((s, f) => s + f.before, 0);
  const after = files.reduce((s, f) => s + f.after, 0);
  return { count: files.length, before, after, savedBytes: before - after, savedPct: savedPercent(before, after) };
}

/**
 * Auto quality: the lowest mozjpeg/libwebp quality in AUTO_Q_MIN-AUTO_Q_MAX
 * whose output keeps an SSIM (src/formulas/ssim.ts) of at least AUTO_SSIM
 * against the input pixels. Chosen with tools/dev/image-bench.mts on
 * 2026-11-30: AUTO_SSIM is the SSIM TinyPNG's output scored on the owner's
 * reference screenshot (0.9875), so Auto never settles below that level. The
 * floor of 50 is a judgment call: below it mozjpeg rings visibly around text
 * in screenshots even when the SSIM still passes.
 */
export const AUTO_SSIM = 0.9875;
export const AUTO_Q_MIN = 50;
export const AUTO_Q_MAX = 90;
