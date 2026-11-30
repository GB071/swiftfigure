"use client";

import { useEffect, useRef } from "react";
import { drawDonut, drawGauge, type DonutSegment, type GaugeRange } from "@/lib/charts";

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

export function Donut({ segments, centerLabel, id = "chart" }: { segments: DonutSegment[]; centerLabel?: string; id?: string }) {
  const ref = useCanvas((c) => drawDonut(c, segments, { centerLabel }));
  return (
    <div className="chart-wrap">
      <canvas id={id} ref={ref} />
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
