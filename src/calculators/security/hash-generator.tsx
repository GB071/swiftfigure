"use client";

import { useEffect, useState } from "react";
import { CopyButton } from "@/components/controls";
import { md5, shaHex } from "@/formulas/security";

type Sha = { sha1: string; sha256: string; sha512: string };

const ROWS = [
  { id: "md5", label: <>MD5 <span className="text-muted" style={{ fontSize: 12 }}>(legacy)</span></>, height: 60 },
  { id: "sha1", label: "SHA-1", height: 60 },
  { id: "sha256", label: "SHA-256", height: 60 },
  { id: "sha512", label: "SHA-512", height: 80 },
] as const;

export default function Calculator() {
  const [text, setText] = useState("Hello World");
  // SHA digests come from the async Web Crypto API; MD5 is synchronous.
  const [sha, setSha] = useState<Sha | null>(null);

  useEffect(() => {
    let live = true;
    (async () => {
      const sha1 = await shaHex("SHA-1", text);
      const sha256 = await shaHex("SHA-256", text);
      const sha512 = await shaHex("SHA-512", text);
      if (live) setSha({ sha1, sha256, sha512 });
    })();
    return () => {
      live = false;
    };
  }, [text]);

  // MD5 throws on lone surrogates (encodeURIComponent), as on the old page.
  let md5Hex = "";
  try {
    md5Hex = md5(text);
  } catch {
    /* keep empty */
  }
  const values: Record<string, string> = { md5: md5Hex, sha1: sha?.sha1 ?? "", sha256: sha?.sha256 ?? "", sha512: sha?.sha512 ?? "" };

  return (
    <>
      <label className="form-label" htmlFor="t">
        Input text
      </label>
      <textarea id="t" className="tool-textarea" placeholder="Type or paste text..." value={text} onChange={(e) => setText(e.target.value)} />

      <div style={{ display: "grid", gap: 14, marginTop: 24 }}>
        {ROWS.map((r) => (
          <div className="io-block" key={r.id}>
            <label className="form-label" htmlFor={r.id}>
              {r.label}
            </label>
            <CopyButton className="copy-btn" getText={() => values[r.id]} />
            <textarea id={r.id} className="tool-output" readOnly value={values[r.id]} style={{ minHeight: "auto", height: r.height, fontSize: 13 }} />
          </div>
        ))}
      </div>
    </>
  );
}
