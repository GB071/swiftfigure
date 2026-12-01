// The percentage calculator's five calculations, ported from the static
// page. Results are rounded to 3 decimals and shown with toString().
// Fixed 2026-12-01: a division by zero is NaN (the page shows "undefined" and
// a notice) instead of the old page's 0, which was a false answer.

export const fmtPct = (n: number): string => (Number.isFinite(n) ? (Math.round(n * 1000) / 1000).toString() : "undefined");

/** X% of Y */
export const percentOf = (x: number, y: number) => (x / 100) * y;
/** X is what % of Y (NaN when Y is 0: there is no answer) */
export const whatPercent = (x: number, y: number) => (y === 0 ? NaN : (x / y) * 100);
/** % change from X to Y (NaN when X is 0: a change from zero has no percentage) */
export const percentChange = (x: number, y: number) => (x === 0 ? NaN : ((y - x) / x) * 100);
/** X increased by Y% */
export const increaseBy = (x: number, y: number) => x * (1 + y / 100);
/** X decreased by Y% */
export const decreaseBy = (x: number, y: number) => x * (1 - y / 100);
