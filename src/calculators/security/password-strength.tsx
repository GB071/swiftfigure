"use client";

import { useState } from "react";
import { checkPassword } from "@/formulas/security";

export default function Calculator() {
  const [pw, setPw] = useState("");
  const r = checkPassword(pw);

  return (
    <>
      <label className="form-label" htmlFor="pw">
        Password
      </label>
      <div className="input-wrap">
        <input
          type="text"
          id="pw"
          placeholder="Type a password..."
          autoComplete="off"
          spellCheck={false}
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          style={{ fontFamily: "monospace", fontSize: 16 }}
        />
      </div>
      <div className="tool-meter mt-3">
        <div className="tool-meter-fill" id="m" style={{ width: r.pct + "%", background: r.color }} />
      </div>
      <div className="mt-2" id="lbl" style={{ fontWeight: 600, fontSize: 16, color: r.color }}>
        {r.label}
      </div>

      <div className="tool-stats mt-3">
        <div className="tool-stat">
          <div className="num" id="len">
            {r.length}
          </div>
          <div className="lbl">Length</div>
        </div>
        <div className="tool-stat">
          <div className="num" id="entropy">
            {Math.round(r.entropy)}
          </div>
          <div className="lbl">Entropy bits</div>
        </div>
        <div className="tool-stat">
          <div className="num" id="pool">
            {r.pool}
          </div>
          <div className="lbl">Pool size</div>
        </div>
        <div className="tool-stat">
          <div className="num" id="time" style={{ fontSize: 16, lineHeight: 1.3 }}>
            {r.time}
          </div>
          <div className="lbl">Crack time</div>
        </div>
      </div>

      <div className="mt-3" id="tips">
        {r.tips.length > 0 && (
          <>
            <strong>Suggestions:</strong>
            <ul style={{ marginTop: 8, marginLeft: 20 }}>
              {r.tips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </>
        )}
      </div>
    </>
  );
}
