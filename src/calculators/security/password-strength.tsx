"use client";

import { useEffect, useState } from "react";
import { fmtCrackTime } from "@/formulas/security";
import { guessesDisplay, loadPasswordChecker, type PasswordChecker } from "@/formulas/password-check";

export default function Calculator() {
  const [pw, setPw] = useState("");
  const [check, setCheck] = useState<PasswordChecker | null>(null);
  const [failed, setFailed] = useState(false);

  // zxcvbn and its word lists are large: load them after the page appears.
  useEffect(() => {
    let live = true;
    loadPasswordChecker()
      .then((c) => live && setCheck(() => c))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, []);

  const r = check && pw ? check(pw) : null;
  const g = r ? guessesDisplay(r.guesses) : null;
  const status = failed
    ? "The checker could not load. Reload the page to try again."
    : !check
      ? "Loading the checker..."
      : r
        ? r.label
        : "Type a password";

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
        <div
          className="tool-meter-fill"
          id="m"
          style={{ width: (r ? r.pct : 0) + "%", background: r ? r.color : "var(--border)" }}
        />
      </div>
      <div
        className="mt-2"
        id="lbl"
        aria-live="polite"
        style={{ fontWeight: 600, fontSize: 16, color: r ? r.color : "var(--text-muted)" }}
      >
        {status}
      </div>

      <div className="tool-stats mt-3">
        <div className="tool-stat">
          <div className="num" id="guesses">
            {!g ? "-" : "exact" in g ? g.exact : (
              <>
                10<sup style={{ fontSize: "0.6em", verticalAlign: "super", lineHeight: 0 }}>{g.exp}</sup>
              </>
            )}
          </div>
          <div className="lbl">Guesses needed</div>
        </div>
        <div className="tool-stat">
          <div className="num" id="online" style={{ fontSize: 16 }}>
            {r ? fmtCrackTime(r.onlineThrottledSeconds) : "-"}
          </div>
          <div className="lbl">Online attack</div>
        </div>
        <div className="tool-stat">
          <div className="num" id="slow" style={{ fontSize: 16 }}>
            {r ? fmtCrackTime(r.offlineSlowSeconds) : "-"}
          </div>
          <div className="lbl">Leak, slow hash</div>
        </div>
        <div className="tool-stat">
          <div className="num" id="fast" style={{ fontSize: 16 }}>
            {r ? fmtCrackTime(r.offlineFastSeconds) : "-"}
          </div>
          <div className="lbl">Leak, fast hash</div>
        </div>
      </div>

      <div className="mt-3" id="tips">
        {r && (r.warning || r.tips.length > 0) && (
          <>
            {r.warning && (
              <p style={{ margin: "0 0 8px" }}>
                <strong>Warning:</strong> {r.warning}
              </p>
            )}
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
          </>
        )}
      </div>
    </>
  );
}
