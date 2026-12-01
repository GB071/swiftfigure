// Image encoder worker for the image tools: receives raw RGBA pixels and
// returns an encoded file, using the WebAssembly encoders in encoders.ts.
// Runs off the main thread so big images do not freeze the page. Nothing
// leaves the browser.

import { encodePixels, type EncodeCodec } from "./encoders";

export type { EncodeCodec };

export type EncodeRequest = {
  id: number;
  codec: EncodeCodec;
  width: number;
  height: number;
  /** RGBA bytes, transferred. */
  pixels: ArrayBuffer;
  /** 1-100, for mozjpeg and webp. */
  quality: number;
};

export type EncodeResponse = { id: number; ok: true; data: ArrayBuffer } | { id: number; ok: false; error: string };

self.onmessage = async (e: MessageEvent<EncodeRequest>) => {
  const req = e.data;
  try {
    const data = await encodePixels(req.codec, new Uint8ClampedArray(req.pixels), req.width, req.height, req.quality);
    const msg: EncodeResponse = { id: req.id, ok: true, data };
    (self as unknown as Worker).postMessage(msg, [data]);
  } catch (err) {
    const msg: EncodeResponse = { id: req.id, ok: false, error: String((err as Error)?.message ?? err) };
    (self as unknown as Worker).postMessage(msg);
  }
};
