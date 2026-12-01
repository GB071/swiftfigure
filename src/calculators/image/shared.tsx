"use client";

// Browser-side pieces shared by the image tools: the drop zone, decoding a
// file into an <img>, encoding a canvas to a Blob, downloads and object-URL
// bookkeeping. Files are read and processed in this tab; nothing is uploaded.
// The arithmetic and naming live in src/formulas/image.ts.

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Lock, Upload, X } from "lucide-react";
import { SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { useFormat } from "@/lib/currency";
import {
  AUTO_Q_MAX,
  AUTO_Q_MIN,
  AUTO_SSIM,
  FORMATS,
  MAX_BATCH_FILES,
  MAX_BATCH_PIXELS,
  MAX_IMAGE_BYTES,
  batchSummary,
  formatOfMime,
  inputFormat,
  qualityArg,
  savedPercent,
  sizeParts,
  uniqueNames,
  type OutputFormat,
  type Size,
} from "@/formulas/image";
import { searchQuality, ssimRgba } from "@/formulas/ssim";
import type { EncodeCodec, EncodeRequest, EncodeResponse } from "./encode.worker";

/* ------------------------------------------------------------ Drop zone */

export function DropZone({
  id,
  accept,
  multiple = false,
  label,
  prompt,
  hint,
  onFiles,
}: {
  id: string;
  accept: string;
  multiple?: boolean;
  label: ReactNode;
  /** Text inside the box; defaults to "Drop a file here or click to choose". */
  prompt?: ReactNode;
  hint?: ReactNode;
  onFiles: (files: File[]) => void;
}) {
  const [over, setOver] = useState(false);
  return (
    <div
      className="form-group"
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        const files = Array.from(e.dataTransfer?.files ?? []);
        if (files.length) onFiles(multiple ? files : files.slice(0, 1));
      }}
    >
      <label className="form-label" htmlFor={id}>
        {label}
      </label>
      <label
        htmlFor={id}
        data-drop-zone=""
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          padding: "36px 16px",
          border: "2px dashed " + (over ? "var(--primary)" : "var(--border)"),
          borderRadius: 10,
          background: over ? "var(--primary-light)" : "var(--bg-soft)",
          cursor: "pointer",
          textAlign: "center",
        }}
      >
        <Upload size={26} aria-hidden="true" style={{ color: "var(--primary)" }} />
        <span style={{ fontWeight: 600 }}>{prompt ?? (multiple ? "Drop files here or choose files" : "Drop a file here or click to choose")}</span>
        {hint && <span className="text-muted" style={{ fontSize: 13 }}>{hint}</span>}
        <input
          type="file"
          id={id}
          accept={accept}
          multiple={multiple}
          className="sr-only"
          onChange={(e) => {
            const files = Array.from(e.target.files ?? []);
            // Clear so picking the same file again still fires a change.
            e.target.value = "";
            if (files.length) onFiles(files);
          }}
        />
      </label>
    </div>
  );
}

/** The "stays on your device" line every image tool shows. */
export function PrivacyNote() {
  return (
    <p className="text-muted" id="privacy-note" style={{ fontSize: 13, display: "flex", gap: 6, alignItems: "flex-start" }}>
      <Lock size={14} aria-hidden="true" style={{ flex: "none", marginTop: 3 }} />
      <span>Your files stay on your device. Everything is processed in your browser; nothing is uploaded to a server.</span>
    </p>
  );
}

/* --------------------------------------------------------------- Format */

/** A row of buttons to pick the output format. */
export function FormatPicker({
  value,
  onChange,
  options,
  label = "Output format",
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  label?: string;
}) {
  return (
    <div className="form-group">
      <div className="form-label" id="format-label">
        {label}
      </div>
      <div className="tool-actions mt-0" role="group" aria-labelledby="format-label">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            className={"tool-action-btn" + (value === o.value ? " active" : "")}
            data-format={o.value}
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function QualityField({ value, onChange, hint }: { value: string; onChange: (v: string) => void; hint?: ReactNode }) {
  return (
    <SliderField
      id="quality"
      label={
        <>
          Quality <span className="label-hint">1-100</span>
        </>
      }
      value={value}
      onChange={onChange}
      min={1}
      max={100}
      step={1}
      inputMax={100}
      bounds={["Smaller file", "Better quality"]}
      hint={hint}
    />
  );
}

/* ---------------------------------------------------------------- Sizes */

/** A byte count in the visitor's number format: "1.4 MB". */
export function FileSize({ bytes }: { bytes: number }) {
  const f = useFormat();
  const p = sizeParts(bytes);
  return (
    <>
      {f.num(p.value, p.decimals)} {p.unit}
    </>
  );
}

export function Dimensions({ size }: { size: Size }) {
  const f = useFormat();
  return (
    <>
      {f.num(size.width)} x {f.num(size.height)} px
    </>
  );
}

/* -------------------------------------------------------- Decode/encode */

/**
 * Decode an image file. Resolves with the element and the object URL behind
 * it; the caller revokes the URL when the image is no longer shown. GIFs give
 * their first frame when drawn to a canvas.
 */
export function loadImage(file: Blob): Promise<{ img: HTMLImageElement; url: string }> {
  const url = URL.createObjectURL(file);
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      if (img.naturalWidth > 0 && img.naturalHeight > 0) resolve({ img, url });
      else {
        URL.revokeObjectURL(url);
        reject(new Error("decode"));
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("decode"));
    };
    img.src = url;
  });
}

export type Decoded = { source: CanvasImageSource; width: number; height: number; close: () => void };

/**
 * Decode an image for processing, turned the right way up according to its
 * EXIF orientation (createImageBitmap with imageOrientation "from-image").
 * Falls back to an <img>, which current browsers also orient from EXIF.
 * Call close() when done to free the pixels.
 */
export async function decodeFile(file: Blob): Promise<Decoded> {
  if (typeof createImageBitmap === "function") {
    try {
      const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
      return { source: bmp, width: bmp.width, height: bmp.height, close: () => bmp.close() };
    } catch {
      /* fall back to an <img> */
    }
  }
  const { img, url } = await loadImage(file);
  return { source: img, width: img.naturalWidth, height: img.naturalHeight, close: () => URL.revokeObjectURL(url) };
}

export function canvasToBlob(canvas: HTMLCanvasElement, format: OutputFormat, qualityPercent: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("encode"))),
      FORMATS[format].mime,
      FORMATS[format].lossy ? qualityArg(qualityPercent) : undefined,
    );
  });
}

export type Encoded = {
  blob: Blob;
  /** What was actually written: a browser without a WebP encoder writes PNG when asked for WebP. */
  format: OutputFormat;
  /** True when that differs from what was asked for. */
  fellBack: boolean;
  /** "wasm" when one of the WebAssembly encoders wrote the file, "canvas" for the browser's own encoder. */
  engine: "wasm" | "canvas";
  /** The WebAssembly encoder was wanted but failed to load or run, so the browser's encoder was used. */
  wasmFailed?: boolean;
};

export type EncodeOptions = {
  /** Use the WebAssembly encoders (mozjpeg, libwebp, oxipng) where available. Default: canvas only. */
  wasm?: boolean;
  /** PNG only: reduce to at most 256 colors before optimizing (needs `wasm`). */
  pngQuant?: boolean;
};

/* The encoder worker is created on first use and kept for the page's life. */
let worker: Worker | null = null;
let workerBroken = false;
let nextRequest = 1;
const pendingRequests = new Map<number, { resolve: (b: ArrayBuffer) => void; reject: (e: Error) => void }>();

function getWorker(): Worker {
  if (workerBroken) throw new Error("worker unavailable");
  if (!worker) {
    worker = new Worker(new URL("./encode.worker.ts", import.meta.url), { type: "module" });
    worker.onmessage = (e: MessageEvent<EncodeResponse>) => {
      const p = pendingRequests.get(e.data.id);
      if (!p) return;
      pendingRequests.delete(e.data.id);
      if (e.data.ok) p.resolve(e.data.data);
      else p.reject(new Error(e.data.error));
    };
    worker.onerror = () => {
      // A worker that cannot load is not retried; everything falls back to the canvas.
      workerBroken = true;
      pendingRequests.forEach((p) => p.reject(new Error("worker failed")));
      pendingRequests.clear();
      worker?.terminate();
      worker = null;
    };
  }
  return worker;
}

/** Encode RGBA pixels in the worker. */
export function wasmEncode(image: ImageData, codec: EncodeCodec, qualityPercent: number): Promise<ArrayBuffer> {
  return new Promise((resolve, reject) => {
    let w: Worker;
    try {
      w = getWorker();
    } catch (e) {
      reject(e as Error);
      return;
    }
    const id = nextRequest++;
    pendingRequests.set(id, { resolve, reject });
    const pixels = image.data.buffer as ArrayBuffer;
    const req: EncodeRequest = { id, codec, width: image.width, height: image.height, pixels, quality: Math.min(100, Math.max(1, Math.round(qualityPercent))) };
    w.postMessage(req, [pixels]);
  });
}

function codecFor(format: OutputFormat, pngQuant: boolean): EncodeCodec {
  return format === "jpeg" ? "mozjpeg" : format === "webp" ? "webp" : pngQuant ? "png-quant" : "png-lossless";
}

/**
 * Draw `source` at `size` and encode it. JPEG has no transparency, so the
 * canvas is filled white first (otherwise transparent pixels turn black).
 * With `wasm`, the pixels go to the WebAssembly encoders in a worker; if they
 * fail, the browser's canvas encoder is used and `wasmFailed` is set.
 */
export async function encodeImage(
  source: CanvasImageSource,
  size: Size,
  format: OutputFormat,
  qualityPercent: number,
  opts: EncodeOptions = {},
): Promise<Encoded> {
  const canvas = document.createElement("canvas");
  canvas.width = size.width;
  canvas.height = size.height;
  const ctx = canvas.getContext("2d", { willReadFrequently: !!opts.wasm });
  if (!ctx) throw new Error("canvas");
  if (format === "jpeg") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size.width, size.height);
  }
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, 0, 0, size.width, size.height);
  try {
    let wasmFailed = false;
    if (opts.wasm) {
      try {
        const data = await wasmEncode(ctx.getImageData(0, 0, size.width, size.height), codecFor(format, !!opts.pngQuant), qualityPercent);
        return { blob: new Blob([data], { type: FORMATS[format].mime }), format, fellBack: false, engine: "wasm" };
      } catch {
        wasmFailed = true;
      }
    }
    const blob = await canvasToBlob(canvas, format, qualityPercent);
    const actual = formatOfMime(blob.type) ?? format;
    return { blob, format: actual, fellBack: actual !== format, engine: "canvas", wasmFailed };
  } finally {
    // Free the canvas memory straight away (matters on phones).
    canvas.width = canvas.height = 0;
  }
}


/** Pixels of an encoded file, decoded by the browser, at its own size. */
async function decodePixels(blob: Blob): Promise<ImageData> {
  const d = await decodeFile(blob);
  try {
    const c = document.createElement("canvas");
    c.width = d.width;
    c.height = d.height;
    const x = c.getContext("2d", { willReadFrequently: true });
    if (!x) throw new Error("canvas");
    x.drawImage(d.source, 0, 0);
    const data = x.getImageData(0, 0, d.width, d.height);
    c.width = c.height = 0;
    return data;
  } finally {
    d.close();
  }
}

export type AutoEncoded = Encoded & { quality: number; ssim: number };

/**
 * Auto quality for JPG and WebP: the lowest quality in AUTO_Q_MIN-AUTO_Q_MAX
 * whose output keeps an SSIM of at least AUTO_SSIM against the pixels it was
 * made from (binary search, src/formulas/ssim.ts). Uses the WebAssembly
 * encoders; if they fail, falls back to the browser encoder at quality 75.
 */
export async function encodeAuto(source: CanvasImageSource, size: Size, format: "jpeg" | "webp"): Promise<AutoEncoded> {
  const canvas = document.createElement("canvas");
  canvas.width = size.width;
  canvas.height = size.height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("canvas");
  if (format === "jpeg") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size.width, size.height);
  }
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, 0, 0, size.width, size.height);
  const orig = ctx.getImageData(0, 0, size.width, size.height);
  try {
    const tried = new Map<number, { blob: Blob; ssim: number }>();
    const codec: EncodeCodec = format === "jpeg" ? "mozjpeg" : "webp";
    const q = await searchQuality(
      async (quality) => {
        const copy = new ImageData(new Uint8ClampedArray(orig.data), orig.width, orig.height);
        const data = await wasmEncode(copy, codec, quality);
        const blob = new Blob([data], { type: FORMATS[format].mime });
        const dec = await decodePixels(blob);
        const ssim = ssimRgba(orig.data, dec.data, orig.width, orig.height);
        tried.set(quality, { blob, ssim });
        return ssim;
      },
      AUTO_SSIM,
      AUTO_Q_MIN,
      AUTO_Q_MAX,
    );
    let pick = tried.get(q);
    if (!pick) {
      const blob = new Blob([await wasmEncode(new ImageData(new Uint8ClampedArray(orig.data), orig.width, orig.height), codec, q)], {
        type: FORMATS[format].mime,
      });
      pick = { blob, ssim: ssimRgba(orig.data, (await decodePixels(blob)).data, orig.width, orig.height) };
    }
    return { blob: pick.blob, format, fellBack: false, engine: "wasm", quality: q, ssim: pick.ssim };
  } catch {
    const blob = await canvasToBlob(canvas, format, 75);
    const actual = formatOfMime(blob.type) ?? format;
    return { blob, format: actual, fellBack: actual !== format, engine: "canvas", wasmFailed: true, quality: 75, ssim: NaN };
  } finally {
    canvas.width = canvas.height = 0;
  }
}

/* ------------------------------------------------------------ Downloads */

/** Save a Blob under `name` via a temporary link. */
export function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

/**
 * Save several files as one ZIP. fflate is loaded only when this runs. The
 * images are already compressed, so they are stored (level 0) rather than
 * deflated again, which would cost time for no gain.
 */
export async function downloadZip(files: { blob: Blob; name: string }[], zipName: string) {
  const { zipSync } = await import("fflate");
  const names = uniqueNames(files.map((f) => f.name));
  const entries: Record<string, Uint8Array> = {};
  for (let i = 0; i < files.length; i++) entries[names[i]] = new Uint8Array(await files[i].blob.arrayBuffer());
  const zipped = zipSync(entries, { level: 0 });
  downloadBlob(new Blob([zipped], { type: "application/zip" }), zipName);
}

/* ---------------------------------------------------------- Object URLs */

/**
 * Object URLs created through this hook are revoked on `revoke(url)` and,
 * for any still open, when the component unmounts.
 */
export function useObjectUrls() {
  const urls = useRef(new Set<string>());
  useEffect(() => {
    const set = urls.current;
    return () => {
      set.forEach((u) => URL.revokeObjectURL(u));
      set.clear();
    };
  }, []);
  const track = useCallback((url: string) => {
    urls.current.add(url);
    return url;
  }, []);
  const make = useCallback((blob: Blob) => track(URL.createObjectURL(blob)), [track]);
  const revoke = useCallback((url: string | null | undefined) => {
    if (url && urls.current.delete(url)) URL.revokeObjectURL(url);
  }, []);
  return useMemo(() => ({ make, track, revoke }), [make, track, revoke]);
}

/* -------------------------------------------------------------- Preview */

export function PreviewImage({ src, alt, maxHeight = 320, id }: { src: string; alt: string; maxHeight?: number; id?: string }) {
  return (
    <div style={{ textAlign: "center", padding: 12, background: "var(--bg-soft)", borderRadius: 10 }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- a local object URL preview, not an optimizable asset */}
      <img id={id} src={src} alt={alt} style={{ maxWidth: "100%", maxHeight, borderRadius: 6, display: "inline-block" }} />
    </div>
  );
}

/** Two equal columns that stack on a phone. */
export const TWO_UP = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 } as const;


/* ---------------------------------------------------------------- Batch */

export type BatchOut = {
  blob: Blob;
  format: OutputFormat;
  /** Pixel size of the result. */
  size: Size;
  /** Download name. */
  name: string;
  /** The original file was handed back unchanged (see compressOutcome). */
  keepOriginal?: boolean;
  /** The browser wrote a different format from the one asked for. */
  fellBack?: boolean;
  /** Short extra detail for the row, e.g. "quality 70". */
  detail?: string;
  /** The WebAssembly encoder failed and the browser encoder was used. */
  wasmFailed?: boolean;
};

export type BatchItem = {
  id: number;
  file: File;
  name: string;
  /** Input format label: "JPG", "PNG", "GIF"... */
  label: string;
  bytes: number;
  size: Size;
  /** Object URL of the original, for the thumbnail. */
  src: string;
  status: "working" | "done" | "error";
  out?: BatchOut & { url: string };
  error?: string;
  /** Settings key the current result was made with. */
  key?: string;
};

/**
 * A list of images processed one at a time with `processFile`, re-run for every
 * file whenever `settingsKey` changes. One at a time keeps memory use low on
 * phones. Object URLs are revoked as results are replaced or files removed.
 */
export function useBatch({
  processFile,
  settingsKey,
  accepted,
  kinds,
}: {
  processFile: (item: BatchItem, source: CanvasImageSource) => Promise<BatchOut>;
  settingsKey: string;
  accepted: (label: string) => boolean;
  kinds: string;
}) {
  const urls = useObjectUrls();
  const [items, setItems] = useState<BatchItem[]>([]);
  const [problems, setProblems] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const itemsRef = useRef(items);
  const procRef = useRef(processFile);
  const nextId = useRef(1);
  const run = useRef(0);
  useEffect(() => {
    itemsRef.current = items;
    procRef.current = processFile;
  });

  const ids = items.map((i) => i.id).join(",");
  const stale = items.some((i) => i.key !== settingsKey);

  useEffect(() => {
    if (!stale) return;
    const token = ++run.current;
    setItems((list) => list.map((it) => (it.key !== settingsKey && it.status !== "working" ? { ...it, status: "working" } : it)));
    const t = setTimeout(async () => {
      setBusy(true);
      for (;;) {
        const it = itemsRef.current.find((i) => i.key !== settingsKey);
        if (!it || token !== run.current) break;
        let out: BatchItem["out"];
        let error: string | undefined;
        try {
          const d = await decodeFile(it.file);
          let o: BatchOut;
          try {
            o = await procRef.current(it, d.source);
          } finally {
            d.close();
          }
          if (token !== run.current) break;
          out = { ...o, url: o.keepOriginal ? it.src : urls.make(o.blob) };
        } catch (e) {
          const m = (e as Error)?.message;
          error = m && m.length > 20 ? m : "Could not process this image. It may be too large for this device.";
        }
        if (token !== run.current) {
          if (out && !out.keepOriginal) urls.revoke(out.url);
          break;
        }
        const latest = itemsRef.current.find((x) => x.id === it.id);
        if (!latest) {
          // Removed while it was being processed.
          if (out && !out.keepOriginal) urls.revoke(out.url);
          continue;
        }
        if (latest.out && !latest.out.keepOriginal) urls.revoke(latest.out.url);
        const done: BatchItem = { ...latest, out, error, status: error ? "error" : "done", key: settingsKey };
        itemsRef.current = itemsRef.current.map((x) => (x.id === it.id ? done : x));
        setItems((list) => list.map((x) => (x.id === it.id ? done : x)));
      }
      if (token === run.current) setBusy(false);
    }, 250);
    return () => clearTimeout(t);
  }, [ids, settingsKey, stale, urls]);

  async function add(files: File[]) {
    const issues: string[] = [];
    const current = itemsRef.current;
    let pixels = current.reduce((s, i) => s + i.size.width * i.size.height, 0);
    const room = MAX_BATCH_FILES - current.length;
    if (files.length > room) issues.push(`Up to ${MAX_BATCH_FILES} images at a time; the extra files were skipped.`);
    const added: BatchItem[] = [];
    for (const file of files.slice(0, Math.max(0, room))) {
      const label = inputFormat(file.type, file.name);
      if (!label || !accepted(label)) {
        issues.push(`${file.name}: not a supported image. Choose ${kinds} files.`);
        continue;
      }
      if (file.size > MAX_IMAGE_BYTES) {
        issues.push(`${file.name}: larger than 50 MB.`);
        continue;
      }
      try {
        const d = await decodeFile(file);
        const dims = { width: d.width, height: d.height };
        d.close();
        const px = dims.width * dims.height;
        if (pixels + px > MAX_BATCH_PIXELS) {
          issues.push(`${file.name}: skipped, because the list already holds as many pixels as a phone can safely process. Download and clear the list first.`);
          continue;
        }
        pixels += px;
        const url = urls.make(file);
        added.push({
          id: nextId.current++,
          file,
          name: file.name,
          label,
          bytes: file.size,
          size: dims,
          src: url,
          status: "working",
        });
      } catch {
        issues.push(
          label === "AVIF" || label === "BMP"
            ? `${file.name}: this browser cannot open ${label} files. Try another browser, or a JPG or PNG copy.`
            : `${file.name}: this browser could not open the image. The file may be damaged.`,
        );
      }
    }
    setProblems(issues);
    if (added.length) {
      itemsRef.current = [...itemsRef.current, ...added];
      setItems((list) => [...list, ...added]);
    }
  }

  function release(it: BatchItem) {
    if (it.out && !it.out.keepOriginal) urls.revoke(it.out.url);
    urls.revoke(it.src);
  }

  function remove(id: number) {
    const it = itemsRef.current.find((x) => x.id === id);
    if (it) release(it);
    itemsRef.current = itemsRef.current.filter((x) => x.id !== id);
    setItems((list) => list.filter((x) => x.id !== id));
  }

  function clear() {
    itemsRef.current.forEach(release);
    itemsRef.current = [];
    run.current++;
    setItems([]);
    setProblems([]);
    setBusy(false);
  }

  return { items, busy, problems, setProblems, add, remove, clear };
}

/* Thumbnail and name on one line; the actions share it on wide screens and wrap under it on phones. */
const ROW = { display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" } as const;
const ELLIPSIS = { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } as const;

function BatchRow({ it, onRemove }: { it: BatchItem; onRemove: () => void }) {
  const f = useFormat();
  const [open, setOpen] = useState(false);
  const o = it.status === "done" ? it.out : undefined;
  const pct = o ? savedPercent(it.bytes, o.blob.size) : 0;
  const resized = o && (o.size.width !== it.size.width || o.size.height !== it.size.height);
  return (
    <li data-item="" data-status={it.status} style={{ padding: "10px 0", borderTop: "1px solid var(--border-soft)" }}>
      <div style={ROW}>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={`Compare before and after for ${it.name}`}
          style={{
            width: 48,
            height: 48,
            flex: "none",
            padding: 0,
            border: "1px solid var(--border-soft)",
            borderRadius: 8,
            overflow: "hidden",
            background: "var(--bg-soft)",
            cursor: "pointer",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- a local object URL thumbnail */}
          <img src={it.src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </button>
        <div style={{ minWidth: 0, flex: "1 1 200px" }}>
          <div style={{ ...ELLIPSIS, fontWeight: 600, fontSize: 14 }} title={it.name}>
            {it.name}
          </div>
          <div className="text-muted" style={{ fontSize: 12.5 }}>
            {it.status === "working" && <span>Processing...</span>}
            {it.status === "error" && <span className="text-danger">{it.error}</span>}
            {o && (
              <>
                <FileSize bytes={it.bytes} />
                {o.keepOriginal ? (
                  " (unchanged)"
                ) : (
                  <>
                    {" to "}
                    <strong style={{ color: "var(--text)" }}>
                      <FileSize bytes={o.blob.size} />
                    </strong>
                    {", "}
                    {FORMATS[o.format].label}
                    {resized && (
                      <>
                        , <Dimensions size={o.size} />
                      </>
                    )}
                    {o.detail && <>, {o.detail}</>}
                  </>
                )}
              </>
            )}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "flex-end", flexWrap: "wrap", marginLeft: "auto" }}>
          {o && (
            <span
              data-saved=""
              className={o.keepOriginal || pct <= 0 ? "text-muted" : "text-success"}
              style={{ fontWeight: 700, fontSize: 13, whiteSpace: "nowrap" }}
            >
              {o.keepOriginal ? "Already optimized" : pct > 0 ? `${f.num(pct, 0)}% saved` : pct < 0 ? `${f.num(-pct, 0)}% larger` : "Same size"}
            </span>
          )}
          {o && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ minHeight: 36 }}
              onClick={() => downloadBlob(o.blob, o.name)}
              aria-label={`Download ${o.name}`}
            >
              Download
            </button>
          )}
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ minHeight: 36, minWidth: 36, padding: 0, justifyContent: "center" }}
            onClick={onRemove}
            aria-label={`Remove ${it.name}`}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
      {open && (
        <div style={TWO_UP} className="mt-1" data-compare="">
          <div>
            <div className="text-muted" style={{ fontSize: 12.5, marginBottom: 4 }}>
              Before: <FileSize bytes={it.bytes} />, <Dimensions size={it.size} />
            </div>
            <PreviewImage src={it.src} alt={`Original ${it.name}`} maxHeight={260} />
          </div>
          <div>
            <div className="text-muted" style={{ fontSize: 12.5, marginBottom: 4 }}>
              After: {o ? <FileSize bytes={o.blob.size} /> : "-"}
              {o && (
                <>
                  , <Dimensions size={o.size} />
                </>
              )}
            </div>
            {o ? <PreviewImage src={o.url} alt={`Processed ${it.name}`} maxHeight={260} /> : null}
          </div>
        </div>
      )}
      {o?.keepOriginal && (
        <div className="text-muted" style={{ fontSize: 12.5, marginTop: 6 }} data-kept="">
          Already well compressed: no smaller file at this setting, so the original is kept. Try a lower quality, WebP, or a maximum size.
        </div>
      )}
    </li>
  );
}

/** Summary bar, ZIP download and one compact row per file. */
export function BatchList({ batch, zipName, noun = "image" }: { batch: ReturnType<typeof useBatch>; zipName: string; noun?: string }) {
  const f = useFormat();
  const [zipping, setZipping] = useState(false);
  const [zipError, setZipError] = useState(false);
  const { items, busy } = batch;
  if (!items.length) return null;
  const done = items.filter((i) => i.status === "done" && i.out);
  const sum = batchSummary(done.map((i) => ({ before: i.bytes, after: i.out!.blob.size })));
  const files = done.map((i) => ({ blob: i.out!.blob, name: i.out!.name }));
  const s = sizeParts(Math.abs(sum.savedBytes));
  const pending = busy || items.some((i) => i.status === "working");
  return (
    <div className="mt-2" id="batch">
      <div
        id="batch-summary"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 10,
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 14px",
          background: "var(--bg-soft)",
          borderRadius: 10,
        }}
      >
        <div style={{ fontSize: 14 }} role="status">
          <strong>
            {f.num(items.length)} {noun}
            {items.length === 1 ? "" : "s"}
          </strong>
          {pending ? (
            <span className="text-muted">, processing...</span>
          ) : !done.length ? null : sum.savedBytes > 0 ? (
            <>
              , saved{" "}
              <strong className="text-success">
                {f.num(s.value, s.decimals)} {s.unit} ({f.num(sum.savedPct, 0)}%)
              </strong>{" "}
              in total
            </>
          ) : sum.savedBytes < 0 ? (
            <span className="text-muted">
              , {f.num(s.value, s.decimals)} {s.unit} larger in total
            </span>
          ) : (
            <span className="text-muted">, no change in total size</span>
          )}
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {done.length > 1 ? (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              id="download-zip"
              style={{ minHeight: 40 }}
              disabled={pending || zipping}
              onClick={async () => {
                setZipping(true);
                setZipError(false);
                try {
                  await downloadZip(files, zipName);
                } catch {
                  setZipError(true);
                } finally {
                  setZipping(false);
                }
              }}
            >
              {zipping ? "Making ZIP..." : "Download all (ZIP)"}
            </button>
          ) : done.length === 1 ? (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              id="download-one"
              style={{ minHeight: 40 }}
              disabled={pending}
              onClick={() => downloadBlob(files[0].blob, files[0].name)}
            >
              Download
            </button>
          ) : null}
          <button type="button" className="btn btn-secondary btn-sm" id="clear" style={{ minHeight: 40 }} onClick={batch.clear}>
            Clear all
          </button>
        </div>
      </div>
      {zipError && (
        <div className="mt-1">
          <Notice tone="error" onClose={() => setZipError(false)}>
            The ZIP file could not be made, probably for lack of memory. Download the files one by one instead.
          </Notice>
        </div>
      )}
      <ul style={{ listStyle: "none", margin: "8px 0 0", padding: 0 }}>
        {items.map((it) => (
          <BatchRow key={it.id} it={it} onRemove={() => batch.remove(it.id)} />
        ))}
      </ul>
      <p className="text-muted" style={{ fontSize: 12.5 }}>
        Tap a thumbnail to compare before and after.
      </p>
    </div>
  );
}

/** The batch's notices: rejected files, and a browser that wrote another format. */
export function BatchNotices({ batch, asked }: { batch: ReturnType<typeof useBatch>; asked: OutputFormat }) {
  const fellBack = batch.items.find((i) => i.out?.fellBack);
  const wasmFailed = batch.items.some((i) => i.out?.wasmFailed);
  return (
    <>
      {wasmFailed && (
        <div className="mt-2">
          <Notice tone="info" id="wasm-note">
            The advanced encoders could not load in this browser, so its built-in encoder was used. Files may be a little larger.
          </Notice>
        </div>
      )}
      {batch.problems.length > 0 && (
        <div className="mt-2">
          <Notice tone="error" id="file-error" onClose={() => batch.setProblems([])}>
            {batch.problems.map((p, i) => (
              <div key={i}>{p}</div>
            ))}
          </Notice>
        </div>
      )}
      {fellBack?.out && (
        <div className="mt-2">
          <Notice tone="warning" id="fallback-note">
            This browser cannot save {FORMATS[asked].label} files, so it wrote {FORMATS[fellBack.out.format].label} instead. Chrome, Edge and Firefox
            can save WebP.
          </Notice>
        </div>
      )}
    </>
  );
}
