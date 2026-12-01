// The image encoders behind the image tools, shared by the browser worker
// (encode.worker.ts) and the benchmark (tools/dev/image-bench.mts), so both
// run exactly the same code:
//   mozjpeg (JPEG)  @jsquash/jpeg   - lossy; quality setting
//   libwebp (WebP)  @jsquash/webp   - lossy; quality setting
//   oxipng  (PNG)   @jsquash/oxipng - lossless re-compression
//   image-q         palette reduction to at most 256 colors (lossy), then oxipng
// Each codec is imported only when first used. Needs a global ImageData.

export type EncodeCodec = "mozjpeg" | "webp" | "png-lossless" | "png-quant";

/** Encode RGBA pixels. Quality (1-100) applies to mozjpeg and webp only. */
export async function encodePixels(codec: EncodeCodec, rgba: Uint8ClampedArray<ArrayBuffer>, width: number, height: number, quality: number): Promise<ArrayBuffer> {
  const image = new ImageData(rgba, width, height);
  switch (codec) {
    case "mozjpeg": {
      // jSquash's mozjpeg defaults (Squoosh's): progressive, optimized Huffman
      // tables, trellis quantization, 4:2:0 chroma subsampling.
      const { default: encodeJpeg } = await import("@jsquash/jpeg/encode.js");
      return encodeJpeg(image, { quality });
    }
    case "webp": {
      const { default: encodeWebp } = await import("@jsquash/webp/encode.js");
      return encodeWebp(image, { quality });
    }
    case "png-lossless": {
      const { default: optimise } = await import("@jsquash/oxipng/optimise.js");
      return optimise(image, { level: 2 });
    }
    case "png-quant": {
      // At most 256 colors (Wu's quantizer) with Floyd-Steinberg dithering, then
      // oxipng writes it as an optimized palette PNG.
      const iq = await import("image-q");
      const points = iq.utils.PointContainer.fromUint8Array(new Uint8Array(rgba.buffer, rgba.byteOffset, rgba.byteLength), width, height);
      const palette = iq.buildPaletteSync([points], { colorDistanceFormula: "euclidean-bt709", paletteQuantization: "wuquant", colors: 256 });
      const reduced = iq.applyPaletteSync(points, palette, { colorDistanceFormula: "euclidean-bt709", imageQuantization: "floyd-steinberg" });
      const out = new ImageData(new Uint8ClampedArray(reduced.toUint8Array()), width, height);
      const { default: optimise } = await import("@jsquash/oxipng/optimise.js");
      return optimise(out, { level: 2 });
    }
  }
}
