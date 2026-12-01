"use client";

// Image resizer: scales images to a pixel size (optionally keeping each
// image's aspect ratio) or a percentage, then encodes them (mozjpeg/libwebp
// in a worker for JPG and WebP, the browser's encoder for PNG). Works on a
// list of files. Nothing is uploaded.

import { useState } from "react";
import { ModeTabs, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { num } from "@/lib/format";
import { FORMATS, MAX_BATCH_FILES, outputName, resizeByPercent, resizeByPixels, sameFormat, sizeProblem, type OutputFormat } from "@/formulas/image";
import { BatchList, BatchNotices, DropZone, FormatPicker, PrivacyNote, QualityField, encodeImage, useBatch, type BatchItem, type BatchOut } from "./shared";

const ACCEPT = "image/jpeg,image/png,image/webp,image/gif,image/bmp,image/avif,.jpg,.jpeg,.png,.webp,.gif,.bmp,.avif";
type Mode = "px" | "pct";
type FormatChoice = "same" | OutputFormat;

export default function Calculator() {
  const [mode, setMode] = useState<Mode>("px");
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [lock, setLock] = useState(true);
  const [driver, setDriver] = useState<"width" | "height">("width");
  const [percent, setPercent] = useState("50");
  const [choice, setChoice] = useState<FormatChoice>("same");
  const [quality, setQuality] = useState("90");
  const q = Math.min(100, Math.max(1, num(quality) || 1));
  const W = num(width);
  const H = num(height);
  const P = num(percent);

  const targetFor = (it: { size: { width: number; height: number } }) =>
    mode === "pct" ? resizeByPercent(it.size, P) : resizeByPixels(it.size, W, H, lock, driver);

  async function processFile(it: BatchItem, source: CanvasImageSource): Promise<BatchOut> {
    const size = targetFor(it);
    const problem = sizeProblem(size);
    if (problem) throw new Error(problem);
    const format: OutputFormat = choice === "same" ? sameFormat(it.label) : choice;
    const enc = await encodeImage(source, size, format, q, { wasm: format !== "png" });
    return {
      blob: enc.blob,
      format: enc.format,
      size,
      name: outputName(it.name, enc.format, `-${size.width}x${size.height}`),
      fellBack: enc.fellBack,
      wasmFailed: enc.wasmFailed,
    };
  }

  const batch = useBatch({
    processFile,
    settingsKey: [mode, W, H, lock, driver, P, choice, q].join("|"),
    accepted: () => true,
    kinds: "JPG, PNG, WebP, GIF, BMP or AVIF",
  });
  const tooBig = batch.items.map((it) => sizeProblem(targetFor(it))).find(Boolean);
  const asked: OutputFormat = choice === "same" ? "png" : choice;
  const lossyPossible = choice === "same" ? batch.items.some((i) => FORMATS[sameFormat(i.label)].lossy) || !batch.items.length : FORMATS[choice].lossy;

  // With the ratio locked, typing one side clears the other: it is worked out per image.
  function onWidth(v: string) {
    setWidth(v);
    setDriver("width");
    if (lock) setHeight("");
  }
  function onHeight(v: string) {
    setHeight(v);
    setDriver("height");
    if (lock) setWidth("");
  }

  return (
    <div>
      <DropZone
        id="files"
        accept={ACCEPT}
        multiple
        label="Images to resize"
        prompt="Drop images here or choose files"
        hint={`JPG, PNG, WebP, GIF, BMP or AVIF, up to 50 MB each, up to ${MAX_BATCH_FILES} at a time`}
        onFiles={batch.add}
      />
      <PrivacyNote />
      <BatchNotices batch={batch} asked={asked} />
      {tooBig && (
        <div className="mt-2">
          <Notice tone="warning" id="size-problem">
            {tooBig}
          </Notice>
        </div>
      )}
      <BatchList batch={batch} zipName="swiftfigure-resized.zip" />

      <div className="mt-3">
        <ModeTabs
          ariaLabel="Resize by"
          value={mode}
          onChange={setMode}
          modes={[
            { value: "px", label: "By pixels" },
            { value: "pct", label: "By percentage" },
          ]}
        />
      </div>

      {mode === "px" ? (
        <div className="mt-2">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div className="form-group">
              <label className="form-label" htmlFor="width">
                Width <span className="label-hint">px</span>
              </label>
              <div className="input-wrap">
                <input
                  type="number"
                  id="width"
                  min={1}
                  max={16384}
                  step={1}
                  placeholder={lock && driver === "height" && H ? "auto" : "original"}
                  value={width}
                  onChange={(e) => onWidth(e.target.value)}
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="height">
                Height <span className="label-hint">px</span>
              </label>
              <div className="input-wrap">
                <input
                  type="number"
                  id="height"
                  min={1}
                  max={16384}
                  step={1}
                  placeholder={lock && W ? "auto" : "original"}
                  value={height}
                  onChange={(e) => onHeight(e.target.value)}
                />
              </div>
            </div>
          </div>
          <label style={{ display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
            <input type="checkbox" id="lock" checked={lock} onChange={(e) => setLock(e.target.checked)} /> Keep aspect ratio
          </label>
          <div className="form-hint" style={{ marginBottom: 14 }}>
            {lock
              ? "Type a width or a height; the other side is worked out for each image so nothing is stretched."
              : "Both sides are used as typed, which stretches images with a different shape. A blank side keeps the original."}
          </div>
        </div>
      ) : (
        <div className="mt-2">
          <SliderField
            id="percent"
            label={
              <>
                Scale <span className="label-hint">% of the original size</span>
              </>
            }
            value={percent}
            onChange={setPercent}
            min={1}
            max={200}
            step={1}
            inputMax={1000}
            suffix="%"
            bounds={["1%", "200%"]}
          />
        </div>
      )}

      <FormatPicker
        value={choice}
        onChange={(v) => setChoice(v as FormatChoice)}
        options={[
          { value: "same", label: "Same as original" },
          { value: "jpeg", label: "JPG" },
          { value: "png", label: "PNG" },
          { value: "webp", label: "WebP" },
        ]}
      />
      {choice === "same" && <p className="form-hint">JPG stays JPG, PNG stays PNG, WebP stays WebP; GIF, BMP and AVIF are saved as PNG.</p>}
      {lossyPossible && choice !== "png" && <QualityField value={quality} onChange={setQuality} hint="Used for JPG and WebP output." />}
      {choice === "jpeg" && batch.items.some((i) => i.label !== "JPG") && (
        <Notice tone="info" id="alpha-note">
          JPG has no transparency: any transparent areas are filled with white.
        </Notice>
      )}
    </div>
  );
}
