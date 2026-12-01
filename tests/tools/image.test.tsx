// Image tools: the pure helpers in src/formulas/image.ts, and render checks
// for the four components. jsdom cannot decode or encode images, so the
// component tests stop at what is deterministic: markup, validation notices
// and controls.
import { act, fireEvent, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";
import CompressImage from "@/calculators/image/compress-image";
import ConvertImage from "@/calculators/image/convert-image";
import PdfToJpg from "@/calculators/image/pdf-to-jpg";
import ResizeImage from "@/calculators/image/resize-image";
import { searchQuality, ssimRgba } from "@/formulas/ssim";
import {
  MAX_IMAGE_BYTES,
  batchSummary,
  compressOutcome,
  fitWithin,
  uniqueNames,
  aspectRatio,
  baseName,
  extensionOf,
  formatOfMime,
  heightForWidth,
  inputFormat,
  megapixels,
  outputName,
  pageFileName,
  pdfPagePixels,
  pdfScale,
  qualityArg,
  resizeByPercent,
  resizeByPixels,
  safeDpi,
  sameFormat,
  savedPercent,
  sizeParts,
  sizeProblem,
  sizeText,
  widthForHeight,
} from "@/formulas/image";

/* ------------------------------------------------------------ Formulas */

describe("dimension maths", () => {
  const photo = { width: 4000, height: 3000 };

  it("keeps the aspect ratio from either side", () => {
    expect(heightForWidth(photo, 1920)).toBe(1440);
    expect(widthForHeight(photo, 1080)).toBe(1440);
    expect(resizeByPixels(photo, 1920, 0, true)).toEqual({ width: 1920, height: 1440 });
    expect(resizeByPixels(photo, 1920, 999, true, "width")).toEqual({ width: 1920, height: 1440 });
    expect(resizeByPixels(photo, 999, 1080, true, "height")).toEqual({ width: 1440, height: 1080 });
    expect(resizeByPixels({ width: 3024, height: 4032 }, 1080, 0, true)).toEqual({ width: 1080, height: 1440 });
  });

  it("falls back to the other side when the driving one is blank", () => {
    expect(resizeByPixels(photo, 0, 1500, true, "width")).toEqual({ width: 2000, height: 1500 });
    expect(resizeByPixels(photo, 0, 0, true)).toEqual(photo);
  });

  it("unlocked sizes are taken as typed, blanks keep the original", () => {
    expect(resizeByPixels(photo, 1080, 1080, false)).toEqual({ width: 1080, height: 1080 });
    expect(resizeByPixels(photo, 800, 0, false)).toEqual({ width: 800, height: 3000 });
  });

  it("rounds to whole pixels, at least 1", () => {
    expect(heightForWidth({ width: 1000, height: 667 }, 600)).toBe(400); // 400.2
    expect(resizeByPercent({ width: 1001, height: 667 }, 50)).toEqual({ width: 501, height: 334 });
    expect(resizeByPercent({ width: 3, height: 3 }, 10)).toEqual({ width: 1, height: 1 });
    expect(resizeByPixels(photo, 0.2, 0, true)).toEqual({ width: 1, height: 1 });
  });

  it("percentage resize", () => {
    expect(resizeByPercent(photo, 50)).toEqual({ width: 2000, height: 1500 });
    expect(resizeByPercent(photo, 200)).toEqual({ width: 8000, height: 6000 });
    expect(megapixels(resizeByPercent(photo, 50))).toBe(3);
  });

  it("aspect ratio text", () => {
    expect(aspectRatio({ width: 1920, height: 1080 })).toBe("16:9");
    expect(aspectRatio(photo)).toBe("4:3");
    expect(aspectRatio({ width: 0, height: 10 })).toBe("-");
  });

  it("flags sizes a canvas cannot hold", () => {
    expect(sizeProblem({ width: 1920, height: 1080 })).toBeNull();
    expect(sizeProblem({ width: 16384, height: 16384 })).toBeNull();
    expect(sizeProblem({ width: 16385, height: 10 })).toMatch(/16,384/);
    expect(sizeProblem({ width: 0, height: 10 })).toMatch(/at least 1/);
  });
});

describe("formats and file names", () => {
  it("reads the input format from the MIME type, then the extension", () => {
    expect(inputFormat("image/jpeg", "a.jpg")).toBe("JPG");
    expect(inputFormat("image/webp", "a")).toBe("WebP");
    expect(inputFormat("", "scan.BMP")).toBe("BMP");
    expect(inputFormat("", "pic.avif")).toBe("AVIF");
    expect(inputFormat("application/octet-stream", "x.jpeg")).toBe("JPG");
    expect(inputFormat("text/plain", "notes.png")).toBeNull();
    expect(inputFormat("application/pdf", "doc.pdf")).toBeNull();
    expect(inputFormat("image/tiff", "scan.tiff")).toBeNull();
  });

  it("maps formats to extensions and back", () => {
    expect(outputName("holiday.photo.PNG", "jpeg")).toBe("holiday.photo.jpg");
    expect(outputName("photo.jpg", "webp", "-compressed")).toBe("photo-compressed.webp");
    expect(outputName("C:\\pics\\noext", "png")).toBe("noext.png");
    expect(outputName(".png", "png")).toBe(".png.png");
    expect(baseName("   .jpg")).toBe("image");
    expect(extensionOf("a.b.JPEG")).toBe("jpeg");
    expect(extensionOf("README")).toBe("");
    expect(sameFormat("JPG")).toBe("jpeg");
    expect(sameFormat("WebP")).toBe("webp");
    expect(sameFormat("GIF")).toBe("png");
    expect(sameFormat("AVIF")).toBe("png");
    expect(formatOfMime("image/png")).toBe("png");
    expect(formatOfMime("image/gif")).toBeNull();
  });

  it("names PDF pages so they sort in order", () => {
    expect(pageFileName("report.pdf", 3, 12, "jpeg")).toBe("report-page-03.jpg");
    expect(pageFileName("report.pdf", 3, 9, "png")).toBe("report-page-3.png");
    expect(pageFileName("big.PDF", 7, 120, "jpeg")).toBe("big-page-007.jpg");
  });

  it("clamps the quality slider to 0.01-1", () => {
    expect(qualityArg(75)).toBe(0.75);
    expect(qualityArg(0)).toBe(0.01);
    expect(qualityArg(150)).toBe(1);
    expect(qualityArg(74.6)).toBe(0.75);
  });
});

describe("sizes", () => {
  it("binary units with sensible decimals", () => {
    expect(sizeText(0)).toBe("0 bytes");
    expect(sizeText(1023)).toBe("1,023 bytes");
    expect(sizeText(1024)).toBe("1.0 KB");
    expect(sizeText(1536)).toBe("1.5 KB");
    expect(sizeText(150 * 1024)).toBe("150 KB");
    expect(sizeText(1024 * 1024)).toBe("1.0 MB");
    expect(sizeText(48_000_000)).toBe("45.8 MB");
    expect(sizeText(1024 ** 3)).toBe("1.00 GB");
    // Just under 1 MB would round to "1,024 KB", so it moves up a unit.
    expect(sizeText(1024 * 1024 - 10)).toBe("1.0 MB");
    expect(sizeParts(2048)).toEqual({ value: 2, unit: "KB", decimals: 1 });
  });

  it("percentage saved", () => {
    expect(savedPercent(1000, 250)).toBe(75);
    expect(savedPercent(1000, 1100)).toBeCloseTo(-10, 9);
    expect(savedPercent(0, 10)).toBe(0);
  });
});

describe("PDF DPI", () => {
  it("scale is DPI / 72", () => {
    expect(pdfScale(72)).toBe(1);
    expect(pdfScale(144)).toBe(2);
    expect(pdfScale(150)).toBeCloseTo(2.0833, 4);
  });

  it("page pixel sizes, floored as pdf.js does", () => {
    expect(pdfPagePixels(612, 792, 150)).toEqual({ width: 1275, height: 1650 });
    expect(pdfPagePixels(612, 792, 300)).toEqual({ width: 2550, height: 3300 });
    expect(pdfPagePixels(595.28, 841.89, 150)).toEqual({ width: 1240, height: 1753 });
    expect(pdfPagePixels(595.28, 841.89, 300)).toEqual({ width: 2480, height: 3507 });
  });

  it("lowers the DPI only when a page would not fit a canvas", () => {
    expect(safeDpi(612, 792, 300)).toBe(300);
    const d = safeDpi(14400, 14400, 300);
    expect(d).toBe(81);
    expect(sizeProblem(pdfPagePixels(14400, 14400, d))).toBeNull();
    expect(sizeProblem(pdfPagePixels(14400, 14400, d + 1))).not.toBeNull();
  });
});

describe("compressor rules", () => {
  it("never hands back a bigger file in the same format", () => {
    expect(compressOutcome(89927, "jpeg", 91861, "jpeg")).toEqual({ keepOriginal: true, bytes: 89927, savedPct: 0, larger: false });
    expect(compressOutcome(1000, "jpeg", 1000, "jpeg").keepOriginal).toBe(true);
    const ok = compressOutcome(1000, "jpeg", 600, "jpeg");
    expect(ok.keepOriginal).toBe(false);
    expect(ok.bytes).toBe(600);
    expect(ok.savedPct).toBeCloseTo(40, 9);
  });

  it("keeps a format conversion even when it is larger, flagged as larger, never negative", () => {
    const r = compressOutcome(1000, "png", 1200, "jpeg");
    expect(r).toEqual({ keepOriginal: false, bytes: 1200, savedPct: 0, larger: true });
    expect(compressOutcome(1000, "png", 300, "webp").savedPct).toBeCloseTo(70, 9);
  });

  it("max size fits the longest side and never enlarges", () => {
    expect(fitWithin({ width: 716, height: 1600 }, 1280)).toEqual({ width: 573, height: 1280 });
    expect(fitWithin({ width: 4000, height: 3000 }, 1920)).toEqual({ width: 1920, height: 1440 });
    expect(fitWithin({ width: 800, height: 600 }, 1920)).toEqual({ width: 800, height: 600 });
    expect(fitWithin({ width: 4000, height: 3000 }, 0)).toEqual({ width: 4000, height: 3000 });
  });
});

describe("batch helpers", () => {
  it("makes ZIP names unique in order, case-insensitively", () => {
    expect(uniqueNames(["a.jpg", "b.jpg", "a.jpg", "A.JPG", "a-1.jpg"])).toEqual(["a.jpg", "b.jpg", "a-1.jpg", "A-2.JPG", "a-1-1.jpg"]);
    expect(uniqueNames(["noext", "noext"])).toEqual(["noext", "noext-1"]);
    expect(uniqueNames([])).toEqual([]);
  });

  it("summary totals equal the sum of the rows", () => {
    const rows = [
      { before: 89927, after: 51104 },
      { before: 1000, after: 1000 },
      { before: 2048, after: 512 },
    ];
    const s = batchSummary(rows);
    expect(s.count).toBe(3);
    expect(s.before).toBe(89927 + 1000 + 2048);
    expect(s.after).toBe(51104 + 1000 + 512);
    expect(s.savedBytes).toBe(s.before - s.after);
    expect(s.savedPct).toBeCloseTo(((s.before - s.after) / s.before) * 100, 9);
    expect(batchSummary([])).toEqual({ count: 0, before: 0, after: 0, savedBytes: 0, savedPct: 0 });
  });
});

describe("SSIM and the quality search", () => {
  const W = 32;
  const H = 32;
  const img = (f: (x: number, y: number) => number) => {
    const a = new Uint8ClampedArray(W * H * 4);
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const v = f(x, y);
        a.set([v, v, v, 255], (y * W + x) * 4);
      }
    return a;
  };
  const base = img((x, y) => (x * 7 + y * 3) % 256);

  it("is 1 for identical images and lower for distorted ones", () => {
    expect(ssimRgba(base, base, W, H)).toBeCloseTo(1, 12);
    const noisy = img((x, y) => ((x * 7 + y * 3) % 256) + ((x + y) % 2 ? 20 : -20));
    const flat = img(() => 128);
    const sNoisy = ssimRgba(base, noisy, W, H);
    expect(sNoisy).toBeLessThan(1);
    expect(ssimRgba(base, flat, W, H)).toBeLessThan(sNoisy);
  });

  it("transparent pixels count as white", () => {
    const clear = new Uint8ClampedArray(W * H * 4);
    const white = img(() => 255);
    expect(ssimRgba(clear, white, W, H)).toBeCloseTo(1, 12);
  });

  it("finds the lowest passing quality with a binary search", async () => {
    const calls: number[] = [];
    const score = async (q: number) => {
      calls.push(q);
      return q >= 63 ? 0.99 : 0.95;
    };
    expect(await searchQuality(score, 0.98, 50, 90)).toBe(63);
    expect(calls.length).toBeLessThanOrEqual(6);
    expect(await searchQuality(async () => 0.5, 0.98, 50, 90)).toBe(90);
    expect(await searchQuality(async () => 1, 0.98, 50, 90)).toBe(50);
  });
});

/* ---------------------------------------------------------- Components */

function setup(C: ComponentType) {
  const { container } = render(<C />);
  const q = (s: string) => container.querySelector(s) as HTMLElement | null;
  return { container, q };
}

async function pick(input: HTMLElement, file: File) {
  await act(async () => {
    fireEvent.change(input, { target: { files: [file] } });
  });
}

const textFile = new File(["hello"], "notes.txt", { type: "text/plain" });

describe("image tool components", () => {
  const tools: [string, ComponentType, string][] = [
    ["compress", CompressImage, "#files"],
    ["resize", ResizeImage, "#files"],
    ["convert", ConvertImage, "#files"],
    ["pdf", PdfToJpg, "#file"],
  ];

  it.each(tools)("%s: renders a labelled file input and the privacy note", (_n, C, sel) => {
    const { q, container } = setup(C);
    const input = q(sel) as HTMLInputElement;
    expect(input).not.toBeNull();
    expect(input.type).toBe("file");
    expect(container.querySelector(`label[for="${input.id}"]`)).not.toBeNull();
    expect(q("#privacy-note")?.textContent).toMatch(/nothing is uploaded/);
  });

  it.each(tools)("%s: rejects a file of the wrong type with an in-page notice", async (_n, C, sel) => {
    const { q } = setup(C);
    await pick(q(sel)!, textFile);
    const err = q("#file-error");
    expect(err).not.toBeNull();
    expect(err!.getAttribute("role")).toBe("alert");
    expect(err!.textContent).toMatch(/notes\.txt/);
  });

  it("compress: Auto quality by default, manual slider on request, JPG/WebP/PNG choices", async () => {
    const { q, container } = setup(CompressImage);
    expect((q("#files") as HTMLInputElement).multiple).toBe(true);
    expect([...container.querySelectorAll("[data-format]")].map((b) => b.getAttribute("data-format"))).toEqual(["jpeg", "webp", "png8", "png"]);
    expect((q("#auto") as HTMLInputElement).checked).toBe(true);
    expect(q("#quality")).toBeNull();
    fireEvent.click(q("#auto")!);
    expect((q("#quality") as HTMLInputElement).value).toBe("75");
    fireEvent.click(q('[data-format="png8"]')!);
    expect(q("#quality")).toBeNull();
    expect(q("#png8-hint")).not.toBeNull();
    await pick(q("#files")!, new File(["GIF89a"], "anim.gif", { type: "image/gif" }));
    expect(q("#file-error")?.textContent).toMatch(/anim.gif: not a supported image/);
  });

  it("compress rejects files over the size cap", async () => {
    const { q } = setup(CompressImage);
    const big = new File(["x"], "huge.jpg", { type: "image/jpeg" });
    Object.defineProperty(big, "size", { value: MAX_IMAGE_BYTES + 1 });
    await pick(q("#files")!, big);
    expect(q("#file-error")?.textContent).toMatch(/larger than 50 MB/);
  });

  it("resize has pixel and percentage modes; with the ratio locked, typing one side clears the other", () => {
    const { q, container } = setup(ResizeImage);
    expect(q("#width")).not.toBeNull();
    expect((q("#lock") as HTMLInputElement).checked).toBe(true);
    fireEvent.change(q("#height")!, { target: { value: "500" } });
    fireEvent.change(q("#width")!, { target: { value: "800" } });
    expect((q("#height") as HTMLInputElement).value).toBe("");
    expect((q("#height") as HTMLInputElement).placeholder).toBe("auto");
    const pct = [...container.querySelectorAll(".mode-tab")].find((b) => b.textContent === "By percentage")!;
    fireEvent.click(pct);
    expect(q("#width")).toBeNull();
    expect((q("#percent") as HTMLInputElement).value).toBe("50");
    expect([...container.querySelectorAll("[data-format]")].map((b) => b.getAttribute("data-format"))).toEqual(["same", "jpeg", "png", "webp"]);
  });

  it("convert hides the quality slider for PNG and shows it for JPG", () => {
    const { q } = setup(ConvertImage);
    expect(q("#quality")).toBeNull();
    fireEvent.click(q('[data-format="jpeg"]')!);
    expect(q("#quality")).not.toBeNull();
  });

  it("pdf: convert is disabled until a PDF is chosen, and the DPI hint follows the setting", async () => {
    const { q } = setup(PdfToJpg);
    expect((q("#convert") as HTMLButtonElement).disabled).toBe(true);
    expect(q(".form-hint")?.textContent).toMatch(/1,275 x 1,650 px/);
    fireEvent.change(q("select#dpi")!, { target: { value: "300" } });
    expect(q(".form-hint")?.textContent).toMatch(/2,550 x 3,300 px/);
    await pick(q("#file")!, new File(["%PDF-1.4"], "doc.pdf", { type: "application/pdf" }));
    expect((q("#convert") as HTMLButtonElement).disabled).toBe(false);
    expect(q("#pdf-info")?.textContent).toMatch(/doc\.pdf/);
  });
});
