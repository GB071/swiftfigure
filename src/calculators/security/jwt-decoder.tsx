"use client";

import { useEffect, useState } from "react";
import { decodeJwt } from "@/formulas/security";
import { StatusIcon } from "@/components/status-icon";

const SAMPLE =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";

export default function Calculator() {
  const [jwt, setJwt] = useState(SAMPLE);
  // Dates are shown in the visitor's locale and time zone, so the claim
  // summary is only built in the browser (not during pre-rendering).
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- locale dates only after mount
  useEffect(() => setMounted(true), []);

  const r = decodeJwt(jwt);
  const info = mounted ? r.info : [];

  return (
    <>
      <label className="form-label" htmlFor="jwt">
        JWT token
      </label>
      <textarea id="jwt" className="tool-textarea" spellCheck={false} placeholder="Paste your JWT here..." value={jwt} onChange={(e) => setJwt(e.target.value)} />
      <div
        id="status"
        className="mt-2"
        style={{ fontSize: 14, color: r.ok === null ? undefined : r.ok ? "var(--success)" : "var(--danger)" }}
      >
        <StatusIcon ok={r.ok} />
        {r.status}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 20 }}>
        <div>
          <label className="form-label" htmlFor="head">
            Header
          </label>
          <textarea id="head" className="tool-output" readOnly value={r.head} style={{ minHeight: 160 }} />
        </div>
        <div>
          <label className="form-label" htmlFor="pay">
            Payload
          </label>
          <textarea id="pay" className="tool-output" readOnly value={r.pay} style={{ minHeight: 160 }} />
        </div>
      </div>
      <div className="mt-3">
        <label className="form-label" htmlFor="sig">
          Signature
        </label>
        <textarea id="sig" className="tool-output" readOnly value={r.sig} style={{ minHeight: 60, fontSize: 11 }} />
      </div>

      <div id="info" className="mt-3">
        {info.length > 0 && (
          <div style={{ background: "var(--bg-soft)", padding: 14, borderRadius: 8, fontSize: 14 }}>
            <ul style={{ marginLeft: 20 }}>
              {info.map((i) => (
                <li key={i.label}>
                  <strong>{i.label}:</strong> {i.value}
                  {i.expired !== undefined && (
                    <>
                      {" "}
                      ({i.expired ? <span style={{ color: "var(--danger)" }}>expired</span> : "not expired"})
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}
