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

// ------------------------------------------------------------------ Locale
// Display formatting in the visitor's browser locale (decided 2026-11-30):
// grouping, decimal mark and where the currency symbol goes follow the
// locale; the symbol itself is the one from the currency picker. Pages are
// pre-rendered with "en-US", which gives the same text as fmtNum/fmtMoney
// for positive numbers. Article figures and figure scripts keep using
// fmtNum/fmtMoney, since articles are written for a US/UK/EU reader.

export const DEFAULT_LOCALE = "en-US";

const numFormats = new Map<string, Intl.NumberFormat>();

function numberFormat(locale: string, decimals: number, currency?: string): Intl.NumberFormat {
  const key = `${locale}|${decimals}|${currency ?? ""}`;
  let f = numFormats.get(key);
  if (!f) {
    const opts: Intl.NumberFormatOptions = { minimumFractionDigits: decimals, maximumFractionDigits: decimals };
    if (currency) Object.assign(opts, { style: "currency", currency, currencyDisplay: "symbol" });
    try {
      f = new Intl.NumberFormat(locale, opts);
    } catch {
      f = new Intl.NumberFormat(DEFAULT_LOCALE, opts);
    }
    numFormats.set(key, f);
  }
  return f;
}

/**
 * Round the way fmtNum does (toFixed on the absolute value), so both give the
 * same digits; Intl alone rounds some halves differently. Also turns a value
 * that rounds to zero into +0, so nothing displays as "-0".
 */
function roundLikeToFixed(n: number, decimals: number): number {
  const r = +Math.abs(n).toFixed(decimals);
  return r === 0 ? 0 : n < 0 ? -r : r;
}

/**
 * Results this large (a quadrillion and up) are shown in scientific notation,
 * "1.784E30", rather than as dozens of digits: past about 16 digits a double
 * has no real precision left, and browsers even print those digits differently.
 */
export const SCI_FROM = 1e15;
export const TOO_LARGE = "Too large to show";

function sciFormat(locale: string, currency?: string): Intl.NumberFormat {
  const key = `${locale}|sci|${currency ?? ""}`;
  let f = numFormats.get(key);
  if (!f) {
    const opts: Intl.NumberFormatOptions = { notation: "scientific", maximumSignificantDigits: 4 };
    if (currency) Object.assign(opts, { style: "currency", currency, currencyDisplay: "symbol" });
    try {
      f = new Intl.NumberFormat(locale, opts);
    } catch {
      f = new Intl.NumberFormat(DEFAULT_LOCALE, opts);
    }
    numFormats.set(key, f);
  }
  return f;
}

/** Grouped number in `locale`: fmtNumIn(1234.5, 2, "de-DE") === "1.234,50". */
export function fmtNumIn(n: number, decimals = 0, locale = DEFAULT_LOCALE): string {
  if (n === Infinity || n === -Infinity) return TOO_LARGE; // an overflow, not zero
  if (!isFinite(n)) return "0";
  if (Math.abs(n) >= SCI_FROM) return sciFormat(locale).format(n);
  return numberFormat(locale, decimals).format(roundLikeToFixed(n, decimals));
}

const minorUnitCache = new Map<string, number>();

/** Decimal places a currency uses (ISO 4217 minor units): 2 for USD, 0 for JPY and KRW. */
export function minorUnits(code: string): number {
  let d = minorUnitCache.get(code);
  if (d === undefined) {
    try {
      d = new Intl.NumberFormat("en", { style: "currency", currency: code }).resolvedOptions().maximumFractionDigits ?? 2;
    } catch {
      d = 2;
    }
    minorUnitCache.set(code, d);
  }
  return d;
}

/**
 * Money in `locale`, with our own `symbol` in the place the locale puts the
 * currency: fmtMoneyIn(1234, "€", "EUR", 0, "de-DE") === "1.234 €".
 */
export function fmtMoneyIn(n: number, symbol: string, code: string, decimals = 0, locale = DEFAULT_LOCALE): string {
  if (n === Infinity || n === -Infinity) return TOO_LARGE; // an overflow, not zero
  if (!isFinite(n)) n = 0;
  // Never more decimals than the currency has: cents for USD/EUR/GBP, none
  // for yen or won, so money(500.95, 2) is "$500.95" but "¥501".
  decimals = Math.min(decimals, minorUnits(code));
  const big = Math.abs(n) >= SCI_FROM;
  const parts = (big ? sciFormat(locale, code) : numberFormat(locale, decimals, code)).formatToParts(big ? n : roundLikeToFixed(n, decimals));
  // The locale's own spacing for its symbol is kept ("€ 5" in Dutch, "$5" in
  // US English); only the symbol text is swapped for ours.
  let out = "";
  for (const p of parts) out += p.type === "currency" ? symbol : p.value;
  return out;
}
