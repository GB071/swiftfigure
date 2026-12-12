"use client";

import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode, type RefObject } from "react";
import { compactNumber, drawGauge, labelEvery, niceScale, type DonutSegment, type GaugeRange } from "@/lib/charts";
import { useCurrency, useFormat } from "@/lib/currency";
import { fmtMoneyIn } from "@/lib/format";

/** Clear the chart's highlight when the visitor taps or clicks anywhere else. */
function useDismiss(ref: RefObject<Element | null>, open: boolean, close: () => void) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [ref, open, close]);
}

/**
 * Money in the chart's currency and the visitor's number format. Charts in
 * the visitor's currency use it as-is; tools fixed to dollars or pounds pass
 * that symbol as `prefix`.
 */
function useChartMoney(prefix: string, format?: (n: number) => string) {
  const { symbol } = useCurrency();
  const f = useFormat();
  if (format) return format;
  if (prefix && prefix === symbol) return (n: number) => f.money(n);
  if (prefix === "£") return (n: number) => fmtMoneyIn(n, "£", "GBP", 0, f.locale);
  if (prefix === "$") return (n: number) => fmtMoneyIn(n, "$", "USD", 0, f.locale);
  if (prefix === "€") return (n: number) => fmtMoneyIn(n, "€", "EUR", 0, f.locale);
  return (n: number) => prefix + f.num(n);
}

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

/**
 * One donut slice as a filled ring segment, from `a0` to `a1` radians
 * clockwise from 12 o'clock. Slices were dashed circles until 2026-12-12, but
 * Android Chrome drew a small wedge where a dash met the circle's start point
 * at 12 o'clock; filled shapes have no dashes and no joins.
 */
function donutSlice(c: number, a0: number, a1: number): string {
  const pt = (r: number, a: number) => `${(c + r * Math.sin(a)).toFixed(3)} ${(c - r * Math.cos(a)).toFixed(3)}`;
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return (
    `M ${pt(D_OUTER, a0)} A ${D_OUTER} ${D_OUTER} 0 ${large} 1 ${pt(D_OUTER, a1)} ` +
    `L ${pt(D_INNER, a1)} A ${D_INNER} ${D_INNER} 0 ${large} 0 ${pt(D_INNER, a0)} Z`
  );
}

/**
 * Donut chart as SVG (was canvas until 2026-12-03). SVG is part of the page
 * HTML, so the chart shows before any script runs: on a phone the canvas
 * version appeared about a second late, and where the result card is near
 * the top of the screen that delayed Google's Largest Contentful Paint. It
 * is decorative; every value it shows is also in the result text.
 *
 * Give every segment a `label` and pass `money` (or `format`) and hovering or
 * tapping a slice shows its name, amount and share in the middle (2026-12-11). Screen
 * readers skip the chart; the same figures are in the result text or table.
 */
export function Donut({
  segments,
  centerLabel,
  id = "chart",
  legend,
  format,
  money,
}: {
  segments: DonutSegment[];
  centerLabel?: string;
  id?: string;
  legend?: ReactNode;
  /** Formats a segment's value for the hover read-out (for anything but money). */
  format?: (n: number) => string;
  /** Values are money: `true` for the visitor's currency, or the fixed symbol of
   * a country-specific tool ("$", "£", "€"). Whole units, in the visitor's number format. */
  money?: true | string;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const clear = () => setActive(null);
  const { symbol } = useCurrency();
  const fmt = useChartMoney(money === true ? symbol : (money ?? ""), format);
  const interactive = (!!format || money !== undefined) && segments.every((x) => x.label);
  const sum = segments.reduce((s, x) => s + Math.max(x.value, 0), 0);
  const act = interactive && active != null && (segments[active]?.value ?? 0) > 0 ? active : null;
  useDismiss(ref, act != null, clear);
  const total = sum > 0 ? sum : 1;
  const c = D_SIZE / 2;
  let start = 0;
  return (
    <div className={legend ? "chart-wrap has-legend" : "chart-wrap"}>
      <svg
        id={id}
        ref={ref}
        viewBox={`0 0 ${D_SIZE} ${D_SIZE}`}
        style={{ display: "block", width: "100%", maxWidth: D_SIZE, height: "auto", margin: "0 auto" }}
        aria-hidden="true"
        focusable="false"
        className={interactive ? "donut-interactive" : undefined}
        onPointerLeave={interactive ? (e) => e.pointerType === "mouse" && clear() : undefined}
      >
        <g>
          {segments.map((seg, i) => {
            const frac = Math.max(seg.value, 0) / total;
            const a0 = start * 2 * Math.PI;
            start += frac;
            if (frac <= 0) return null;
            const common = {
              className: "donut-slice",
              opacity: act == null || act === i ? 1 : 0.35,
              onPointerEnter: interactive ? () => setActive(i) : undefined,
              onPointerDown: interactive ? () => setActive(i) : undefined,
            };
            // A single slice is the whole ring: a plain stroked circle (no dash).
            if (frac > 0.9999) return <circle key={i} cx={c} cy={c} r={D_MID} fill="none" stroke={seg.color} strokeWidth={D_OUTER - D_INNER} {...common} />;
            // Run each slice a hair into the next so no background line shows
            // between them; the next slice is drawn on top.
            const a1 = Math.min(start * 2 * Math.PI + 0.004, a0 + 2 * Math.PI - 0.001);
            return <path key={i} d={donutSlice(c, a0, a1)} fill={seg.color} {...common} />;
          })}
        </g>
        {act != null ? (
          <>
            <text x={c} y={c - 20} textAnchor="middle" dominantBaseline="central" fill="#71717A" fontSize={12}>
              {segments[act].label}
            </text>
            <text x={c} y={c} textAnchor="middle" dominantBaseline="central" fill="#18181B" fontWeight={700} fontSize={17}>
              {fmt(segments[act].value)}
            </text>
            <text x={c} y={c + 20} textAnchor="middle" dominantBaseline="central" fill="#71717A" fontSize={12}>
              {((segments[act].value / total) * 100).toFixed(1)}%
            </text>
          </>
        ) : (
          centerLabel && (
            <text x={c} y={c} textAnchor="middle" dominantBaseline="central" fill="#18181B" fontWeight={700} fontSize={14}>
              {centerLabel}
            </text>
          )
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
  period,
  format,
}: {
  /** Word before numeric period labels in the hover box: "Year" gives "Year 3". */
  period?: string;
  /** Formats values in the hover box; defaults to money in the `prefix` currency. */
  format?: (n: number) => string;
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
  const money = useChartMoney(prefix, format);
  // The highlighted period: set by hover, tap or the arrow keys (2026-12-11).
  const [active, setActive] = useState<number | null>(null);
  const [said, setSaid] = useState("");
  // Series switched off from the legend, by label (2026-12-11).
  const [hidden, setHidden] = useState<string[]>([]);
  const tipRef = useRef<HTMLDivElement>(null);
  const clear = () => setActive(null);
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
  const W = width, H = width < 480 ? 240 : 300, R = 12, T = 14, B = 34;
  // `start` adds a period-0 point (e.g. the amount borrowed) so the line begins
  // where the user's money begins, not at the end of year 1. No bars are drawn there.
  if (start) {
    labels = [start.label ?? "0", ...labels];
    bars = bars.map((b, k) => ({ ...b, values: [start.bars?.[k] ?? 0, ...b.values] }));
    if (line) line = { ...line, values: [start.line, ...line.values] };
  }
  // A line that is just the stacked total (Paid in + Growth = Total value) is
  // not drawn: it can only meet each bar at its center, so it sloped across
  // the flat tops and looked as if it floated above them (2026-12-12). The
  // bar tops already show it; it stays in the hover read-out. A line with its
  // own meaning (a loan balance) is still drawn.
  const totalLine =
    line && line.values.length > 0 &&
    line.values.every((v, i) => Math.abs(v - bars.reduce((s, b) => s + Math.max(0, b.values[i] ?? 0), 0)) <= Math.max(1, Math.abs(v) * 0.002))
      ? line
      : undefined;
  if (totalLine) line = undefined;
  // Everything below draws only the series still switched on; the legend
  // lists them all. The axis rescales to what is shown.
  const allSeries = line ? [...bars, line] : bars;
  const fullLine = line;
  const off = hidden.filter((h) => allSeries.some((s) => s.label === h));
  bars = bars.filter((b) => !off.includes(b.label));
  if (line && off.includes(line.label)) line = undefined;
  const toggle = (label: string) => {
    if (!off.includes(label) && off.length >= allSeries.length - 1) return; // keep one series on
    setHidden(off.includes(label) ? off.filter((h) => h !== label) : [...off, label]);
  };
  const n = labels.length;
  const totals = labels.map((_, i) => bars.reduce((s, b) => s + Math.max(0, b.values[i] ?? 0), 0));
  const top = Math.max(...totals, ...(line ? line.values.map((v) => Math.max(0, v)) : [0]), 0);
  const { max, step } = niceScale(top);
  const grid: number[] = [];
  for (let v = 0; v <= max + step / 2; v += step) grid.push(v);
  // Left margin sized to the longest axis label: a fixed 56px cut off
  // "CHF400k" (2026-12-12). About 7px a character at 12px, plus the gap.
  const L = Math.max(40, Math.ceil(Math.max(...grid.map((v) => (prefix + compactNumber(v)).length)) * 7.2) + 12);
  const plotW = W - L - R, plotH = H - T - B;
  const slot = plotW / Math.max(1, n);
  const barW = Math.max(2, Math.min(36, slot * 0.7));
  const y = (v: number) => T + plotH - (Math.max(0, v) / max) * plotH;
  const x = (i: number) => L + slot * i + slot / 2;
  // About one year label per 44px, so short screens show fewer.
  const every = labelEvery(n, Math.max(4, Math.min(12, Math.floor(plotW / 44))));
  const all = line ? [...bars, line] : totalLine ? [...bars, totalLine] : bars;
  const act = active != null && active < n ? active : null;
  useDismiss(figRef, act != null, clear);
  const heading = (i: number) => (period && /^\d/.test(labels[i]) ? `${period} ${labels[i]}` : labels[i]);
  const readOut = (i: number) => [heading(i), ...all.map((s) => `${s.label} ${money(s.values[i] ?? 0)}`)].join(", ");
  const onKey = (e: KeyboardEvent) => {
    const keys: Record<string, (a: number | null) => number> = {
      ArrowRight: (a) => Math.min(n - 1, (a ?? -1) + 1),
      ArrowLeft: (a) => Math.max(0, (a ?? n) - 1),
      Home: () => 0,
      End: () => n - 1,
    };
    const go = keys[e.key];
    if (!go || n === 0) return;
    e.preventDefault();
    const next = go(act);
    setActive(next);
    setSaid(readOut(next));
  };
  // On a phone the floating box covered the axis and much of the plot, so
  // below 520px it sits under the chart instead, always shown, reading the
  // last period until a bar is tapped (2026-12-12). Its height stays the same
  // either way, so the page does not jump.
  const docked = width < 520;
  const shown = act ?? (docked && n > 0 ? n - 1 : null);
  const tipLeft = act == null ? 0 : x(act) / W;
  // Beside the highlighted period, on whichever side it fits, and never past
  // the chart's edges (long series names on a phone are wider than half).
  useLayoutEffect(() => {
    const tip = tipRef.current, fig = figRef.current;
    if (!tip || !fig) return;
    if (docked) {
      tip.style.left = "";
      tip.style.visibility = "visible";
      return;
    }
    const fw = fig.clientWidth, tw = tip.offsetWidth, at = tipLeft * fw, gap = 14;
    let left = at + gap + tw <= fw ? at + gap : at - gap - tw;
    left = Math.max(0, Math.min(left, fw - tw));
    tip.style.left = `${left}px`;
    tip.style.visibility = "visible";
  });
  return (
    <figure className="over-time-chart" ref={figRef} onPointerLeave={(e) => e.pointerType === "mouse" && clear()}>
      <svg
        id={id}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`${title}. Use the left and right arrow keys to read each value.`}
        tabIndex={0}
        onKeyDown={onKey}
        onBlur={clear}
        style={{ display: "block", width: "100%", height: "auto" }}
      >
        {act != null && <rect x={L + slot * act} y={T} width={slot} height={plotH} fill="#F1F1F4" />}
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
            {/* A dot on every period where there is room (at least 24px each), so it is
                clear the line meets each bar's top at its center (2026-12-11: with few
                wide bars the straight segments looked as if they missed the tops). */}
            {slot >= 24 &&
              line.values.map((v, i) => (i === act ? null : <circle key={i} cx={x(i)} cy={y(v)} r={3.5} fill="#fff" stroke={line.color} strokeWidth={2} />))}
            {act != null && <circle cx={x(act)} cy={y(line.values[act] ?? 0)} r={5} fill="#fff" stroke={line.color} strokeWidth={2.5} />}
          </>
        )}
        {/* One invisible column per period, on top, to catch hover and taps. */}
        {labels.map((_, i) => (
          <rect key={i} x={L + slot * i} y={T} width={slot} height={plotH} fill="transparent" onPointerEnter={() => setActive(i)} onPointerDown={() => setActive(i)} />
        ))}
      </svg>
      {shown != null && (
        <div ref={tipRef} className={docked ? "chart-tip is-docked" : "chart-tip"} aria-hidden="true" style={{ left: 0, visibility: "hidden" }}>
          <div className="chart-tip-title">
            {heading(shown)}
            {docked && act == null && <span className="chart-tip-hint"> - tap the chart for others</span>}
          </div>
          {all.map((s) => (
            <div key={s.label} className="chart-tip-row">
              <span className={s === line || s === totalLine ? "chart-swatch line" : "chart-swatch"} style={{ background: s === totalLine ? "transparent" : s.color }} />
              <span className="chart-tip-label">{s.label}</span>
              <strong>{money(s.values[shown] ?? 0)}</strong>
            </div>
          ))}
        </div>
      )}
      <span className="sr-only" aria-live="polite">
        {said}
      </span>
      <figcaption className="chart-legend">
        {allSeries.map((s) => {
          const shown = !off.includes(s.label);
          return (
            <button
              key={s.label}
              type="button"
              className={shown ? "chart-legend-item" : "chart-legend-item is-off"}
              aria-pressed={shown}
              title={shown ? `Hide ${s.label}` : `Show ${s.label}`}
              onClick={() => toggle(s.label)}
            >
              <span className={s === fullLine ? "chart-swatch line" : "chart-swatch"} style={{ background: s.color }} aria-hidden="true" />
              {s.label}
            </button>
          );
        })}
      </figcaption>
    </figure>
  );
}
