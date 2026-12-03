"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { drawGauge, type DonutSegment, type GaugeRange } from "@/lib/charts";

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
