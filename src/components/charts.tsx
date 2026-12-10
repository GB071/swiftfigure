"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { compactNumber, drawGauge, labelEvery, niceScale, type DonutSegment, type GaugeRange } from "@/lib/charts";

/** Redraw after every render and on window resize. */
function useCanvas(draw: (c: HTMLCanvasElement) => void) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    draw(canvas);
    const onResize = () => draw(canvas);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  });
  return ref;
}

// Geometry of the old canvas donut at its full 260px size: outer radius
// size/2 - 8, inner radius 0.68 of that, first segment starting at 12 o'clock.
const D_SIZE = 260;
const D_OUTER = D_SIZE / 2 - 8;
const D_INNER = D_OUTER * 0.68;
const D_MID = (D_OUTER + D_INNER) / 2;
const D_CIRC = 2 * Math.PI * D_MID;

/**
 * Donut chart as SVG (was canvas until 2026-12-03). SVG is part of the page
 * HTML, so the chart shows before any script runs: on a phone the canvas
 * version appeared about a second late, and where the result card is near
 * the top of the screen that delayed Google's Largest Contentful Paint. It
 * is decorative; every value it shows is also in the result text.
 */
export function Donut({ segments, centerLabel, id = "chart", legend }: { segments: DonutSegment[]; centerLabel?: string; id?: string; legend?: ReactNode }) {
  let total = segments.reduce((s, x) => s + Math.max(x.value, 0), 0);
  if (total <= 0) total = 1;
  let start = 0;
  return (
    <div className={legend ? "chart-wrap has-legend" : "chart-wrap"}>
      <svg id={id} viewBox={`0 0 ${D_SIZE} ${D_SIZE}`} style={{ display: "block", width: "100%", maxWidth: D_SIZE, height: "auto", margin: "0 auto" }} aria-hidden="true" focusable="false">
        <g transform={`rotate(-90 ${D_SIZE / 2} ${D_SIZE / 2})`}>
          {segments.map((seg, i) => {
            const len = (Math.max(seg.value, 0) / total) * D_CIRC;
            const offset = start;
            start += len;
            if (len <= 0) return null;
            return (
              <circle
                key={i}
                cx={D_SIZE / 2}
                cy={D_SIZE / 2}
                r={D_MID}
                fill="none"
                stroke={seg.color}
                strokeWidth={D_OUTER - D_INNER}
                strokeDasharray={`${len} ${D_CIRC - len}`}
                strokeDashoffset={-offset}
              />
            );
          })}
        </g>
        {centerLabel && (
          <text x={D_SIZE / 2} y={D_SIZE / 2} textAnchor="middle" dominantBaseline="central" fill="#18181B" fontWeight={700} fontSize={14}>
            {centerLabel}
          </text>
        )}
      </svg>
      {legend}
    </div>
  );
}

export function Gauge({
  value,
  ranges,
  valueLabel,
  maxWidth,
  id = "gauge",
}: {
  value: number;
  ranges: GaugeRange[];
  valueLabel?: string;
  maxWidth?: number;
  id?: string;
}) {
  const ref = useCanvas((c) => drawGauge(c, value, ranges, { valueLabel, maxWidth }));
  return (
    <div className="gauge-wrap">
      <canvas id={id} ref={ref} />
    </div>
  );
}

export type ChartSeries = { label: string; color: string; values: number[] };

/**
 * Stacked bars over time (one bar per year or period), with an optional line
 * on top (a balance, say). Plain SVG, so it renders with the page and needs no
 * chart library. Shared by every money tool (roadmap 3d, "charts and tables
 * on every money tool"); pair it with the year-by-year table, which holds the
 * exact figures. Values below zero are drawn as zero.
 */
export function OverTimeChart({
  labels,
  bars,
  line,
  prefix = "",
  title,
  id = "over-time-chart",
  start,
}: {
  /** Optional starting point for the line at period 0 (label defaults to "0"). */
  start?: { line: number; label?: string; bars?: number[] };
  /** One per bar, e.g. "1", "2", ... or "2027". */
  labels: string[];
  /** Stacked from the bottom, in this order. */
  bars: ChartSeries[];
  line?: ChartSeries;
  /** Put before axis numbers, e.g. the currency symbol. */
  prefix?: string;
  /** Short description for screen readers. */
  title: string;
  id?: string;
}) {
  // Drawn at the figure's real width (measured after mount; 640 before), so the
  // 12px labels stay 12px on phones instead of shrinking with a scaled
  // 640-wide drawing (they read at about 6px on a 360px screen before 2026-12-10).
  const figRef = useRef<HTMLElement>(null);
  const [width, setWidth] = useState(640);
  useEffect(() => {
    const el = figRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([e]) => {
      const w = Math.round(e.contentRect.width);
      if (w > 0) setWidth(Math.max(280, Math.min(960, w)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const W = width, H = width < 480 ? 240 : 300, L = 56, R = 12, T = 14, B = 34;
  // `start` adds a period-0 point (e.g. the amount borrowed) so the line begins
  // where the user's money begins, not at the end of year 1. No bars are drawn there.
  if (start) {
    labels = [start.label ?? "0", ...labels];
    bars = bars.map((b, k) => ({ ...b, values: [start.bars?.[k] ?? 0, ...b.values] }));
    if (line) line = { ...line, values: [start.line, ...line.values] };
  }
  const n = labels.length;
  const totals = labels.map((_, i) => bars.reduce((s, b) => s + Math.max(0, b.values[i] ?? 0), 0));
  const top = Math.max(...totals, ...(line ? line.values.map((v) => Math.max(0, v)) : [0]), 0);
  const { max, step } = niceScale(top);
  const plotW = W - L - R, plotH = H - T - B;
  const slot = plotW / Math.max(1, n);
  const barW = Math.max(2, Math.min(36, slot * 0.7));
  const y = (v: number) => T + plotH - (Math.max(0, v) / max) * plotH;
  const x = (i: number) => L + slot * i + slot / 2;
  // About one year label per 44px, so short screens show fewer.
  const every = labelEvery(n, Math.max(4, Math.min(12, Math.floor(plotW / 44))));
  const grid: number[] = [];
  for (let v = 0; v <= max + step / 2; v += step) grid.push(v);
  const all = line ? [...bars, line] : bars;
  return (
    <figure className="over-time-chart" ref={figRef}>
      <svg id={id} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} style={{ display: "block", width: "100%", height: "auto" }}>
        {grid.map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="#E8E8EC" strokeWidth={1} />
            <text x={L - 8} y={y(v)} textAnchor="end" dominantBaseline="central" fontSize={12} fill="#71717A">
              {prefix + compactNumber(v)}
            </text>
          </g>
        ))}
        {labels.map((lab, i) => {
          let base = 0;
          return (
            <g key={i}>
              {bars.map((b, k) => {
                const v = Math.max(0, b.values[i] ?? 0);
                const y0 = y(base), y1 = y(base + v);
                base += v;
                return v > 0 ? <rect key={k} x={x(i) - barW / 2} y={y1} width={barW} height={Math.max(0, y0 - y1)} fill={b.color} rx={k === bars.length - 1 ? 2 : 0} /> : null;
              })}
              {((i % every === 0 && n - 1 - i >= every / 2) || i === n - 1) && (
                <text x={x(i)} y={H - B + 18} textAnchor="middle" fontSize={12} fill="#71717A">
                  {lab}
                </text>
              )}
            </g>
          );
        })}
        {line && n > 0 && (
          <>
            {/* Clip to the plot area so the stroke never draws below the x axis when the line ends at 0. */}
            <clipPath id={`${id}-clip`}>
              <rect x={L} y={0} width={plotW} height={T + plotH} />
            </clipPath>
            <polyline clipPath={`url(#${id}-clip)`} points={line.values.map((v, i) => `${x(i)},${y(v)}`).join(" ")} fill="none" stroke={line.color} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
          </>
        )}
      </svg>
      <figcaption className="chart-legend">
        {all.map((s) => (
          <span key={s.label} className="chart-legend-item">
            <span className={s === line ? "chart-swatch line" : "chart-swatch"} style={{ background: s.color }} aria-hidden="true" />
            {s.label}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
