"use client";

// PDF to JPG/PNG: renders each page with PDF.js in the browser and encodes it
// with the canvas. PDF.js (and its worker) is loaded only when a file is
// converted, so it adds nothing to other pages. Nothing is uploaded.

import { useEffect, useRef, useState } from "react";
import { Select } from "@/components/controls";
import { Notice } from "@/components/notice";
import { useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import { DPI_OPTIONS, FORMATS, MAX_PDF_BYTES, pageFileName, pdfPagePixels, pdfScale, safeDpi, type OutputFormat, type Size } from "@/formulas/image";
import { Dimensions, DropZone, FileSize, FormatPicker, PrivacyNote, QualityField, canvasToBlob, downloadBlob, downloadZip, useObjectUrls } from "./shared";

type PdfJs = typeof import("pdfjs-dist");

let pdfjsPromise: Promise<PdfJs> | null = null;

/** Load PDF.js once, with its worker as a separate module file served next to the page. */
function loadPdfJs(): Promise<PdfJs> {
  if (!pdfjsPromise) {
    pdfjsPromise = import("pdfjs-dist/legacy/build/pdf.mjs")
      .then((m) => {
        const lib = m as unknown as PdfJs;
        if (!lib.GlobalWorkerOptions.workerPort) {
          lib.GlobalWorkerOptions.workerPort = new Worker(`/pdfjs/${lib.version}/pdf.worker.min.mjs`, { type: "module" });
        }
        return lib;
      })
      .catch((e) => {
        pdfjsPromise = null;
        throw e;
      });
  }
  return pdfjsPromise;
}

type PageOut = { page: number; blob: Blob; url: string; size: Size; dpi: number; name: string };

export default function Calculator() {
  const f = useFormat();
  const urls = useObjectUrls();
  const [file, setFile] = useState<File | null>(null);
  const [format, setFormat] = useState<OutputFormat>("jpeg");
  const [dpi, setDpi] = useState("150");
  const [quality, setQuality] = useState("85");
  const [pages, setPages] = useState<PageOut[]>([]);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notes, setNotes] = useState<string[]>([]);
  const [zipping, setZipping] = useState(false);
  const run = useRef(0);

  // Stop any render in progress when the page is left.
  useEffect(
    () => () => {
      run.current++;
    },
    [],
  );

  function resetPages() {
    setPages((old) => {
      old.forEach((p) => urls.revoke(p.url));
      return [];
    });
  }

  function onFiles(files: File[]) {
    const fl = files[0];
    if (!fl) return;
    const isPdf = fl.type === "application/pdf" || /\.pdf$/i.test(fl.name);
    if (!isPdf) {
      setError(`${fl.name} is not a PDF file.`);
      return;
    }
    if (fl.size > MAX_PDF_BYTES) {
      setError(`${fl.name} is larger than 100 MB. Choose a smaller PDF.`);
      return;
    }
    run.current++;
    setError(null);
    setNotes([]);
    setProgress(null);
    resetPages();
    setFile(fl);
  }

  async function convert() {
    if (!file) return;
    const token = ++run.current;
    const q = Math.min(100, Math.max(1, num(quality) || 1));
    const wantDpi = num(dpi) || 150;
    setError(null);
    setNotes([]);
    resetPages();
    setProgress({ done: 0, total: 0 });
    let task: ReturnType<PdfJs["getDocument"]> | null = null;
    try {
      const pdfjs = await loadPdfJs();
      const data = new Uint8Array(await file.arrayBuffer());
      // Data files copied to public/ by tools/dev/copy-pdfjs-assets.mjs: character
      // maps for CJK and other CID fonts, the standard 14 fonts for PDFs that do
      // not embed them, and the JPEG 2000 / JBIG2 decoders for scanned pages.
      const base = `/pdfjs/${pdfjs.version}/`;
      task = pdfjs.getDocument({
        data,
        disableWorkerRendering: true,
        cMapUrl: base + "cmaps/",
        cMapPacked: true,
        standardFontDataUrl: base + "standard_fonts/",
        wasmUrl: base + "wasm/",
        iccUrl: base + "iccs/",
      });
      const doc = await task.promise;
      const total = doc.numPages;
      if (token !== run.current) return;
      setProgress({ done: 0, total });
      const lowered: number[] = [];
      for (let n = 1; n <= total; n++) {
        const page = await doc.getPage(n);
        const base = page.getViewport({ scale: 1 });
        const useDpi = safeDpi(base.width, base.height, wantDpi);
        if (useDpi < wantDpi) lowered.push(n);
        const viewport = page.getViewport({ scale: pdfScale(useDpi) });
        const size = pdfPagePixels(base.width, base.height, useDpi);
        const canvas = document.createElement("canvas");
        canvas.width = size.width;
        canvas.height = size.height;
        await page.render({ canvas, viewport, background: "#ffffff" }).promise;
        const blob = await canvasToBlob(canvas, format, q);
        canvas.width = canvas.height = 0;
        page.cleanup();
        if (token !== run.current) return;
        const actual = blob.type === FORMATS[format].mime ? format : "png";
        const out: PageOut = { page: n, blob, url: urls.make(blob), size, dpi: useDpi, name: pageFileName(file.name, n, total, actual) };
        setPages((list) => [...list, out]);
        setProgress({ done: n, total });
      }
      if (lowered.length)
        setNotes([
          `Page${lowered.length > 1 ? "s" : ""} ${lowered.join(", ")} would be too large for a browser canvas at ${wantDpi} DPI, so ${lowered.length > 1 ? "they were" : "it was"} rendered at a lower DPI.`,
        ]);
    } catch (e) {
      if (token !== run.current) return;
      const name = (e as { name?: string })?.name;
      setError(
        name === "PasswordException"
          ? "This PDF is password protected. Remove the password in your PDF reader, then try again."
          : name === "InvalidPDFException"
            ? "This file does not look like a valid PDF, or it is damaged."
            : "The PDF could not be rendered in this browser. It may be damaged, or too large for this device.",
      );
    } finally {
      task?.destroy();
    }
  }

  const working = progress != null && (progress.total === 0 || progress.done < progress.total) && !error;
  const totalBytes = pages.reduce((s, p) => s + p.blob.size, 0);

  return (
    <div>
      <DropZone id="file" accept="application/pdf,.pdf" label="PDF file" hint="Up to 100 MB. Password-protected PDFs are not supported." onFiles={onFiles} />
      <PrivacyNote />
      {error && (
        <div style={{ marginBottom: 16 }}>
          <Notice tone="error" id="file-error" onClose={() => setError(null)}>
            {error}
          </Notice>
        </div>
      )}
      {file && (
        <p id="pdf-info" style={{ fontSize: 14 }}>
          <strong style={{ wordBreak: "break-all" }}>{file.name}</strong>, <FileSize bytes={file.size} />
        </p>
      )}

      <FormatPicker
        label="Image format"
        value={format}
        onChange={(v) => setFormat(v as OutputFormat)}
        options={[
          { value: "jpeg", label: "JPG" },
          { value: "png", label: "PNG" },
        ]}
      />
      <div className="form-group">
        <label className="form-label" htmlFor="dpi">
          Resolution <span className="label-hint">DPI</span>
        </label>
        <Select
          id="dpi"
          value={dpi}
          onChange={setDpi}
          searchable={false}
          ariaLabel="Resolution in DPI"
          options={DPI_OPTIONS.map((d) => ({
            value: String(d),
            label: `${d} DPI` + (d === 72 ? " (small, screen preview)" : d === 150 ? " (good for screens and email)" : d === 300 ? " (print quality, large files)" : ""),
          }))}
        />
        <div className="form-hint">
          A US Letter page at this setting is <Dimensions size={pdfPagePixels(612, 792, num(dpi) || 150)} />.
        </div>
      </div>
      {format === "jpeg" && <QualityField value={quality} onChange={setQuality} />}

      <div className="tool-actions">
        <button type="button" className="btn btn-primary" id="convert" disabled={!file || working} onClick={convert}>
          {working ? "Converting..." : "Convert pages"}
        </button>
        {pages.length > 1 && !working && (
          <button
            type="button"
            className="btn btn-secondary"
            id="download-zip"
            disabled={zipping}
            onClick={async () => {
              setZipping(true);
              setError(null);
              try {
                await downloadZip(
                  pages.map((p) => ({ blob: p.blob, name: p.name })),
                  "swiftfigure-pages.zip",
                );
              } catch {
                setError("The ZIP file could not be made, probably for lack of memory. Download the pages one by one instead.");
              } finally {
                setZipping(false);
              }
            }}
          >
            {zipping ? "Making ZIP..." : `Download all (ZIP, ${f.num(pages.length)} pages)`}
          </button>
        )}
      </div>
      {progress && progress.total > 0 && (
        <p className="text-muted mt-1" id="progress" role="status" style={{ fontSize: 13 }}>
          {f.num(progress.done)} of {f.num(progress.total)} pages converted
          {pages.length > 0 && (
            <>
              , <FileSize bytes={totalBytes} /> in total
            </>
          )}
        </p>
      )}
      {notes.map((n) => (
        <div className="mt-1" key={n}>
          <Notice tone="info">{n}</Notice>
        </div>
      ))}

      {pages.length > 0 && (
        <div
          id="pages"
          className="mt-2"
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 12 }}
        >
          {pages.map((p) => (
            <div key={p.page} data-page={p.page} style={{ border: "1px solid var(--border-soft)", borderRadius: 10, padding: 8, textAlign: "center" }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- a local object URL preview, not an optimizable asset */}
              <img
                src={p.url}
                alt={`Page ${p.page}`}
                loading="lazy"
                style={{ width: "100%", height: 180, objectFit: "contain", background: "var(--bg-soft)", borderRadius: 6 }}
              />
              <div style={{ fontSize: 13, fontWeight: 600, marginTop: 6 }}>Page {f.num(p.page)}</div>
              <div className="text-muted" style={{ fontSize: 12 }}>
                <Dimensions size={p.size} />, <FileSize bytes={p.blob.size} />
              </div>
              <button type="button" className="btn btn-secondary btn-sm mt-1" onClick={() => downloadBlob(p.blob, p.name)}>
                Download
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
