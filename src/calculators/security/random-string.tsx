"use client";

import { useEffect, useState } from "react";
import { CopyButton, Select } from "@/components/controls";
import { Notice } from "@/components/notice";
import { generateStrings, MAX_STRING_CHARS, STRING_SETS, stringProblem } from "@/formulas/security";
import { RefreshCw } from "lucide-react";

const CHARSETS = [
  { value: "alphanum", label: "Alphanumeric (A-Z, a-z, 0-9)" },
  { value: "hex", label: "Hex (0-9, a-f)" },
  { value: "lower", label: "Lowercase letters" },
  { value: "upper", label: "Uppercase letters" },
  { value: "num", label: "Numbers only" },
  { value: "alphanumsym", label: "Alphanumeric + symbols" },
  { value: "base58", label: "Base58 (no 0/O/I/l)" },
  { value: "urlsafe", label: "URL-safe (A-Z, a-z, 0-9, - and _)" },
  { value: "custom", label: "Custom" },
];

export default function Calculator() {
  const [len, setLen] = useState("32");
  const [count, setCount] = useState("1");
  const [charset, setCharset] = useState("alphanum");
  const [custom, setCustom] = useState("abcdef0123456789");
  const [nonce, setNonce] = useState(0);
  const [out, setOut] = useState("");

  const pool = (charset === "custom" ? custom : STRING_SETS[charset]) || "";
  const problem = stringProblem(len, count, pool);

  // Generated in the browser with crypto.getRandomValues. Invalid settings
  // show a notice and leave the previous output in place.
  useEffect(() => {
    if (problem) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- random output is generated in the browser only
    setOut(generateStrings(+len, +count, pool));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- problem and pool derive from these
  }, [len, count, charset, custom, nonce]);

  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div className="form-group">
          <label className="form-label" htmlFor="len">
            Length
          </label>
          <div className="input-wrap">
            <input type="number" id="len" value={len} min={1} max={MAX_STRING_CHARS} onChange={(e) => setLen(e.target.value)} />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="count">
            Quantity
          </label>
          <div className="input-wrap">
            <input type="number" id="count" value={count} min={1} max={1000} onChange={(e) => setCount(e.target.value)} />
          </div>
        </div>
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="charset">
          Character set
        </label>
        <Select id="charset" value={charset} onChange={setCharset} options={CHARSETS} ariaLabel="Character set" />
      </div>
      <div className={"form-group" + (charset === "custom" ? "" : " hidden")} id="customWrap">
        <label className="form-label" htmlFor="custom">
          Custom character set
        </label>
        <div className="input-wrap">
          <input type="text" id="custom" value={custom} onChange={(e) => setCustom(e.target.value)} />
        </div>
      </div>

      {problem && (
        <Notice tone="warning" id="problem">
          {problem}
        </Notice>
      )}
      <button type="button" className="btn btn-primary" id="gen" disabled={!!problem} onClick={() => setNonce((n) => n + 1)}>
        <RefreshCw size={16} aria-hidden="true" /> Generate
      </button>
      <div className="io-block mt-3">
        <CopyButton id="copy" className="copy-btn" getText={() => out}>
          Copy all
        </CopyButton>
        <textarea id="out" className="tool-output" readOnly aria-label="Generated strings" value={out} />
      </div>
    </>
  );
}
