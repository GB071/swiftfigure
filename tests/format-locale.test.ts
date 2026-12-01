// Locale-aware display formatting (decided 2026-11-30): the browser locale
// sets grouping, decimal mark and symbol position; the symbol is ours.
import { describe, expect, it } from "vitest";
import { fmtMoney, fmtMoneyIn, fmtNum, fmtNumIn } from "../src/lib/format";
import { pickLocale } from "../src/lib/currency";

describe("fmtNumIn / fmtMoneyIn", () => {
  it("matches fmtNum/fmtMoney in en-US for positive values", () => {
    for (const n of [0, 1, 999.5, 1234.567, 1234567.891, 0.005, 284.445])
      for (const d of [0, 2]) {
        expect(fmtNumIn(n, d, "en-US")).toBe(fmtNum(n, d));
        expect(fmtMoneyIn(n, "$", "USD", d, "en-US")).toBe(fmtMoney(n, "$", d));
      }
  });

  it("follows the locale's separators and symbol position", () => {
    expect(fmtNumIn(1234567.891, 2, "de-DE")).toBe("1.234.567,89");
    expect(fmtMoneyIn(1234, "€", "EUR", 0, "de-DE")).toBe("1.234 €");
    expect(fmtMoneyIn(1234, "£", "GBP", 2, "en-GB")).toBe("£1,234.00");
    expect(fmtMoneyIn(1234, "A$", "AUD", 0, "en-US")).toBe("A$1,234");
    expect(fmtMoneyIn(1234, "CHF", "CHF", 0, "en-US")).toBe("CHF 1,234");
  });

  it("puts the minus sign first and never shows -0", () => {
    expect(fmtMoneyIn(-50, "$", "USD", 0, "en-US")).toBe("-$50");
    expect(fmtMoneyIn(-0.0001, "$", "USD", 0, "en-US")).toBe("$0");
    expect(fmtNumIn(-0.004, 2, "en-US")).toBe("0.00");
  });

  it("treats non-finite input as zero", () => {
    expect(fmtNumIn(NaN)).toBe("0");
    expect(fmtMoneyIn(Infinity, "$", "USD")).toBe("$0");
  });
});

describe("pickLocale", () => {
  it("takes the first usable tag and falls back to en-US", () => {
    expect(pickLocale(["de-DE", "en-US"])).toBe("de-DE");
    expect(pickLocale(["", "fr-FR"])).toBe("fr-FR");
    expect(pickLocale([])).toBe("en-US");
    expect(pickLocale(["not a tag!!"])).toBe("en-US");
  });
});
