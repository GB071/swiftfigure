"use client";

// Image compressor: re-encodes JPG, PNG and WebP files with WebAssembly
// encoders (mozjpeg, libwebp, oxipng, plus palette reduction for PNG) in a
// worker, at a chosen or automatic quality, optionally capping the longest
// side. It never hands back a bigger file in the same format:
// compressOutcome() keeps the original instead. Nothing is uploaded.

import { useState } from "react";
import { Select } from "@/components/controls";
import { Notice } from "@/components/notice";
import { useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import {
  AUTO_Q_MAX,
  AUTO_Q_MIN,
  FORMATS,
  MAX_BATCH_FILES,
  MAX_SIDE_OPTIONS,
  compressOutcome,
  fitWithin,
  outputName,
  sameFormat,
  type OutputFormat,
} from "@/formulas/image";
import { BatchList, BatchNotices, DropZone, FormatPicker, PrivacyNote, QualityField, encodeAuto, encodeImage, useBatch, type BatchItem, type BatchOut, type Encoded } from "./shared";

const ACCEPT = "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp";
const COMPRESS_INPUTS = ["JPG", "PNG", "WebP"];

/** Output choices: PNG comes in a palette (up to 256 colors) and a lossless flavor. */
type Choice = "jpeg" | "webp" | "png8" | "png";
const CHOICE_FORMAT: Record<Choice, OutputFormat> = { jpeg: "jpeg", webp: "webp", png8: "png", png: "png" };

export default function Calculator() {
  const f = useFormat();
  const [choice, setChoice] = useState<Choice>("jpeg");
  const [auto, setAuto] = useState(true);
  const [quality, setQuality] = useState("75");
  const [maxSide, setMaxSide] = useState("0");

  const q = Math.min(100, Math.max(1, num(quality) || 1));
  const cap = num(maxSide);
  const format = CHOICE_FORMAT[choice];
  const lossy = FORMATS[format].lossy;
  const useAuto = auto && lossy;

  async function processFile(it: BatchItem, source: CanvasImageSource): Promise<BatchOut> {
    const size = fitWithin(it.size, cap);
    const opts = { wasm: true, pngQuant: choice === "png8" };
    let enc: Encoded;
    let used = q;
    if (useAuto) {
      const a = await encodeAuto(source, size, format as "jpeg" | "webp");
      enc = a;
      used = a.quality;
    } else {
      enc = await encodeImage(source, size, format, q, opts);
    }
    const o = compressOutcome(it.bytes, sameFormat(it.label), enc.blob.size, enc.format);
    if (o.keepOriginal) return { blob: it.file, format: sameFormat(it.label), size: it.size, name: it.name, keepOriginal: true, wasmFailed: enc.wasmFailed };
    return {
      blob: enc.blob,
      format: enc.format,
      size,
      name: outputName(it.name, enc.format, "-compressed"),
      fellBack: enc.fellBack,
      wasmFailed: enc.wasmFailed,
      detail: useAuto ? `quality ${used}` : choice === "png8" ? "256 colors" : undefined,
    };
  }

  const batch = useBatch({
    processFile,
    settingsKey: [choice, useAuto, q, cap].join("|"),
    accepted: (label) => COMPRESS_INPUTS.includes(label),
    kinds: "JPG, PNG or WebP",
  });
  const hasAlpha = batch.items.some((i) => i.label !== "JPG");

  return (
    <div>
      <DropZone
        id="files"
        accept={ACCEPT}
        multiple
        label="Images to compress"
        prompt="Drop images here or choose files"
        hint={`JPG, PNG or WebP, up to 50 MB each, up to ${MAX_BATCH_FILES} at a time`}
        onFiles={batch.add}
      />
      <PrivacyNote />
      <BatchNotices batch={batch} asked={format} />
      <BatchList batch={batch} zipName="swiftfigure-compressed.zip" />

      <div className="mt-3">
        <FormatPicker
          value={choice}
          onChange={(v) => setChoice(v as Choice)}
          options={[
            { value: "jpeg", label: "JPG" },
            { value: "webp", label: "WebP" },
            { value: "png8", label: "PNG (smaller, up to 256 colors)" },
            { value: "png", label: "PNG (lossless)" },
          ]}
        />
      </div>
      {lossy && (
        <div className="form-group">
          <label style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <input type="checkbox" id="auto" checked={auto} onChange={(e) => setAuto(e.target.checked)} /> Choose the quality automatically
          </label>
          {auto && (
            <div className="form-hint" id="auto-hint">
              Searches qualities {AUTO_Q_MIN}-{AUTO_Q_MAX} for the smallest file that still measures as visually very close to the original
              (by SSIM, a standard image similarity score). Untick to set the quality yourself.
            </div>
          )}
        </div>
      )}
      {lossy && !auto && (
        <QualityField
          value={quality}
          onChange={setQuality}
          hint="Around 60-80 suits most photos. Lower numbers give smaller files with more visible blur and blockiness."
        />
      )}
      {choice === "png8" && (
        <p className="form-hint" id="png8-hint">
          Reduces the image to at most 256 colors with dithering, then optimizes the PNG. Ideal for screenshots, logos and graphics; photos may show
          slight grain.
        </p>
      )}
      {choice === "png" && (
        <p className="form-hint" id="png-hint">
          Keeps every pixel exactly and only optimizes how the PNG is stored, so savings are usually modest.
        </p>
      )}
      <div className="form-group">
        <label className="form-label" htmlFor="max-side">
          Maximum width or height <span className="label-hint">longest side</span>
        </label>
        <Select
          id="max-side"
          value={maxSide}
          onChange={setMaxSide}
          searchable={false}
          ariaLabel="Maximum width or height"
          options={MAX_SIDE_OPTIONS.map((m) => ({ value: String(m), label: m ? `${f.num(m)} px` : "Keep original size" }))}
        />
        <div className="form-hint">Shrinking large photos and screenshots saves the most. Smaller images are never enlarged.</div>
      </div>
      {format === "jpeg" && hasAlpha && (
        <Notice tone="info" id="alpha-note">
          JPG has no transparency: transparent areas are filled with white. Choose WebP or PNG to keep them.
        </Notice>
      )}
    </div>
  );
}
