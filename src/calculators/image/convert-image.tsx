"use client";

// Image converter: decodes any image the browser can read (JPG, PNG, WebP,
// GIF, BMP, AVIF) and re-encodes it as JPG, PNG or WebP (mozjpeg/libwebp in a
// worker for JPG and WebP, the browser's encoder for PNG). Works on a list of
// files. Nothing is uploaded.

import { useState } from "react";
import { Notice } from "@/components/notice";
import { num } from "@/lib/format";
import { FORMATS, MAX_BATCH_FILES, outputName, sizeProblem, type OutputFormat } from "@/formulas/image";
import { BatchList, BatchNotices, DropZone, FormatPicker, PrivacyNote, QualityField, encodeImage, useBatch, type BatchItem, type BatchOut } from "./shared";

const ACCEPT = "image/jpeg,image/png,image/webp,image/gif,image/bmp,image/avif,.jpg,.jpeg,.png,.webp,.gif,.bmp,.avif";

export default function Calculator() {
  const [format, setFormat] = useState<OutputFormat>("png");
  const [quality, setQuality] = useState("90");
  const q = Math.min(100, Math.max(1, num(quality) || 1));

  async function processFile(it: BatchItem, source: CanvasImageSource): Promise<BatchOut> {
    const problem = sizeProblem(it.size);
    if (problem) throw new Error(problem);
    const enc = await encodeImage(source, it.size, format, q, { wasm: format !== "png" });
    return { blob: enc.blob, format: enc.format, size: it.size, name: outputName(it.name, enc.format), fellBack: enc.fellBack, wasmFailed: enc.wasmFailed };
  }

  const batch = useBatch({
    processFile,
    settingsKey: [format, FORMATS[format].lossy ? q : 0].join("|"),
    accepted: () => true,
    kinds: "JPG, PNG, WebP, GIF, BMP or AVIF",
  });

  return (
    <div>
      <DropZone
        id="files"
        accept={ACCEPT}
        multiple
        label="Images to convert"
        prompt="Drop images here or choose files"
        hint={`JPG, PNG, WebP, GIF, BMP or AVIF, up to 50 MB each, up to ${MAX_BATCH_FILES} at a time`}
        onFiles={batch.add}
      />
      <PrivacyNote />
      <BatchNotices batch={batch} asked={format} />
      <BatchList batch={batch} zipName="swiftfigure-converted.zip" />

      <div className="mt-3">
        <FormatPicker
          label="Convert to"
          value={format}
          onChange={(v) => setFormat(v as OutputFormat)}
          options={[
            { value: "jpeg", label: "JPG" },
            { value: "png", label: "PNG" },
            { value: "webp", label: "WebP" },
          ]}
        />
      </div>
      {FORMATS[format].lossy && <QualityField value={quality} onChange={setQuality} />}
      {batch.items.some((i) => i.label === "GIF") && (
        <div className="mt-1">
          <Notice tone="info" id="gif-note">
            Only the first frame of an animated GIF is converted.
          </Notice>
        </div>
      )}
      {format === "jpeg" && batch.items.some((i) => i.label !== "JPG") && (
        <div className="mt-1">
          <Notice tone="info" id="alpha-note">
            JPG has no transparency: any transparent areas are filled with white.
          </Notice>
        </div>
      )}
    </div>
  );
}
