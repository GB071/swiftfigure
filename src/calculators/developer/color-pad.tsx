"use client";

// The saturation/value square, hue strip and swatch shared by the Color
// Picker and HEX to RGB pages. Pointer maths and canvas drawing are ported
// from the old inline scripts.

import { useEffect, useRef, type CSSProperties } from "react";
import { hsvToRgb } from "@/formulas/color";

type Props = {
  H: number;
  S: number;
  V: number;
  swatch: string;
  onSV: (S: number, V: number) => void;
  onHue: (H: number) => void;
};

type Pt = MouseEvent | TouchEvent;
const clientXY = (ev: Pt) => {
  const t = "touches" in ev ? ev.touches[0] : (ev as MouseEvent);
  return [t.clientX, t.clientY];
};

/** Mouse/touch drag on `el`, calling `fromPoint` on press and every move. */
function useDrag(ref: React.RefObject<HTMLDivElement | null>, fromPoint: (ev: Pt, rect: DOMRect) => void) {
  const fn = useRef(fromPoint);
  useEffect(() => {
    fn.current = fromPoint;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const at = (ev: Pt) => fn.current(ev, el.getBoundingClientRect());
    const start = (ev: Pt) => {
      ev.preventDefault();
      at(ev);
      const m = (e: Event) => at(e as Pt);
      const u = () => {
        document.removeEventListener("mousemove", m);
        document.removeEventListener("mouseup", u);
        document.removeEventListener("touchmove", m);
        document.removeEventListener("touchend", u);
      };
      document.addEventListener("mousemove", m);
      document.addEventListener("mouseup", u);
      document.addEventListener("touchmove", m, { passive: false });
      document.addEventListener("touchend", u);
    };
    el.addEventListener("mousedown", start);
    el.addEventListener("touchstart", start, { passive: false });
    return () => {
      el.removeEventListener("mousedown", start);
      el.removeEventListener("touchstart", start);
    };
  }, [ref]);
}

export function ColorPad({ H, S, V, swatch, onSV, onHue }: Props) {
  const svRef = useRef<HTMLDivElement>(null);
  const hueRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useDrag(svRef, (ev, rect) => {
    const [x, y] = clientXY(ev);
    const cx = x - rect.left,
      cy = y - rect.top;
    onSV(Math.max(0, Math.min(100, (cx / rect.width) * 100)), Math.max(0, Math.min(100, 100 - (cy / rect.height) * 100)));
  });
  useDrag(hueRef, (ev, rect) => {
    const cx = clientXY(ev)[0] - rect.left;
    onHue(Math.max(0, Math.min(360, (cx / rect.width) * 360)));
  });

  useEffect(() => {
    const draw = () => {
      const sv = svRef.current,
        canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!sv || !canvas || !ctx) return;
      const w = (canvas.width = sv.clientWidth || 320),
        h = (canvas.height = sv.clientHeight || 220);
      const rgb = hsvToRgb(H, 100, 100);
      ctx.fillStyle = "rgb(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + ")";
      ctx.fillRect(0, 0, w, h);
      const gx = ctx.createLinearGradient(0, 0, w, 0);
      gx.addColorStop(0, "rgba(255,255,255,1)");
      gx.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = gx;
      ctx.fillRect(0, 0, w, h);
      const gy = ctx.createLinearGradient(0, 0, 0, h);
      gy.addColorStop(0, "rgba(0,0,0,0)");
      gy.addColorStop(1, "rgba(0,0,0,1)");
      ctx.fillStyle = gy;
      ctx.fillRect(0, 0, w, h);
    };
    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, [H]);

  return (
    <div className="cp">
      <div className="cp-sv" id="cpSV" ref={svRef}>
        <canvas ref={canvasRef} />
        <div className="cp-sv-marker" style={{ left: S + "%", top: 100 - V + "%" }} />
      </div>
      <div className="cp-hue" id="cpHue" ref={hueRef}>
        <div className="cp-hue-marker" style={{ left: (H / 360) * 100 + "%" }} />
      </div>
      <div className="cp-swatch" id="cpSwatch" style={{ "--c": swatch } as CSSProperties} />
    </div>
  );
}
