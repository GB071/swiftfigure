"use client";

import { useEffect, useState } from "react";
import { CopyButton, ModeTabs } from "@/components/controls";
import { Notice } from "@/components/notice";
import { hashBytes, normalizeHash, type HashAlg } from "@/formulas/security";

type Source = "text" | "file";

const ROWS: { id: string; alg: HashAlg; label: React.ReactNode; height: number }[] = [
  { id: "md5", alg: "MD5", label: <>MD5 <span className="text-muted" style={{ fontSize: 12 }}>(legacy)</span></>, height: 60 },
  { id: "sha1", alg: "SHA-1", label: <>SHA-1 <span className="text-muted" style={{ fontSize: 12 }}>(legacy)</span></>, height: 60 },
  { id: "sha256", alg: "SHA-256", label: "SHA-256", height: 60 },
  { id: "sha384", alg: "SHA-384", label: "SHA-384", height: 70 },
  { id: "sha512", alg: "SHA-512", label: "SHA-512", height: 80 },
];

/** Largest file hashed: the browser holds the whole file in memory. */
const MAX_FILE = 1024 * 1024 * 1024;

const fmtSize = (n: number) => (n < 1024 ? n + " bytes" : n < 1048576 ? (n / 1024).toFixed(1) + " KB" : (n / 1048576).toFixed(1) + " MB");

export default function Calculator() {
  const [source, setSource] = useState<Source>("text");
  const [text, setText] = useState("Hello World");
  const [file, setFile] = useState<File | null>(null);
  const [key, setKey] = useState("");
  const [check, setCheck] = useState("");
  const [values, setValues] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  // Hashing is asynchronous (Web Crypto, file reading); a newer input wins.
  useEffect(() => {
    let live = true;
    (async () => {
      let data: Uint8Array;
      if (source === "file") {
        if (!file) {
          setValues({});
          setProblem(null);
          return;
        }
        if (file.size > MAX_FILE) {
          setValues({});
          setProblem("Choose a file of 1 GB or less: the browser has to hold the whole file in memory to hash it.");
          return;
        }
        setBusy(true);
        data = new Uint8Array(await file.arrayBuffer());
      } else data = new TextEncoder().encode(text);
      const out: Record<string, string> = {};
      for (const r of ROWS) out[r.id] = await hashBytes(r.alg, data, key || undefined);
      if (!live) return;
      setValues(out);
      setProblem(null);
      setBusy(false);
    })().catch((e) => {
      if (!live) return;
      setBusy(false);
      setProblem("The file could not be read: " + (e as Error).message);
    });
    return () => {
      live = false;
    };
  }, [source, text, file, key]);

  const want = normalizeHash(check);
  const match = want ? ROWS.find((r) => values[r.id] === want) : undefined;
  const prefix = key ? "HMAC-" : "";

  return (
    <>
      <ModeTabs
        ariaLabel="What to hash"
        value={source}
        onChange={setSource}
        modes={[
          { value: "text", label: "Text" },
          { value: "file", label: "File" },
        ]}
      />

      {source === "text" ? (
        <>
          <label className="form-label" htmlFor="t">
            Input text
          </label>
          <textarea id="t" className="tool-textarea" placeholder="Type or paste text..." value={text} onChange={(e) => setText(e.target.value)} />
        </>
      ) : (
        <div className="form-group">
          <label className="form-label" htmlFor="file">
            File <span className="label-hint">hashed in your browser, never uploaded</span>
          </label>
          <input type="file" id="file" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
          {file && (
            <p className="text-muted" id="file-info" style={{ fontSize: 13, margin: "6px 0 0" }}>
              {file.name}: {fmtSize(file.size)}
              {busy ? " - hashing..." : ""}
            </p>
          )}
        </div>
      )}

      <div className="tool-grid mt-3">
        <div className="form-group">
          <label className="form-label" htmlFor="key">
            Secret key <span className="label-hint">optional: gives HMAC values</span>
          </label>
          <div className="input-wrap">
            <input type="text" id="key" autoComplete="off" spellCheck={false} value={key} onChange={(e) => setKey(e.target.value)} />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="check">
            Compare with <span className="label-hint">paste a published hash</span>
          </label>
          <div className="input-wrap">
            <input type="text" id="check" autoComplete="off" spellCheck={false} value={check} onChange={(e) => setCheck(e.target.value)} />
          </div>
        </div>
      </div>

      {problem && (
        <Notice tone="warning" id="problem">
          {problem}
        </Notice>
      )}
      {check.trim() !== "" && Object.keys(values).length > 0 && (
        <Notice tone={match ? "success" : "warning"} id="check-result">
          {match ? `Match: this is the ${prefix}${match.alg} value.` : "No match with any of the values below."}
        </Notice>
      )}

      <div style={{ display: "grid", gap: 14, marginTop: 24 }}>
        {ROWS.map((r) => (
          <div className="io-block" key={r.id}>
            <label className="form-label" htmlFor={r.id}>
              {key ? "HMAC-" : ""}
              {r.label}
              {match === r && " ✓"}
            </label>
            <CopyButton className="copy-btn" getText={() => values[r.id] ?? ""} />
            <textarea
              id={r.id}
              className="tool-output"
              readOnly
              value={values[r.id] ?? ""}
              style={{ minHeight: "auto", height: r.height, fontSize: 13, outline: match === r ? "2px solid var(--success)" : undefined }}
            />
          </div>
        ))}
      </div>
    </>
  );
}
