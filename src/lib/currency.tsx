"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { DEFAULT_LOCALE, fmtMoneyIn, fmtNumIn } from "@/lib/format";

export const CURRENCIES = {
  USD: { symbol: "$", name: "US Dollar" },
  EUR: { symbol: "€", name: "Euro" },
  GBP: { symbol: "£", name: "British Pound" },
  JPY: { symbol: "¥", name: "Japanese Yen" },
  AUD: { symbol: "A$", name: "Australian Dollar" },
  CAD: { symbol: "C$", name: "Canadian Dollar" },
  CHF: { symbol: "CHF", name: "Swiss Franc" },
  CNY: { symbol: "¥", name: "Chinese Yuan" },
  SGD: { symbol: "S$", name: "Singapore Dollar" },
  AED: { symbol: "AED", name: "UAE Dirham" },
  BRL: { symbol: "R$", name: "Brazilian Real" },
  ZAR: { symbol: "R", name: "South African Rand" },
  MXN: { symbol: "Mex$", name: "Mexican Peso" },
  KRW: { symbol: "₩", name: "Korean Won" },
} as const;

export type CurrencyCode = keyof typeof CURRENCIES;

const STORAGE_KEY = "sf_currency";
const LEGACY_KEY = "calchub_currency";
export const DEFAULT_CURRENCY: CurrencyCode = "USD";

// Euro-area countries (ISO 3166 alpha-2).
const EURO_REGIONS = new Set([
  "AT", "BE", "CY", "DE", "EE", "ES", "FI", "FR", "GR", "HR", "IE", "IT",
  "LT", "LU", "LV", "MT", "NL", "PT", "SI", "SK",
]);
const REGION_CURRENCY: Record<string, CurrencyCode> = {
  US: "USD", GB: "GBP", JP: "JPY", AU: "AUD", CA: "CAD",
  CH: "CHF", LI: "CHF", CN: "CNY", SG: "SGD", AE: "AED", BR: "BRL",
  ZA: "ZAR", MX: "MXN", KR: "KRW",
};
// Languages that, with no region given, almost always mean the euro area.
const EURO_LANGUAGES = new Set(["de", "fr", "es", "it", "nl", "pt", "fi", "el", "sk", "sl", "et", "lv", "lt", "mt", "ga"]);

/** Best guess of the visitor's currency from their browser language tags. */
export function guessCurrency(languages: readonly string[]): CurrencyCode {
  for (const tag of languages) {
    const parts = tag.split(/[-_]/);
    const region = parts.find((p, i) => i > 0 && /^[A-Za-z]{2}$/.test(p))?.toUpperCase();
    if (region) {
      if (EURO_REGIONS.has(region)) return "EUR";
      if (REGION_CURRENCY[region]) return REGION_CURRENCY[region];
    } else if (EURO_LANGUAGES.has(parts[0].toLowerCase())) {
      return "EUR";
    }
  }
  return DEFAULT_CURRENCY;
}

function isCode(c: unknown): c is CurrencyCode {
  return typeof c === "string" && Object.prototype.hasOwnProperty.call(CURRENCIES, c);
}

function readInitial(): CurrencyCode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_KEY);
    if (isCode(saved)) return saved;
  } catch {
    /* storage blocked */
  }
  return guessCurrency(browserLanguages());
}

/** The browser's first language tag that Intl can format numbers in. */
export function pickLocale(languages: readonly string[]): string {
  for (const tag of languages) {
    if (!tag) continue;
    try {
      if (Intl.NumberFormat.supportedLocalesOf([tag]).length) return tag;
    } catch {
      /* malformed tag */
    }
  }
  return DEFAULT_LOCALE;
}

function browserLanguages(): readonly string[] {
  return navigator.languages?.length ? navigator.languages : [navigator.language || ""];
}

type CurrencyCtx = {
  code: CurrencyCode;
  symbol: string;
  /** Locale for number display: grouping, decimal mark, symbol position. */
  locale: string;
  setCode: (c: CurrencyCode) => void;
};

const Ctx = createContext<CurrencyCtx>({
  code: DEFAULT_CURRENCY,
  symbol: CURRENCIES[DEFAULT_CURRENCY].symbol,
  locale: DEFAULT_LOCALE,
  setCode: () => {},
});

/**
 * Pages are pre-rendered with USD and en-US number format; the visitor's saved
 * or guessed currency and their browser locale are applied after hydration so
 * server and client markup match.
 */
export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [code, setState] = useState<CurrencyCode>(DEFAULT_CURRENCY);
  const [locale, setLocale] = useState(DEFAULT_LOCALE);

  useEffect(() => {
    // localStorage and navigator only exist in the browser, after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState(readInitial());
    setLocale(pickLocale(browserLanguages()));
  }, []);

  const setCode = useCallback((c: CurrencyCode) => {
    setState(c);
    try {
      localStorage.setItem(STORAGE_KEY, c);
    } catch {
      /* storage blocked */
    }
  }, []);

  const value = useMemo(() => ({ code, symbol: CURRENCIES[code].symbol, locale, setCode }), [code, locale, setCode]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCurrency() {
  return useContext(Ctx);
}

/**
 * Formatters in the visitor's locale and currency for anything a component
 * displays: money(1234) is "$1,234" in en-US and "1.234 €" in de-DE.
 * Article text and figure scripts keep fmtNum/fmtMoney (fixed US format).
 */
export function useFormat() {
  const { code, symbol, locale } = useContext(Ctx);
  return useMemo(
    () => ({
      locale,
      money: (n: number, decimals = 0) => fmtMoneyIn(n, symbol, code, decimals, locale),
      num: (n: number, decimals = 0) => fmtNumIn(n, decimals, locale),
    }),
    [code, symbol, locale],
  );
}
