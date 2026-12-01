"use client";

import { useEffect, useRef, useState } from "react";

type Mode = "focus" | "short" | "long";
const MODES: { mode: Mode; min: number; label: string }[] = [
  { mode: "focus", min: 25, label: "Focus 25m" },
  { mode: "short", min: 5, label: "Short break 5m" },
  { mode: "long", min: 15, label: "Long break 15m" },
];
const MODE_LABEL: Record<Mode, string> = { focus: "Focus session", short: "Short break", long: "Long break" };

const fmt = (remaining: number) => {
  const m = Math.floor(remaining / 60);
  const s = remaining % 60;
  return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
};

// Storage keys are unchanged so saved counts carry over.
const doneKey = () => "pomo_done_" + new Date().toDateString();
function getItem(k: string) {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
}
function setItem(k: string, v: number) {
  try {
    localStorage.setItem(k, String(v));
  } catch {
    /* storage unavailable */
  }
}

function ding() {
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g);
    g.connect(ctx.destination);
    o.frequency.value = 880;
    g.gain.setValueAtTime(0.3, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    o.start();
    o.stop(ctx.currentTime + 0.5);
  } catch {
    /* no audio */
  }
}

function notify(mode: Mode) {
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification("Pomodoro", { body: mode === "focus" ? "Focus session complete - take a break!" : "Break over - back to work!" });
  }
}

export default function Calculator() {
  const [mode, setMode] = useState<Mode>("focus");
  const [remaining, setRemaining] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState("0");
  const [streak, setStreak] = useState("0");
  const [mounted, setMounted] = useState(false);
  // The ticking logic mirrors the old script's variables, so a burst of
  // ticks between renders behaves exactly like the old page.
  const st = useRef({ total: 25 * 60, remaining: 25 * 60, running: false, mode: "focus" as Mode, doneCount: 0, timer: 0 as unknown as ReturnType<typeof setInterval>, endAt: 0 });

  useEffect(() => {
    const doneCount = parseInt(getItem(doneKey()) || "0", 10);
    st.current.doneCount = doneCount;
    /* eslint-disable react-hooks/set-state-in-effect -- saved counts are only readable after mount */
    setDone(String(doneCount));
    setStreak(String(parseInt(getItem("pomo_streak") || "0", 10)));
    setMounted(true);
    /* eslint-enable react-hooks/set-state-in-effect */
    const s = st.current;
    return () => clearInterval(s.timer);
  }, []);

  // The tab shows the countdown only while a session is running or paused
  // part-way; otherwise (and on unmount) the page's own title is restored.
  // (The old page replaced the title from page load on.)
  const pageTitle = useRef<string | null>(null);
  const total = (MODES.find((m) => m.mode === mode) as (typeof MODES)[number]).min * 60;
  const inSession = running || (remaining > 0 && remaining < total);
  useEffect(() => {
    if (!mounted) return;
    if (pageTitle.current === null) pageTitle.current = document.title;
    document.title = inSession ? fmt(remaining) + " - Pomodoro" : pageTitle.current;
  }, [mounted, inSession, remaining]);
  useEffect(
    () => () => {
      if (pageTitle.current !== null) document.title = pageTitle.current;
    },
    [],
  );

  const sync = () => {
    setRemaining(st.current.remaining);
    setRunning(st.current.running);
  };

  const tick = () => {
    const s = st.current;
    if (!s.running) return;
    // Measured from the clock, not counted per tick: browsers delay timers
    // in background tabs, so counting ticks would run slow.
    s.remaining = Math.max(0, Math.round((s.endAt - Date.now()) / 1000));
    if (s.remaining <= 0) {
      clearInterval(s.timer);
      s.running = false;
      sync();
      ding();
      if (s.mode === "focus") {
        s.doneCount++;
        setItem(doneKey(), s.doneCount);
        setDone(String(s.doneCount));
        const next = parseInt(getItem("pomo_streak") || "0", 10) + 1;
        setItem("pomo_streak", next);
        setStreak(String(next));
      }
      notify(s.mode);
      return;
    }
    sync();
  };

  const startPause = () => {
    const s = st.current;
    if (s.running) {
      s.running = false;
      clearInterval(s.timer);
    } else {
      s.running = true;
      s.endAt = Date.now() + s.remaining * 1000;
      s.timer = setInterval(tick, 1000);
      if ("Notification" in window && Notification.permission === "default") Notification.requestPermission();
    }
    sync();
  };

  const reset = () => {
    const s = st.current;
    clearInterval(s.timer);
    s.running = false;
    s.remaining = s.total;
    sync();
  };

  const pickMode = (m: Mode, min: number) => {
    const s = st.current;
    s.mode = m;
    s.total = s.remaining = min * 60;
    s.running = false;
    clearInterval(s.timer);
    setMode(m);
    sync();
  };

  return (
    <>
      <div style={{ maxWidth: 560, margin: "0 auto" }}>
        <div className="pomo-modes">
          {MODES.map((m) => (
            <button
              key={m.mode}
              type="button"
              className={"pomo-mode-btn" + (mode === m.mode ? " active" : "")}
              data-mode={m.mode}
              data-min={m.min}
              onClick={() => pickMode(m.mode, m.min)}
            >
              {m.label}
            </button>
          ))}
        </div>
        <div className="pomo-mode" id="modeLbl">
          {MODE_LABEL[mode]}
        </div>
        <div className="pomo-display" id="disp" aria-live="off">
          {fmt(remaining)}
        </div>
        <div className="pomo-controls">
          <button type="button" className="pomo-btn primary" id="startBtn" onClick={startPause}>
            {running ? "Pause" : "Start"}
          </button>
          <button type="button" className="pomo-btn outline" id="resetBtn" onClick={reset}>
            Reset
          </button>
        </div>
        <div className="tool-stats mt-3">
          <div className="tool-stat">
            <div className="num" id="done">
              {done}
            </div>
            <div className="lbl">Sessions today</div>
          </div>
          <div className="tool-stat">
            <div className="num" id="streak">
              {streak}
            </div>
            <div className="lbl">Sessions completed (all time)</div>
          </div>
        </div>
      </div>
    </>
  );
}
