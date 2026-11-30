#!/usr/bin/env node
/**
 * Build web icons and logos from the untouched originals in brand/original/.
 *
 *   node tools/brand/build-icons.mjs
 *
 * Favicons come from brand/original/favicon-transparent/ (supplied with
 * transparent corners). The first supplied set, in favicon-first-version/,
 * had opaque black corners; clearCorners() below can repair such files and is
 * used automatically if the transparent set is missing. The Apple touch icon
 * is made opaque (corners filled with the icon's edge violet) because iOS
 * shows transparency as black.
 *
 * Writes to public/: favicon.ico (16+32+48), favicon-16/32/48.png,
 * apple-touch-icon.png (180), icon-192.png, icon-512.png, logo.png and
 * logo@3x.png (header, 2x and 3x), og-image.png (1200x630 social card).
 * Node standard library only.
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const ROOT = path.resolve(import.meta.dirname, "../..");
const SRC = path.join(ROOT, "brand/original");
const OUT = path.join(ROOT, "public");

/* ------------------------------------------------------------ PNG decode */

function decodePng(file) {
  const b = fs.readFileSync(file);
  let p = 8;
  let w = 0, h = 0, ct = 0, pal = null, trns = null;
  const idat = [];
  while (p < b.length) {
    const len = b.readUInt32BE(p);
    const type = b.toString("ascii", p + 4, p + 8);
    const d = b.subarray(p + 8, p + 8 + len);
    if (type === "IHDR") {
      w = d.readUInt32BE(0);
      h = d.readUInt32BE(4);
      ct = d[9];
      if (d[8] !== 8 || d[12] !== 0) throw new Error(`${file}: only 8-bit non-interlaced PNG supported`);
    } else if (type === "PLTE") pal = d;
    else if (type === "tRNS") trns = d;
    else if (type === "IDAT") idat.push(d);
    p += 12 + len;
  }
  const bpp = { 6: 4, 2: 3, 3: 1, 0: 1, 4: 2 }[ct];
  if (!bpp) throw new Error(`${file}: color type ${ct} not supported`);
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const stride = w * bpp;
  const px = Buffer.alloc(h * stride);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)];
    const row = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? px[y * stride + x - bpp] : 0;
      const up = y ? px[(y - 1) * stride + x] : 0;
      const c = y && x >= bpp ? px[(y - 1) * stride + x - bpp] : 0;
      let v = row[x];
      if (f === 1) v += a;
      else if (f === 2) v += up;
      else if (f === 3) v += (a + up) >> 1;
      else if (f === 4) {
        const pp = a + up - c, pa = Math.abs(pp - a), pb = Math.abs(pp - up), pc = Math.abs(pp - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? up : c;
      }
      px[y * stride + x] = v & 255;
    }
  }
  // Normalize to RGBA float image.
  const img = { w, h, d: new Float32Array(w * h * 4) };
  for (let i = 0; i < w * h; i++) {
    let r, g, bl, al;
    if (ct === 6) [r, g, bl, al] = px.subarray(i * 4, i * 4 + 4);
    else if (ct === 2) { [r, g, bl] = px.subarray(i * 3, i * 3 + 3); al = 255; }
    else if (ct === 3) { const k = px[i]; r = pal[k * 3]; g = pal[k * 3 + 1]; bl = pal[k * 3 + 2]; al = trns && k < trns.length ? trns[k] : 255; }
    else if (ct === 0) { r = g = bl = px[i]; al = 255; }
    else { r = g = bl = px[i * 2]; al = px[i * 2 + 1]; }
    img.d.set([r, g, bl, al], i * 4);
  }
  return img;
}

/* ------------------------------------------------------------ PNG encode */

const CRC = new Int32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c;
});
function crc32(buf) {
  let c = -1;
  for (const byte of buf) c = CRC[(c ^ byte) & 255] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function encodePng(img) {
  const { w, h, d } = img;
  const raw = Buffer.alloc(h * (w * 4 + 1));
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0;
    for (let x = 0; x < w * 4; x++) raw[y * (w * 4 + 1) + 1 + x] = Math.max(0, Math.min(255, Math.round(d[y * w * 4 + x])));
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr.set([8, 6, 0, 0, 0], 8);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

/* ------------------------------------------------------------ operations */

/**
 * Turn the black corners outside the rounded square transparent. Pixels
 * reachable from the image corners through "not fully icon" pixels are
 * treated as a blend of black and the icon edge; their alpha is recovered
 * from the blue channel (the icon edge is a saturated violet, blue ~ 252).
 */
function clearCorners(img) {
  const { w, h, d } = img;
  const EDGE_BLUE = 252;
  const isBackgroundish = (i) => d[i * 4 + 2] < EDGE_BLUE - 8;
  const seen = new Uint8Array(w * h);
  const stack = [0, w - 1, (h - 1) * w, h * w - 1];
  while (stack.length) {
    const i = stack.pop();
    if (seen[i] || !isBackgroundish(i)) continue;
    seen[i] = 1;
    const x = i % w, y = (i / w) | 0;
    if (x > 0) stack.push(i - 1);
    if (x < w - 1) stack.push(i + 1);
    if (y > 0) stack.push(i - w);
    if (y < h - 1) stack.push(i + w);
  }
  for (let i = 0; i < w * h; i++) {
    if (!seen[i]) continue;
    const a = Math.min(1, d[i * 4 + 2] / EDGE_BLUE);
    if (a < 0.02) { d.set([0, 0, 0, 0], i * 4); continue; }
    d[i * 4] = Math.min(255, d[i * 4] / a);
    d[i * 4 + 1] = Math.min(255, d[i * 4 + 1] / a);
    d[i * 4 + 2] = Math.min(255, d[i * 4 + 2] / a);
    d[i * 4 + 3] = 255 * a;
  }
  return img;
}

/** Composite over a solid color (for opaque icons). */
function flatten(img, [r, g, b]) {
  const { d } = img;
  for (let i = 0; i < d.length; i += 4) {
    const a = d[i + 3] / 255;
    d[i] = d[i] * a + r * (1 - a);
    d[i + 1] = d[i + 1] * a + g * (1 - a);
    d[i + 2] = d[i + 2] * a + b * (1 - a);
    d[i + 3] = 255;
  }
  return img;
}

/** Area-average resample with premultiplied alpha (good for downscaling). */
function resize(img, W, H) {
  const out = { w: W, h: H, d: new Float32Array(W * H * 4) };
  const sx = img.w / W, sy = img.h / H;
  for (let Y = 0; Y < H; Y++) {
    const y0 = Y * sy, y1 = y0 + sy;
    for (let X = 0; X < W; X++) {
      const x0 = X * sx, x1 = x0 + sx;
      let r = 0, g = 0, b = 0, a = 0, area = 0;
      for (let y = Math.floor(y0); y < Math.ceil(y1); y++) {
        const wy = Math.min(y + 1, y1) - Math.max(y, y0);
        for (let x = Math.floor(x0); x < Math.ceil(x1); x++) {
          const wx = Math.min(x + 1, x1) - Math.max(x, x0);
          const k = wx * wy, i = (Math.min(y, img.h - 1) * img.w + Math.min(x, img.w - 1)) * 4;
          const al = img.d[i + 3] / 255;
          r += img.d[i] * al * k; g += img.d[i + 1] * al * k; b += img.d[i + 2] * al * k; a += al * k; area += k;
        }
      }
      const o = (Y * W + X) * 4;
      if (a > 0) out.d.set([r / a, g / a, b / a, (a / area) * 255], o);
    }
  }
  return out;
}

/** Bounding box of pixels with alpha above a threshold. */
function crop(img, pad = 0) {
  let x0 = img.w, y0 = img.h, x1 = -1, y1 = -1;
  for (let y = 0; y < img.h; y++)
    for (let x = 0; x < img.w; x++)
      if (img.d[(y * img.w + x) * 4 + 3] > 8) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(img.w - 1, x1 + pad); y1 = Math.min(img.h - 1, y1 + pad);
  const w = x1 - x0 + 1, h = y1 - y0 + 1, out = { w, h, d: new Float32Array(w * h * 4) };
  for (let y = 0; y < h; y++) out.d.set(img.d.subarray(((y + y0) * img.w + x0) * 4, ((y + y0) * img.w + x0 + w) * 4), y * w * 4);
  return out;
}

/** Place `img` centered on a solid canvas. */
function canvas(W, H, rgb, img) {
  const out = flatten({ w: W, h: H, d: new Float32Array(W * H * 4) }, rgb);
  const ox = Math.round((W - img.w) / 2), oy = Math.round((H - img.h) / 2);
  for (let y = 0; y < img.h; y++)
    for (let x = 0; x < img.w; x++) {
      const s = (y * img.w + x) * 4, o = ((y + oy) * W + x + ox) * 4, a = img.d[s + 3] / 255;
      for (let c = 0; c < 3; c++) out.d[o + c] = img.d[s + c] * a + out.d[o + c] * (1 - a);
    }
  return out;
}

/** ICO containing PNG images (supported by every current browser). */
function ico(pngs) {
  const head = Buffer.alloc(6 + 16 * pngs.length);
  head.writeUInt16LE(0, 0);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(pngs.length, 4);
  let offset = head.length;
  pngs.forEach(({ size, buf }, i) => {
    const e = 6 + i * 16;
    head[e] = size >= 256 ? 0 : size;
    head[e + 1] = size >= 256 ? 0 : size;
    head.writeUInt16LE(1, e + 4);
    head.writeUInt16LE(32, e + 6);
    head.writeUInt32BE(0, e + 8);
    head.writeUInt32LE(buf.length, e + 8);
    head.writeUInt32LE(offset, e + 12);
    offset += buf.length;
  });
  return Buffer.concat([head, ...pngs.map((p) => p.buf)]);
}

/* ------------------------------------------------------------ build */

const write = (name, buf) => {
  fs.writeFileSync(path.join(OUT, name), buf);
  console.log(`  ${name.padEnd(22)} ${(buf.length / 1024).toFixed(1)} KB`);
};
const src = (n) => path.join(SRC, n);

// Icons from the matching original size (best detail).
const TRANSPARENT = path.join(SRC, "favicon-transparent");
const useTransparent = fs.existsSync(path.join(TRANSPARENT, "favicon-512.png"));
const fav = (n) =>
  useTransparent
    ? decodePng(path.join(TRANSPARENT, `favicon-${n}.png`))
    : clearCorners(decodePng(path.join(SRC, "favicon-first-version", `favicon-${n}.png`)));
console.log(`favicons from ${useTransparent ? "favicon-transparent" : "favicon-first-version (corners cleared)"}`);
const f32 = fav(32), f48 = fav(48), f192 = fav(192), f512 = fav(512);
const f16 = useTransparent && fs.existsSync(path.join(TRANSPARENT, "favicon-16.png")) ? fav(16) : resize(f32, 16, 16);
const png16 = encodePng(f16), png32 = encodePng(f32), png48 = encodePng(f48);

console.log("public/:");
write("favicon.ico", ico([{ size: 16, buf: png16 }, { size: 32, buf: png32 }, { size: 48, buf: png48 }]));
write("favicon-16.png", png16);
write("favicon-32.png", png32);
write("favicon-48.png", png48);
write("icon-192.png", encodePng(f192));
write("icon-512.png", encodePng(f512));

// iOS: opaque, corners filled with the icon's own edge violet.
const apple = fav(180);
write("apple-touch-icon.png", encodePng(flatten(apple, [105, 40, 252])));

// Header logo: crop the transparent padding, 2x of a 36 px display height.
const logo = crop(decodePng(src("swiftfigure-logo.png")), 4);
const LOGO_H = 72;
const logoImg = resize(logo, Math.round((logo.w * LOGO_H) / logo.h), LOGO_H);
write("logo.png", encodePng(logoImg));
// 3x for the sharpest phone screens (used through srcset).
write("logo@3x.png", encodePng(resize(logo, Math.round((logo.w * 108) / logo.h), 108)));

// Social card: logo centered on white, 1200x630.
const OG_W = 1200, OG_H = 630, ogLogoW = 880;
const ogLogo = resize(logo, ogLogoW, Math.round((logo.h * ogLogoW) / logo.w));
write("og-image.png", encodePng(canvas(OG_W, OG_H, [255, 255, 255], ogLogo)));

console.log(`logo.png is ${logoImg.w}x${logoImg.h}; display it at ${logoImg.w / 2}x${logoImg.h / 2}.`);
