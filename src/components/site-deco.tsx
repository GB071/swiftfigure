// Decorative artwork drawn from SwiftFigure's own logo motifs: the speed
// lines and the rising bar chart. Palette: violet #5738F5 / #8A54FA, amber
// #F59E0B, mint #00B386. Purely decorative: aria-hidden, no pointer events.
import s from "./site-deco.module.css";

/** Small mark beside the homepage headline: three rising bars, as in the logo's chart. */
export function BarsMark({ size = 40 }: { size?: number }) {
  return (
    <svg className={s.mark} width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <rect x="6" y="26" width="9" height="16" rx="4.5" fill="#00B386" />
      <rect x="19.5" y="16" width="9" height="26" rx="4.5" fill="#F59E0B" />
      <rect x="33" y="6" width="9" height="36" rx="4.5" fill="#5738F5" />
    </svg>
  );
}

/** Speed lines, as on the left of the logo. */
export function SpeedLines({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 220 160" aria-hidden="true" focusable="false">
      <path d="M40 30h150" stroke="#5738F5" strokeOpacity="0.18" strokeWidth="14" strokeLinecap="round" />
      <path d="M80 62h110" stroke="#8A54FA" strokeOpacity="0.16" strokeWidth="14" strokeLinecap="round" />
      <path d="M20 94h170" stroke="#00B386" strokeOpacity="0.14" strokeWidth="14" strokeLinecap="round" />
      <path d="M110 126h80" stroke="#F59E0B" strokeOpacity="0.22" strokeWidth="14" strokeLinecap="round" />
    </svg>
  );
}

const DOTS: [number, number][] = [];
for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) DOTS.push([24 + c * 28, 16 + r * 28]);

/**
 * Side decorations for a page's top band: a graph-paper dot grid with rising
 * bars on the left, speed lines on the right. Place it inside a full-width,
 * position: relative band (hero, category header, info header); it fills the
 * band, centers the art vertically and scales it down to fit, so it never
 * crosses the band's edge. `height` limits it to the top of a band-less page.
 * Shown only where the gutter beside the 1200px content column is wider than
 * the art, so it never touches content.
 */
export function SideDeco({ height }: { height?: number }) {
  return (
    <div className={s.layer} style={height ? { bottom: "auto", height } : undefined} aria-hidden="true">
      <svg className={s.left} viewBox="0 0 220 250" aria-hidden="true" focusable="false">
        <g fill="#5738F5" fillOpacity="0.16">
          {DOTS.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2.2" />
          ))}
        </g>
        <rect x="40" y="168" width="22" height="66" rx="11" fill="#00B386" fillOpacity="0.16" />
        <rect x="76" y="134" width="22" height="100" rx="11" fill="#F59E0B" fillOpacity="0.2" />
        <rect x="112" y="96" width="22" height="138" rx="11" fill="#5738F5" fillOpacity="0.14" />
      </svg>
      <SpeedLines className={s.right} />
    </div>
  );
}
