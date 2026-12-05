"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { MoreOptions } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { flag, useShareInputs } from "@/lib/share-inputs";
import {
  MAX_ENTRIES,
  MIN_TICK_GAP_MS,
  boundariesCrossed,
  MAX_TEXT,
  NAMES_PATTERN,
  easeOut,
  labelSize,
  listLines,
  parseEntries,
  randomFraction,
  randomIndex,
  removeEntry,
  segmentAngle,
  shuffleEntries,
  spinDuration,
  spinTarget,
  wheelLabel,
} from "@/formulas/spin-the-wheel";
import { Maximize, Minimize, RotateCw, Volume2, VolumeX } from "lucide-react";
import { playTick, playWin, unlockWheelSound } from "@/lib/wheel-sound";

const DEFAULT = "Olivia\nNoah\nAmelia\nLiam\nSophie\nLucas";

// Segment colors from the site palette, with a readable label color for each.
const PALETTE = [
  { fill: CHART_COLORS.invested, text: "#FFFFFF" },
  { fill: CHART_COLORS.returns, text: "#18181B" },
  { fill: CHART_COLORS.third, text: "#18181B" },
  { fill: "#24178F", text: "#FFFFFF" },
  { fill: "#E3DCFD", text: "#24178F" },
  { fill: "#047857", text: "#FFFFFF" },
] as const;

/** Color for segment i of n, never the same as a neighbor (the wheel wraps). */
function colorOf(i: number, n: number) {
  const k = i % PALETTE.length;
  if (n > 1 && i === n - 1 && k === 0) return PALETTE[2];
  return PALETTE[k];
}

const C = 200; // center of the 400 x 400 viewBox
const R = 190; // wheel radius
const point = (deg: number, r = R) => {
  const t = (deg * Math.PI) / 180;
  return `${(C + r * Math.sin(t)).toFixed(3)} ${(C - r * Math.cos(t)).toFixed(3)}`;
};
function segmentPath(i: number, n: number) {
  const a = segmentAngle(n);
  return `M ${C} ${C} L ${point(i * a)} A ${R} ${R} 0 ${a > 180 ? 1 : 0} 1 ${point((i + 1) * a)} Z`;
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Sound on or off, remembered on this device (listed in src/lib/site-storage.ts).
const SOUND_KEY = "sf_wheel_sound";

const TOGGLE = { display: "inline-flex", alignItems: "center", gap: 6, marginTop: 14 } as const;

export default function Calculator() {
  const [text, setText] = useState(DEFAULT);
  const [removeWinner, setRemoveWinner] = useState(false);
  useShareInputs({
    names: { value: text, set: setText, pattern: NAMES_PATTERN },
    remove: flag(removeWinner, setRemoveWinner),
  });

  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  // A winner waiting to be taken off the list before the next spin, so the
  // wheel does not change under the pointer while the result is showing.
  const [pending, setPending] = useState<string | null>(null);
  const [rest, setRest] = useState(0);
  const [sound, setSound] = useState(true);
  const soundOn = useRef(true);
  useEffect(() => {
    try {
      if (localStorage.getItem(SOUND_KEY) === "off") {
        setSound(false);
        soundOn.current = false;
      }
    } catch {
      /* storage unavailable: sound stays on */
    }
  }, []);
  const toggleSound = () => {
    const next = !sound;
    setSound(next);
    soundOn.current = next;
    try {
      localStorage.setItem(SOUND_KEY, next ? "on" : "off");
    } catch {
      /* not remembered */
    }
  };
  const [nativeFull, setNativeFull] = useState(false);
  const [fallbackFull, setFallbackFull] = useState(false);

  const wheelRef = useRef<SVGGElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const frame = useRef<number | null>(null);
  const done = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { entries, dropped } = parseEntries(text);
  const n = entries.length;
  const allLines = () => listLines(text);
  const problem = n === 0 ? "Add at least one name or option, one per line." : null;

  useEffect(
    () => () => {
      if (frame.current != null) cancelAnimationFrame(frame.current);
      if (done.current) clearTimeout(done.current);
    },
    [],
  );

  useEffect(() => {
    const onChange = () => setNativeFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  useEffect(() => {
    if (!fallbackFull) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFallbackFull(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [fallbackFull]);

  const spin = () => {
    if (spinning) return;
    let list = text;
    if (pending) {
      list = removeEntry(list, pending);
      setText(list);
      setPending(null);
    }
    const pool = parseEntries(list).entries;
    if (!pool.length) {
      setWinner(null);
      return;
    }
    const index = randomIndex(pool.length);
    const reduced = prefersReducedMotion();
    const duration = spinDuration(reduced);
    const from = rest;
    const to = spinTarget(from, index, pool.length, reduced ? 1 : 5, randomFraction());
    const apply = (deg: number) => wheelRef.current?.setAttribute("transform", `rotate(${deg} ${C} ${C})`);

    setSpinning(true);
    setWinner(null);
    if (soundOn.current) unlockWheelSound();
    const start = performance.now();
    let lastDeg = from;
    let lastTick = -Infinity;
    const step = (now: number) => {
      const deg = from + (to - from) * easeOut((now - start) / duration);
      apply(deg);
      // One tick per dividing line passing the pointer, so the ticks slow
      // down with the wheel; spaced out when many lines pass at once.
      if (!reduced && soundOn.current && boundariesCrossed(lastDeg, deg, pool.length) > 0 && now - lastTick >= MIN_TICK_GAP_MS) {
        playTick();
        lastTick = now;
      }
      lastDeg = deg;
      if (now - start < duration) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
    done.current = setTimeout(() => {
      if (frame.current != null) cancelAnimationFrame(frame.current);
      const end = to % 360;
      apply(end);
      setRest(end);
      setSpinning(false);
      const name = pool[index];
      setWinner(name);
      setHistory((h) => [...h, name]);
      if (soundOn.current) playWin();
      if (removeWinner) setPending(name);
    }, duration);
  };

  const setList = (list: string[]) => {
    setText(list.join("\n"));
    setPending(null);
  };

  const toggleFull = () => {
    if (document.fullscreenElement) {
      void document.exitFullscreen();
      return;
    }
    if (fallbackFull) {
      setFallbackFull(false);
      return;
    }
    const el = stageRef.current;
    if (el && typeof el.requestFullscreen === "function" && document.fullscreenEnabled) {
      el.requestFullscreen().catch(() => setFallbackFull(true));
    } else {
      setFallbackFull(true);
    }
  };
  const full = nativeFull || fallbackFull;

  const stageStyle: CSSProperties = full
    ? {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--bg)",
        overflow: "auto",
        ...(fallbackFull ? { position: "fixed", inset: 0, zIndex: 1000, borderRadius: 0 } : {}),
      }
    : {};
  const size = labelSize(n);

  return (
    <div className="calc-layout">
      <aside className="calc-result" ref={stageRef} style={stageStyle} aria-label="Wheel">
        <button
          type="button"
          id="wheel"
          onClick={spin}
          disabled={spinning || !!problem}
          aria-label="Spin the wheel"
          style={{
            display: "block",
            width: "100%",
            maxWidth: full ? "min(78vh, 92vw)" : 460,
            margin: "0 auto",
            padding: 0,
            border: 0,
            background: "none",
            cursor: spinning || problem ? "default" : "pointer",
          }}
        >
          <svg viewBox="0 0 400 400" width="100%" role="img" aria-label={n ? `Wheel with ${n} ${n === 1 ? "entry" : "entries"}` : "Empty wheel"} style={{ display: "block", overflow: "visible" }}>
            <circle cx={C} cy={C} r={R + 6} style={{ fill: "var(--primary-deep)" }} />
            <g ref={wheelRef} transform={`rotate(${rest} ${C} ${C})`}>
              {n === 0 && <circle cx={C} cy={C} r={R} style={{ fill: "var(--surface-1)" }} />}
              {n === 1 && <circle cx={C} cy={C} r={R} style={{ fill: PALETTE[0].fill }} />}
              {n > 1 &&
                entries.map((_, i) => (
                  <path key={i} d={segmentPath(i, n)} style={{ fill: colorOf(i, n).fill, stroke: "#FFFFFF", strokeWidth: n > 40 ? 0.5 : 1.5 }} />
                ))}
              {entries.map((name, i) => {
                const mid = (i + 0.5) * segmentAngle(n);
                return (
                  <text
                    key={i}
                    transform={`rotate(${mid - 90} ${C} ${C})`}
                    x={C + R - 14}
                    y={C}
                    textAnchor="end"
                    dominantBaseline="central"
                    style={{ fill: colorOf(i, n).text, fontSize: size, fontWeight: 700, fontFamily: "inherit", pointerEvents: "none" }}
                  >
                    {wheelLabel(name, n)}
                  </text>
                );
              })}
            </g>
            <circle cx={C} cy={C} r={34} style={{ fill: "#FFFFFF", stroke: "var(--primary-deep)", strokeWidth: 4 }} />
            <text x={C} y={C} textAnchor="middle" dominantBaseline="central" style={{ fill: "var(--primary)", fontSize: 15, fontWeight: 800, letterSpacing: 1 }}>
              SPIN
            </text>
            <path d={`M ${C - 15} 0 L ${C + 15} 0 L ${C} 34 Z`} style={{ fill: CHART_COLORS.third, stroke: "#FFFFFF", strokeWidth: 3, strokeLinejoin: "round" }} />
          </svg>
        </button>

        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginTop: 18 }}>
          <button type="button" className="btn btn-primary" id="spin" onClick={spin} disabled={spinning || !!problem} style={{ padding: "14px 40px", fontSize: 17 }}>
            <RotateCw size={16} aria-hidden="true" /> {spinning ? "Spinning..." : "Spin"}
          </button>
          <button type="button" className="btn btn-secondary btn-sm" id="fullscreen" onClick={toggleFull}>
            {full ? <Minimize size={14} aria-hidden="true" /> : <Maximize size={14} aria-hidden="true" />} {full ? "Exit full screen" : "Full screen"}
          </button>
          <button type="button" className="btn btn-secondary btn-sm" id="sound" onClick={toggleSound} aria-pressed={sound}>
            {sound ? <Volume2 size={14} aria-hidden="true" /> : <VolumeX size={14} aria-hidden="true" />} {sound ? "Sound on" : "Sound off"}
          </button>
        </div>

        <div className="result-summary" style={{ marginTop: 18, marginBottom: 0, borderBottom: 0, paddingBottom: 0, width: "100%" }}>
          <div className="label">{winner ? "The winner is" : "Result"}</div>
          <div className="value" id="winner" role="status" aria-live="polite" style={{ overflowWrap: "anywhere" }}>
            {spinning ? "Spinning..." : (winner ?? "-")}
          </div>
          {pending && !spinning && (
            <p className="text-muted" id="pending-note" style={{ fontSize: 14, marginTop: 8 }}>
              {pending} comes off the wheel when you spin again.
            </p>
          )}
          {history.length > 1 && (
            <p className="text-muted" id="history" style={{ fontSize: 14, marginTop: 8 }}>
              Winners so far: {history.join(", ")}{" "}
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setHistory(winner ? [winner] : [])}>
                Clear
              </button>
            </p>
          )}
        </div>
      </aside>

      <div className="calc-form">
        <label className="form-label" htmlFor="names">
          Names or options <span className="label-hint">one per line, up to {MAX_ENTRIES}</span>
        </label>
        <textarea
          id="names"
          className="tool-textarea"
          style={{ minHeight: 240 }}
          value={text}
          maxLength={MAX_TEXT}
          readOnly={spinning}
          onChange={(e) => {
            setText(e.target.value);
            setPending(null);
          }}
        />
        <div className="text-muted" id="entry-count" style={{ fontSize: 14, marginTop: 6 }}>
          {n} {n === 1 ? "entry" : "entries"} on the wheel
        </div>
        <label style={TOGGLE}>
          <input type="checkbox" id="remove-winner" checked={removeWinner} onChange={(e) => setRemoveWinner(e.target.checked)} /> Remove the winner after
          each spin
        </label>
        {problem && (
          <Notice tone="warning" id="problem">
            {problem}
          </Notice>
        )}
        {dropped > 0 && (
          <Notice tone="info" id="dropped">
            The wheel takes the first {MAX_ENTRIES} entries. {dropped} more {dropped === 1 ? "line is" : "lines are"} left off.
          </Notice>
        )}
        <MoreOptions>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button type="button" className="btn btn-secondary btn-sm" id="shuffle" disabled={spinning || n < 2} onClick={() => setList(shuffleEntries(allLines()))}>
              Shuffle the list
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              id="sort"
              disabled={spinning || n < 2}
              onClick={() => setList(allLines().sort((a, b) => a.localeCompare(b)))}
            >
              Sort A to Z
            </button>
            <button type="button" className="btn btn-secondary btn-sm" id="clear" disabled={spinning || !text} onClick={() => setList([])}>
              Clear the list
            </button>
          </div>
          <p className="text-muted" style={{ fontSize: 14, marginTop: 10 }}>
            Shuffling or sorting moves the names around the wheel. It does not change anyone&apos;s chance of winning.
          </p>
        </MoreOptions>
      </div>
    </div>
  );
}
