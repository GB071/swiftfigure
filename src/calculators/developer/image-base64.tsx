"use client";

// The image is read in the browser with FileReader; nothing is uploaded.

import { useState } from "react";
import { Notice } from "@/components/notice";
import { decodeImage, fileInfo } from "@/formulas/text-tools";
import { CopyBtn } from "./copy-btn";

type Mode = "enc" | "dec";

export default function Calculator() {
  const [mode, setMode] = useState<Mode>("enc");
  const [out, setOut] = useState("");
  const [info, setInfo] = useState("");
  const [readError, setReadError] = useState(false);
  const [dataIn, setDataIn] = useState("");
  const decoded = decodeImage(dataIn);

  return (
    <>
      <div className="tool-actions">
        {(
          [
            ["enc", "Image to Base64"],
            ["dec", "Base64 to Image"],
          ] as [Mode, string][]
        ).map(([m, label]) => (
          <button key={m} type="button" className={"tool-action-btn" + (mode === m ? " active" : "")} data-m={m} onClick={() => setMode(m)}>
            {label}
          </button>
        ))}
      </div>

      <div id="enc" className={"mt-3" + (mode === "enc" ? "" : " hidden")}>
        <label className="form-label" htmlFor="file">
          Drop or pick an image
        </label>
        <input
          type="file"
          id="file"
          accept="image/*"
          style={{ padding: 24, width: "100%", border: "2px dashed var(--border)", borderRadius: 10, background: "var(--bg-soft)", cursor: "pointer" }}
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            const r = new FileReader();
            r.onload = () => {
              const result = String(r.result);
              setReadError(false);
              setOut(result);
              setInfo(fileInfo(f.name, f.size, result));
            };
            r.onerror = () => {
              setReadError(true);
              setOut("");
              setInfo("");
            };
            r.readAsDataURL(f);
          }}
        />
        {readError && (
          <div className="mt-2">
            <Notice tone="error" id="readError" onClose={() => setReadError(false)}>
              That file could not be read. Try picking it again.
            </Notice>
          </div>
        )}
        <div className="io-block mt-3">
          <label className="form-label" htmlFor="out">
            Data URL
          </label>
          <CopyBtn id="copy" getText={() => out} />
          <textarea id="out" className="tool-output" readOnly style={{ minHeight: 200, fontSize: 11 }} value={out} />
        </div>
        <div id="info" className="text-muted mt-2" style={{ fontSize: 13 }}>
          {info}
        </div>
      </div>

      <div id="dec" className={"mt-3" + (mode === "dec" ? "" : " hidden")}>
        <label className="form-label" htmlFor="dataIn">
          Paste data URL or Base64
        </label>
        <textarea
          id="dataIn"
          className="tool-textarea"
          style={{ minHeight: 120, fontSize: 12 }}
          placeholder="data:image/png;base64,..."
          value={dataIn}
          onChange={(e) => setDataIn(e.target.value)}
        />
        {decoded.state === "invalid" && (
          <div className="mt-2">
            <Notice tone="warning" id="decError">
              This doesn&apos;t look like an image. Paste a data URL or Base64 for a PNG, JPEG, GIF, WebP, SVG, BMP or ICO file.
            </Notice>
          </div>
        )}
        {decoded.state === "ok" && (
          <div id="decInfo" className="text-muted mt-2" style={{ fontSize: 13 }}>
            Detected: {decoded.kind.label} image
          </div>
        )}
        <div className="mt-3" style={{ textAlign: "center", padding: 24, background: "var(--bg-soft)", borderRadius: 10 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- a local data URL preview, not an optimisable asset */}
          <img
            id="preview"
            alt={decoded.state === "ok" ? decoded.kind.label + " preview" : ""}
            src={decoded.state === "ok" ? decoded.src : undefined}
            style={{ maxWidth: "100%", maxHeight: 400, borderRadius: 8, display: decoded.state === "ok" ? "block" : "none" }}
          />
        </div>
      </div>
    </>
  );
}
