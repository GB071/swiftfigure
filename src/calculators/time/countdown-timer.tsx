"use client";

import { useEffect, useRef, useState } from "react";
import { DateInput } from "@/components/date-input";
import { Notice } from "@/components/notice";
import { countdownParts, defaultCountdownTarget } from "@/formulas/time";

const BOX = { padding: "20px 8px", borderRadius: 14 } as const;
const NUM = { fontSize: 48, fontWeight: 800, lineHeight: 1, fontFamily: "monospace" } as const;
const UNIT = { fontSize: 12, color: "var(--text-muted)", textTransform: "uppercase", marginTop: 6 } as const;

type View = { d: string; h: string; m: string; s: string; lbl: string; msg: string; msgColor?: string };

export default function Calculator() {
  // The target is set after mount (it depends on today's date); until then
  // the display shows the same zeros as the old page's markup.
  const [target, setTarget] = useState("");
  const [title, setTitle] = useState("My countdown");
  const [view, setView] = useState<View>({ d: "0", h: "0", m: "0", s: "0", lbl: "Time remaining", msg: "" });
  const [badTarget, setBadTarget] = useState(false);
  const live = useRef({ target: "", title: "My countdown" });

  // An invalid target leaves the display as it was and shows a notice.
  const update = () => {
    const t = new Date(live.current.target);
    if (isNaN(t.getTime())) {
      setBadTarget(true);
      return;
    }
    setBadTarget(false);
    const p = countdownParts(t.getTime() - new Date().getTime());
    setView((v) => ({
      d: p.d,
      h: p.h,
      m: p.m,
      s: p.s,
      lbl: live.current.title || "Time remaining",
      msg: p.done ? "🎉 Time is up!" : "",
      msgColor: p.done ? "var(--success)" : v.msgColor,
    }));
  };

  useEffect(() => {
    const def = defaultCountdownTarget(new Date());
    live.current.target = def;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the default depends on the current date
    setTarget(def);
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
     
  }, []);

  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, maxWidth: 560, margin: "0 auto" }}>
        <div>
          <label className="form-label" htmlFor="target">
            Target date &amp; time
          </label>
          <DateInput
            id="target"
            withTime
            value={target}
            onChange={(v) => {
              setTarget(v);
              live.current.target = v;
              update();
            }}
            ariaLabel="Target date and time"
          />
          {badTarget && (
            <Notice tone="warning" id="target-notice">
              Pick a target date and time to start the countdown.
            </Notice>
          )}
        </div>
        <div>
          <label className="form-label" htmlFor="title">
            Label (optional)
          </label>
          <div className="input-wrap">
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                live.current.title = e.target.value;
                update();
              }}
              style={{ textAlign: "left", padding: 14, fontSize: 16 }}
            />
          </div>
        </div>
      </div>

      <div style={{ marginTop: 40, textAlign: "center" }}>
        <div id="lbl" style={{ fontSize: 14, textTransform: "uppercase", letterSpacing: 1, color: "var(--text-muted)", fontWeight: 600 }}>
          {view.lbl}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginTop: 20, maxWidth: 560, marginLeft: "auto", marginRight: "auto" }}>
          <div style={{ ...BOX, background: "var(--primary-light)" }}>
            <div style={{ ...NUM, color: "var(--primary)" }} id="d">
              {view.d}
            </div>
            <div style={UNIT}>Days</div>
          </div>
          <div style={{ ...BOX, background: "var(--accent-light)" }}>
            <div style={{ ...NUM, color: "var(--accent-text)" }} id="h">
              {view.h}
            </div>
            <div style={UNIT}>Hours</div>
          </div>
          <div style={{ ...BOX, background: "#fff4e6" }}>
            <div style={{ ...NUM, color: "#b45309" }} id="m">
              {view.m}
            </div>
            <div style={UNIT}>Minutes</div>
          </div>
          <div style={{ ...BOX, background: "#ffe6f0" }}>
            <div style={{ ...NUM, color: "#be185d" }} id="s">
              {view.s}
            </div>
            <div style={UNIT}>Seconds</div>
          </div>
        </div>
        <div id="msg" className="mt-3" style={{ fontSize: 18, fontWeight: 600, color: view.msgColor }}>
          {view.msg}
        </div>
      </div>
    </>
  );
}
