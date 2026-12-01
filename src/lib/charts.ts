// Canvas chart drawing, ported unchanged from the static site's main.js.

export type DonutSegment = { value: number; color: string };
export type GaugeRange = { from: number; to: number | null; label: string; color: string };

/** The page font (next/font gives it a generated family name). */
const pageFont = () => (typeof document !== "undefined" ? getComputedStyle(document.body).fontFamily : "") || "system-ui, sans-serif";

export const CHART_COLORS = { invested: "#5738F5", returns: "#00b386", third: "#f59e0b" } as const;

export function drawDonut(canvas: HTMLCanvasElement | null, segments: DonutSegment[], options?: { centerLabel?: string }) {
  if (!canvas || !canvas.parentElement) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const dpr = window.devicePixelRatio || 1;
  const size = Math.min(canvas.parentElement.clientWidth, 260);
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = size + "px";
  canvas.style.height = size + "px";
  ctx.scale(dpr, dpr);
  let total = segments.reduce((s, x) => s + x.value, 0);
  if (total <= 0) total = 1;
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 8;
  const inner = radius * 0.68;
  let start = -Math.PI / 2;
  ctx.clearRect(0, 0, size, size);
  for (const seg of segments) {
    const angle = (seg.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, start, start + angle);
    ctx.closePath();
    ctx.fillStyle = seg.color;
    ctx.fill();
    start += angle;
  }
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";
  if (options?.centerLabel) {
    ctx.fillStyle = "#18181B";
    ctx.font = `700 14px ${pageFont()}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(options.centerLabel, cx, cy);
  }
}

export function drawGauge(
  canvas: HTMLCanvasElement | null,
  value: number,
  ranges: GaugeRange[],
  options: { valueLabel?: string; maxWidth?: number } = {},
) {
  if (!canvas || !canvas.parentElement || !ranges.length) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const dpr = window.devicePixelRatio || 1;
  const parentW = canvas.parentElement.clientWidth || 320;
  const w = Math.min(parentW, options.maxWidth || 360);
  const h = 110;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.style.width = w + "px";
  canvas.style.height = h + "px";
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);

  const min = ranges[0].from;
  const last = ranges[ranges.length - 1];
  let max: number;
  if (last.to === Infinity || last.to == null) {
    const lastSpan = last.from - (ranges.length > 1 ? ranges[ranges.length - 2].from : ranges[0].from);
    max = last.from + Math.max(lastSpan, last.from * 0.2);
  } else {
    max = last.to;
  }
  const toOf = (r: GaugeRange) => (r.to === Infinity || r.to == null ? max : r.to);

  const barY = 50;
  const barH = 18;
  const padX = 14;
  const barW = w - padX * 2;

  ctx.fillStyle = "#52525B";
  ctx.font = `600 10px ${pageFont()}`;
  ctx.textAlign = "center";
  for (const r of ranges) {
    const midX = padX + (((r.from + toOf(r)) / 2 - min) / (max - min)) * barW;
    ctx.fillText(r.label, midX, 28);
  }

  const radius = barH / 2;
  ranges.forEach((r, i) => {
    const x = padX + ((r.from - min) / (max - min)) * barW;
    const segW = ((toOf(r) - r.from) / (max - min)) * barW;
    ctx.fillStyle = r.color;
    ctx.beginPath();
    const l = i === 0 ? radius : 0;
    const rr = i === ranges.length - 1 ? radius : 0;
    ctx.moveTo(x + l, barY);
    ctx.lineTo(x + segW - rr, barY);
    if (rr) ctx.arc(x + segW - rr, barY + radius, radius, -Math.PI / 2, Math.PI / 2);
    else ctx.lineTo(x + segW, barY + barH);
    ctx.lineTo(x + l, barY + barH);
    if (l) ctx.arc(x + l, barY + radius, radius, Math.PI / 2, -Math.PI / 2);
    else ctx.lineTo(x, barY);
    ctx.closePath();
    ctx.fill();
  });

  const v = Math.min(Math.max(value, min), max);
  const mx = padX + ((v - min) / (max - min)) * barW;
  ctx.strokeStyle = "#18181B";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(mx, barY - 4);
  ctx.lineTo(mx, barY + barH + 4);
  ctx.stroke();
  ctx.fillStyle = "#18181B";
  ctx.beginPath();
  ctx.moveTo(mx, barY - 4);
  ctx.lineTo(mx - 5, barY - 11);
  ctx.lineTo(mx + 5, barY - 11);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#5738F5";
  ctx.font = `800 14px ${pageFont()}`;
  ctx.textAlign = "center";
  ctx.fillText(options.valueLabel ?? value.toFixed(1), mx, barY + barH + 24);
}
