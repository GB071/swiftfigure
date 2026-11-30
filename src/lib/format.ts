// Number formatting. Ported unchanged from the static site's main.js so that
// every figure renders identically; parity tests depend on it.

/** Thousands-grouped number: fmtNum(1234567.891, 2) === '1,234,567.89'. */
export function fmtNum(n: number, decimals = 0): string {
  if (!isFinite(n)) return "0";
  const sign = n < 0 ? "-" : "";
  const parts = Math.abs(n).toFixed(decimals).split(".");
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return sign + parts.join(".");
}

/** Symbol + grouped number: fmtMoney(1234567, '$') === '$1,234,567'. */
export function fmtMoney(n: number, symbol: string, decimals = 0): string {
  return symbol + fmtNum(n, decimals);
}

/** Short form for axis labels: fmtCompact(1234567, '$') === '$1.23M'. */
export function fmtCompact(n: number, symbol: string): string {
  if (!isFinite(n)) return "0";
  const abs = Math.abs(n);
  if (abs >= 1e9) return symbol + (n / 1e9).toFixed(2) + "B";
  if (abs >= 1e6) return symbol + (n / 1e6).toFixed(2) + "M";
  if (abs >= 1e3) return symbol + (n / 1e3).toFixed(1) + "K";
  return symbol + Math.round(n);
}

/** `+value || 0`, the static site's rule: an empty field counts as zero. */
export function num(v: string | number): number {
  return +v || 0;
}
