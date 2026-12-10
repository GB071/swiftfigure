// Full dates in article text are marked at build time so the browser can show
// them in the visitor's locale (src/components/local-dates.tsx, 2026-12-10).
// The page HTML keeps the date exactly as written, which is what search
// engines index; only the visible text changes after load.
//
// Recognized: "6 April 2026", "April 6, 2026" (long) and "6 Apr 2026",
// "Apr 6, 2026" (short). Only text between tags is scanned, never markup, and
// impossible dates ("31 June 2026") are left alone.

const LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH = new Map<string, { m: number; style: "long" | "short" }>([
  ...LONG.map((n, m) => [n, { m, style: "long" as const }] as const),
  ...SHORT.filter((n) => n !== "May").map((n, m) => [n, { m: SHORT.indexOf(n), style: "short" as const }] as const),
  ["Sept", { m: 8, style: "short" }],
]);
const NAMES = [...MONTH.keys()].sort((a, b) => b.length - a.length).join("|");
const DMY = new RegExp(`\\b(\\d{1,2}) (${NAMES}) (\\d{4})\\b`, "g");
const MDY = new RegExp(`\\b(${NAMES}) (\\d{1,2}), (\\d{4})\\b`, "g");

function iso(y: number, m: number, d: number): string | null {
  if (d < 1 || d > new Date(Date.UTC(y, m + 1, 0)).getUTCDate()) return null;
  return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

function wrap(original: string, y: string, month: string, d: string): string {
  const info = MONTH.get(month);
  const value = info && iso(+y, info.m, +d);
  return value ? `<time datetime="${value}" data-d="${info.style}">${original}</time>` : original;
}

/** Wrap full dates in an HTML string's text in <time datetime data-d>. */
export function markDates(html: string): string {
  if (!/\d{4}/.test(html)) return html;
  let inTime = false;
  return html
    .split(/(<[^>]*>)/)
    .map((part) => {
      if (part.startsWith("<")) {
        if (/^<time\b/i.test(part)) inTime = true;
        else if (/^<\/time>/i.test(part)) inTime = false;
        return part;
      }
      if (inTime) return part;
      return part.replace(DMY, (m, d, mon, y) => wrap(m, y, mon, d)).replace(MDY, (m, mon, d, y) => wrap(m, y, mon, d));
    })
    .join("");
}

/** Options for each marked style, used by the browser-side rewrite. */
export const DATE_STYLES: Record<string, Intl.DateTimeFormatOptions> = {
  long: { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" },
  short: { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" },
};

/** A marked date in `locale`. */
export function formatMarkedDate(value: string, style: string, locale: string): string | null {
  const [y, m, d] = value.split("-").map(Number);
  const opts = DATE_STYLES[style];
  if (!opts || !y || !m || !d) return null;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(locale, opts);
}
