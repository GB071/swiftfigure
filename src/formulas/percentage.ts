// The percentage calculator's five calculations, exact ports of the static
// page. Results are rounded to 3 decimals and shown with toString().

export const fmtPct = (n: number): string => (Math.round(n * 1000) / 1000).toString();

/** X% of Y */
export const percentOf = (x: number, y: number) => (x / 100) * y;
/** X is what % of Y (0 when Y is 0) */
export const whatPercent = (x: number, y: number) => (y === 0 ? 0 : (x / y) * 100);
/** % change from X to Y (0 when X is 0) */
export const percentChange = (x: number, y: number) => (x === 0 ? 0 : ((y - x) / x) * 100);
/** X increased by Y% */
export const increaseBy = (x: number, y: number) => x * (1 + y / 100);
/** X decreased by Y% */
export const decreaseBy = (x: number, y: number) => x * (1 - y / 100);
