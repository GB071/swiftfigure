// Dates and times follow the visitor's browser locale (2026-12-10). Without a
// known locale (pre-rendering, and the parity tests, which render without the
// provider) every tool keeps its old fixed format; inside CurrencyProvider the
// browser's language decides: "Mar 15, 2027" (en-US), "15 Mar 2027" (en-GB),
// "15. März 2027" (de-DE), a 12- or 24-hour clock, and the calendar's first
// weekday (Sunday in the US, Monday in the UK and Germany).

import { act, fireEvent, render } from "@testing-library/react";
import type { ReactElement } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { CurrencyProvider } from "@/lib/currency";
import { DateInput } from "@/components/date-input";
import Age from "@/calculators/time/age-calculator";
import BusinessDays from "@/calculators/time/business-days";

const original = Object.getOwnPropertyDescriptor(Navigator.prototype, "languages");

function inLocale(lang: string, ui: ReactElement) {
  Object.defineProperty(navigator, "languages", { value: [lang], configurable: true });
  return render(<CurrencyProvider>{ui}</CurrencyProvider>);
}

afterEach(() => {
  delete (navigator as { languages?: unknown }).languages;
  if (original) Object.defineProperty(Navigator.prototype, "languages", original);
});

const set = (el: Element | null, value: string) => act(() => void fireEvent.change(el!, { target: { value } }));
const text = (el: Element | null) => (el?.textContent ?? "").replace(/ /g, " ").trim();

describe("age calculator: next birthday in the visitor's format", () => {
  const cases: [string, string][] = [
    ["en-US", "Mar 15, 2027"],
    ["en-GB", "15 Mar 2027"],
    ["de-DE", "15. März 2027"],
  ];
  for (const [lang, want] of cases) {
    it(lang, () => {
      const { container } = inLocale(lang, <Age />);
      set(container.querySelector("#dob"), "1990-03-15");
      set(container.querySelector("#ref"), "2026-11-30");
      expect(text(container.querySelector("#next"))).toBe(want + " (105d)");
    });
  }
  it("without the provider (pre-rendering, parity tests) keeps the old 15 Mar 2027", () => {
    const { container } = render(<Age />);
    set(container.querySelector("#dob"), "1990-03-15");
    set(container.querySelector("#ref"), "2026-11-30");
    expect(text(container.querySelector("#next"))).toBe("15 Mar 2027 (105d)");
  });
});

describe("business days: the resulting date in the visitor's format", () => {
  const cases: [string, string][] = [
    ["en-US", "Thu, Dec 24, 2026"],
    ["en-GB", "Thu, 24 Dec 2026"],
    ["de-DE", "Do., 24. Dez. 2026"],
  ];
  for (const [lang, want] of cases) {
    it(lang, () => {
      const { container } = inLocale(lang, <BusinessDays />);
      act(() => void fireEvent.click(container.querySelector('[data-m="add"]')!));
      set(container.querySelector("#d3"), "2026-12-10");
      set(container.querySelector("#addN"), "10");
      expect(text(container.querySelector("#rDate"))).toBe(want);
    });
  }
});

describe("date picker: button text, clock and first weekday", () => {
  const cases: [string, RegExp, string][] = [
    ["en-US", /^Thu, Dec 10, 2026 \| 3:45 PM$/, "Sun"],
    ["en-GB", /^Thu, 10 Dec 2026 \| 15:45$/, "Mon"],
    ["de-DE", /^Do\., 10\. Dez\. 2026 \| 15:45$/, "Mo"],
  ];
  for (const [lang, button, firstDay] of cases) {
    it(lang, () => {
      const { container } = inLocale(lang, <DateInput id="x" value="2026-12-10T15:45" onChange={() => {}} withTime />);
      const btn = container.querySelector(".chdate-btn")!;
      expect(text(btn)).toMatch(button);
      act(() => void fireEvent.click(btn));
      expect(text(document.querySelector(".chdate-dn"))).toBe(firstDay);
      act(() => void fireEvent.click(btn));
    });
  }
});
