import { describe, expect, it } from "vitest";
import { currencyForTimeZone, guessCurrency } from "@/lib/currency";

describe("guessCurrency: browser languages first, time zone as fallback", () => {
  it("a named country wins", () => {
    expect(guessCurrency(["en-GB"], "America/New_York")).toBe("GBP");
    expect(guessCurrency(["de-DE"], "Europe/London")).toBe("EUR");
    expect(guessCurrency(["en-AU"])).toBe("AUD");
    // Unsupported region (India) is skipped and the next tag decides.
    expect(guessCurrency(["en-IN", "en-GB", "en-US"], "Asia/Kolkata")).toBe("GBP");
  });

  it("en-US defers to a clear non-US time zone (factory default on many devices)", () => {
    expect(guessCurrency(["en-US"], "Europe/London")).toBe("GBP");
    expect(guessCurrency(["en-US"], "Europe/Berlin")).toBe("EUR");
    expect(guessCurrency(["en-US"], "Australia/Sydney")).toBe("AUD");
    expect(guessCurrency(["en-US"], "America/Chicago")).toBe("USD");
    expect(guessCurrency(["en-US"], "Asia/Kolkata")).toBe("USD");
    expect(guessCurrency(["en-US"])).toBe("USD");
  });

  it("no country in the languages: the time zone decides, else USD", () => {
    expect(guessCurrency(["en"], "Europe/London")).toBe("GBP");
    expect(guessCurrency(["en"], "Europe/Dublin")).toBe("EUR");
    expect(guessCurrency(["en"], "America/Toronto")).toBe("CAD");
    expect(guessCurrency(["en"], "Asia/Kolkata")).toBe("USD");
    expect(guessCurrency([""], undefined)).toBe("USD");
    // A euro-area language with no region still means EUR.
    expect(guessCurrency(["fr"], "Europe/London")).toBe("EUR");
  });

  it("time zone map", () => {
    expect(currencyForTimeZone("Europe/London")).toBe("GBP");
    expect(currencyForTimeZone("Europe/Paris")).toBe("EUR");
    expect(currencyForTimeZone("Europe/Zurich")).toBe("CHF");
    expect(currencyForTimeZone("Europe/Stockholm")).toBeNull(); // SEK is not offered
    expect(currencyForTimeZone("America/New_York")).toBeNull(); // USD comes from the default
    expect(currencyForTimeZone(undefined)).toBeNull();
  });
});
