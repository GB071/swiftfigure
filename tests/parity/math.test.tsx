import { act, cleanup } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { legacyDriver, reactDriver, type Case, type Step } from "./harness";
import { grid, inZone, parity, readAfter, TZ_ZONES } from "./hm-helpers";
import { react, run as runSteps } from "./legacy-tools";
import Age from "@/calculators/time/age-calculator";
import Area from "@/calculators/math/area-calculator";
import DateCalc from "@/calculators/time/date-calculator";
import Length from "@/calculators/conversion/length-converter";
import Percentage from "@/calculators/math/percentage-calculator";
import RandomNumber from "@/calculators/generators/random-number";
import Scientific from "@/calculators/math/scientific-calculator";
import Sdt from "@/calculators/physics/speed-distance-time";
import Temperature from "@/calculators/conversion/temperature-converter";
import Volume from "@/calculators/math/volume-calculator";
import Weight from "@/calculators/conversion/weight-converter";
import { belowAbsoluteZero, LENGTH_UNITS, WEIGHT_UNITS } from "@/formulas/units";

const T = 120000;
const click = (s: string): Step => ({ click: s });
const set = (id: string, value: string): Step => ({ set: id, value });

/** Converter cases: left value through every unit pair, then right-box typing and swap. */
function converterCases(units: string[], values: string[]): Case[] {
  const cases: Case[] = [];
  for (const u1 of units) for (const u2 of units) cases.push({ steps: [set("u1", u1), set("u2", u2), set("v1", values[cases.length % values.length])] });
  for (const v of values) cases.push({ name: "right box " + v, steps: [set("u1", units[1]), set("u2", units[units.length - 1]), set("v2", v)] });
  cases.push({ name: "swap", steps: [set("u1", units[0]), set("u2", units[2]), set("v1", "12.5"), click("#swap")] });
  cases.push({ name: "unit change after typing right", steps: [set("u1", units[0]), set("u2", units[1]), set("v2", "3"), set("u2", units[3])] });
  return cases;
}
const CONVERTER_OUT = ["value:v1", "value:v2", "value:u1", "value:u2"];

describe("math parity", () => {
  it("percentage calculator", () => {
    const vals = ["0", "15", "-20", "33.333", "1000000", ""];
    const cases: Case[] = [];
    // Zero divisors are left out: the old page showed "0" for "X is what % of 0"
    // and "% change from 0", which is false. The new page shows "undefined" and
    // a notice (fixed 2026-12-01; asserted in tests/verify/math-units.test.tsx).
    const isZero = (v: string) => +v === 0;
    for (const a of vals) for (const b of vals) if (!isZero(a) && !isZero(b)) cases.push({ steps: ["p1", "p2", "p3", "p4", "p5"].flatMap((p) => [set(p + "a", a), set(p + "b", b)]) });
    parity({ legacy: "math/percentage-calculator.html", Component: Percentage, outputs: ["p1r", "p2r", "p3r", "p4r", "p5r"], cases });
  }, T);

  it("area calculator", () => {
    const shapes: [string, string[]][] = [
      ["rect", ["length", "width"]],
      ["square", ["side"]],
      ["circle", ["radius"]],
      ["triangle", ["base", "height"]],
      ["trap", ["a", "b", "height"]],
      ["parallel", ["base", "height"]],
    ];
    const cases: Case[] = [];
    for (const [s, fields] of shapes) {
      cases.push({ name: s + " defaults", steps: [click(`[data-s="${s}"]`)] });
      for (const v of ["0", "2.5", "17", "1234.5678", ""]) cases.push({ steps: [click(`[data-s="${s}"]`), ...fields.map((f, i) => set(f, i ? "3" : v))] });
    }
    cases.push({ name: "switching shape resets fields", steps: [click('[data-s="triangle"]'), set("base", "9"), set("height", "4"), click('[data-s="parallel"]')] });
    cases.push({ name: "initial", steps: [] });
    parity({ legacy: "math/area-calculator.html", Component: Area, outputs: ["formulaLbl", "result", "fields"], cases });
  }, T);

  it("volume calculator", () => {
    const shapes: [string, string[]][] = [
      ["cube", ["side"]],
      ["box", ["l", "w", "h"]],
      ["sphere", ["r"]],
      ["cylinder", ["r", "h"]],
      ["cone", ["r", "h"]],
      ["pyramid", ["base", "h"]],
    ];
    const cases: Case[] = [];
    for (const [s, fields] of shapes) {
      cases.push({ name: s + " defaults", steps: [click(`[data-s="${s}"]`)] });
      for (const v of ["0", "2.5", "17", "1234.5678", ""]) cases.push({ steps: [click(`[data-s="${s}"]`), ...fields.map((f, i) => set(f, i ? "3" : v))] });
    }
    cases.push({ name: "switching shape resets fields", steps: [click('[data-s="cylinder"]'), set("r", "9"), set("h", "4"), click('[data-s="cone"]')] });
    cases.push({ name: "initial", steps: [] });
    parity({ legacy: "math/volume-calculator.html", Component: Volume, outputs: ["formulaLbl", "result", "fields"], cases });
  }, T);

  it("length converter", () => {
    parity({
      legacy: "math/length-converter.html",
      Component: Length,
      outputs: CONVERTER_OUT,
      cases: [{ name: "initial", steps: [] }, ...converterCases(Object.keys(LENGTH_UNITS), ["1", "0", "2.54", "123456.789", "-3", "0.0001", ""])],
    });
  }, T);

  it("weight converter (numbers within the old page's factor rounding)", () => {
    // The old page used 6-significant-figure factors (lb 0.453592, oz
    // 0.0283495, st 6.35029, short ton 907.185, long ton 1016.05) but showed 8
    // digits, so its 7th-8th digits were wrong (1 short ton = 2000.0022 lb).
    // The new page uses the exact 1959 factors (fixed 2026-12-01), so the
    // numbers are compared within the old factors' error (at most 4e-6
    // relative for a pair); the units must match exactly. Exact values are
    // asserted in tests/verify/math-units.test.tsx.
    const cases = [{ name: "initial", steps: [] as Step[] }, ...converterCases(Object.keys(WEIGHT_UNITS), ["1", "0", "14", "98765.4321", "-2", "0.00005", ""])];
    for (const c of cases) {
      const old = legacyDriver("math/weight-converter.html");
      for (const st of c.steps) if ("set" in st) old.set(st.set, st.value);
      else old.click(st.click);
      const want = ["v1", "v2", "u1", "u2"].map((o) => old.text(o));
      old.window.close();
      const neu = reactDriver(Weight);
      for (const st of c.steps) if ("set" in st) neu.set(st.set, st.value);
      else neu.click(st.click);
      const got = ["v1", "v2", "u1", "u2"].map((o) => neu.text(o));
      cleanup();
      const label = c.name || JSON.stringify(c.steps);
      expect(got.slice(2), label).toEqual(want.slice(2));
      for (const i of [0, 1]) {
        expect(got[i] === "", label).toBe(want[i] === "");
        expect(Math.abs(+got[i] - +want[i]), label).toBeLessThanOrEqual(Math.abs(+want[i]) * 5e-6 + 1e-12);
      }
    }
  }, T);

  it("temperature converter", () => {
    parity({
      legacy: "math/temperature-converter.html",
      Component: Temperature,
      outputs: CONVERTER_OUT,
      // Values below absolute zero in the typed unit are left out: the old page
      // converted them (-40 K gave -313.15 C); the new page shows a notice
      // (fixed 2026-12-01; asserted in tests/verify/math-units.test.tsx).
      cases: [{ name: "initial", steps: [] }, ...converterCases(["C", "F", "K", "R"], ["25", "0", "-40", "100", "-273.15", "451.5", ""])].filter((c) =>
        c.steps.every((st, i) => {
          if (!("set" in st) || (st.set !== "v1" && st.set !== "v2")) return true;
          const unitStep = [...c.steps.slice(0, i)].reverse().find((p) => "set" in p && p.set === (st.set === "v1" ? "u1" : "u2"));
          const unit = unitStep && "set" in unitStep ? unitStep.value : st.set === "v1" ? "C" : "F";
          return !belowAbsoluteZero(+st.value, unit);
        }),
      ),
    });
  }, T);

  it("speed, distance and time", () => {
    const cases: Case[] = [];
    for (const mode of ["speed", "distance", "time"])
      for (const d of ["100", "0", "42.195"])
        for (const t of ["2", "0", "0.75"])
          for (const s of ["0", "60", "13.4"])
            // Division by zero is left out: the old page showed 0.00 for a speed
            // with no time and a time with no speed; the new page shows "-" and a
            // notice (fixed 2026-12-01; asserted in tests/verify/math-units.test.tsx).
            if (!(mode === "speed" && t === "0") && !(mode === "time" && s === "0"))
              cases.push({ steps: [click(`[data-c="${mode}"]`), set("distance", d), set("time", t), set("speed", s), set("dUnit", "km"), set("tUnit", "h"), set("sUnit", "kmh")] });
    for (const mode of ["speed", "distance", "time"])
      for (const du of ["km", "mi", "m", "ft"])
        for (const tu of ["h", "min", "s"])
          for (const su of ["kmh", "mph", "ms"])
            cases.push({ steps: [click(`[data-c="${mode}"]`), set("distance", "26.2"), set("time", "3.5"), set("speed", "12"), set("dUnit", du), set("tUnit", tu), set("sUnit", su)] });
    cases.push({ name: "empty inputs", steps: [click('[data-c="distance"]'), set("distance", ""), set("time", ""), set("speed", ""), set("dUnit", "km"), set("tUnit", "h"), set("sUnit", "kmh")] });
    cases.push({ name: "initial", steps: [set("distance", "100"), set("time", "2"), set("speed", "0"), set("dUnit", "km"), set("tUnit", "h"), set("sUnit", "kmh")] });
    parity({ legacy: "math/speed-distance-time.html", Component: Sdt, outputs: ["rLbl", "rVal"], cases });
  }, T);

  // Rewritten 2026-12-10 (docs/migration-notes.md): the old page showed
  // JavaScript in the display (Math.sin(, **, %), so only the results are
  // compared, on keys both pages share; the display text is asserted directly.
  it("scientific calculator (button-driven): same results on shared keys", () => {
    const btn = (i: string) => click(`.sci-btn[data-i="${i}"]`);
    const EQ = click('[data-act="eq"]');
    const keys = (s: string) => [...s].map((ch) => btn(ch));
    const RAD: Step = { click: "#disp", react: '[data-mode="rad"]' };
    const cases0: Case[] = [
      { name: "initial", steps: [] },
      { steps: [...keys("12+7*3"), EQ] },
      { steps: [...keys("7/2"), EQ] },
      { steps: [...keys("1/3"), EQ] },
      { steps: [...keys("0.1+0.2"), EQ] },
      { steps: [...keys("1/0"), EQ] },
      { steps: [...keys("5"), btn("!"), EQ] },
      { steps: [...keys("171"), btn("!"), EQ] },
      { name: "syntax error", steps: [...keys("5+*2"), EQ] },
      { name: "chain after result", steps: [...keys("6*7"), EQ, ...keys("+1"), EQ] },
      { name: "backspace", steps: [...keys("123"), click('[data-act="back"]'), ...keys("9"), EQ] },
      { name: "big number", steps: [...keys("99999999*99999999"), EQ] },
    ];
    const cases = cases0.map((c) => ({ ...c, steps: [RAD, ...c.steps] }));
    parity({ legacy: "math/scientific-calculator.html", Component: Scientific, outputs: ["disp"], cases });
  }, T);

  it("scientific calculator: functions, display text and the new behavior", () => {
    const run = (seq: string[], rad = true) => {
      const neu = reactDriver(Scientific);
      if (rad) act(() => (document.querySelector('[data-mode="rad"]') as HTMLElement).click());
      for (const i of seq) act(() => (document.querySelector(i === "=" ? '[data-act="eq"]' : i === "AC" ? '[data-act="clear"]' : `.sci-btn[data-i="${i}"]`) as HTMLElement).click());
      const out = [neu.text("disp"), neu.text("prev"), document.querySelector("#sciMsg")?.textContent?.replace(/^!/, "") ?? ""];
      cleanup();
      return out;
    };
    const k = (s: string) => [...s];
    // Results the old page also gave (radians).
    expect(run(["2", "^", ...k("10"), "="]).slice(0, 2)).toEqual(["1024", "2^10 ="]);
    expect(run([...k("10"), "mod", "3", "="]).slice(0, 2)).toEqual(["1", "10 mod 3 ="]);
    expect(run(["sin(", "pi", ...k("/2)"), "="]).slice(0, 2)).toEqual(["1", "sin(π÷2) ="]);
    expect(run(["cos(", ...k("0)"), "="])[0]).toBe("1");
    expect(run(["log(", ...k("1000)"), "="])[0]).toBe("3");
    expect(run(["ln(", "e", ")", "="])[0]).toBe("1");
    expect(run(["sqrt(", ...k("2)"), "="])[0]).toBe("1.41421356237");
    expect(run(["asin(", ...k("1)"), "="])[0]).toBe("1.57079632679");
    expect(run(["acos(", ...k("2)"), "="])[0]).toBe("Error");
    // New: brackets close on "=", shown in the history line.
    expect(run(["sqrt(", "9", "="]).slice(0, 2)).toEqual(["3", "√(9) ="]);
    // Old page: "Error2" (digits appended to the word Error). Now a new calculation.
    expect(run([...k("1/0"), "=", "2"])[0]).toBe("2");
    expect(run([...k("8*8"), "=", "AC"]).slice(0, 2)).toEqual(["0", ""]);
    expect(run(["="]).slice(0, 2)).toEqual(["0", ""]);
  });

  it("scientific calculator factorials (fixed: the old page gave Error for (3)!)", () => {
    const run = (seq: string[]) => {
      const neu = reactDriver(Scientific);
      for (const i of seq) act(() => (document.querySelector(i === "=" ? '[data-act="eq"]' : `.sci-btn[data-i="${i}"]`) as HTMLElement).click());
      const out = [neu.text("disp"), document.querySelector("#sciMsg")?.textContent?.replace(/^!/, "") ?? ""];
      cleanup();
      return out;
    };
    const k = (s: string) => [...s];
    const NEG = "Factorial needs a whole number of 0 or more.";
    expect(run([...k("(3)"), "!", "="])).toEqual(["6", ""]);
    expect(run([...k("(2+3)"), "!", "="])).toEqual(["120", ""]);
    expect(run([...k("3"), "!", "!", "="])).toEqual(["720", ""]);
    expect(run([...k("2*3"), "!", ...k("+1"), "="])).toEqual(["13", ""]);
    expect(run(["sqrt(", ...k("16)"), "!", "="])).toEqual(["24", ""]);
    expect(run([...k("0"), "!", "="])).toEqual(["1", ""]);
    expect(run([...k("170"), "!", "="])).toEqual(["7.25741561531e+306", ""]);
    expect(run([...k("2.5"), "!", "="])).toEqual(["Error", NEG]);
    expect(run([...k("(0-3)"), "!", "="])).toEqual(["Error", NEG]);
    expect(run([...k("171"), "!", "="])).toEqual(["Error", "That factorial is too large. The largest is 170!."]);
    expect(run(["!", "="])).toEqual(["Error", ""]);
    // The message clears on the next key, which starts a new calculation.
    expect(run([...k("2.5"), "!", "=", "1"])).toEqual(["1", ""]);
  });

  it("scientific calculator keyboard input", () => {
    const type = (keys: string[]) => {
      for (const k of keys) document.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true }));
    };
    const neu = reactDriver(Scientific);
    act(() => type([..."(4+5)*2", "Backspace", "3", "Enter"]));
    expect([neu.text("disp"), neu.text("prev")]).toEqual(["27", "(4+5)×3 ="]);
    cleanup();
  });

  it("age calculator (explicit dates)", () => {
    const cases: Case[] = [];
    const dobs = ["1990-01-01", "1985-06-15", "2000-02-29", "1999-12-31", "2024-03-31", "1970-07-04"];
    const refs = ["2026-11-30", "2026-03-01", "2025-02-28", "2024-12-31", "2026-06-15"];
    // Left out (deliberate changes, 2026-12-01, asserted in
    // tests/verify/math-units.test.tsx):
    // - a birth day past the end of the month before the "as of" day, with the
    //   "as of" day earlier in its month (31 Dec -> 1 Mar): the old page showed
    //   negative days ("26 yr 2 mo -2 d"); the new page clamps the anniversary
    //   to the month's last day (1 month 1 day). Likewise when the "as of" day
    //   is the last day of a shorter month (31 Dec -> 30 Nov is now 11 months,
    //   the old page said 10 months 30 days);
    // - 29 February birthdays: the old page used 1 March in common years; the
    //   new page clamps to 28 February (owner's decision).
    const changed = (d: string, r: string) => {
      const [, bm, bd] = d.split("-").map(Number);
      const [ry, rm, rd] = r.split("-").map(Number);
      const prevLen = new Date(Date.UTC(ry, rm - 1, 0)).getUTCDate();
      const curLen = new Date(Date.UTC(ry, rm, 0)).getUTCDate();
      return (bm === 2 && bd === 29) || (rd < bd && (bd > prevLen || rd === curLen));
    };
    for (const d of dobs) for (const r of refs) if (!changed(d, r)) cases.push({ steps: [set("dob", d), set("ref", r)] });
    cases.push({ name: "same day", steps: [set("dob", "2026-11-30"), set("ref", "2026-11-30")] });
    cases.push({ name: "ref before dob keeps last result", steps: [set("dob", "1990-05-05"), set("ref", "2020-01-01"), set("ref", "1980-01-01")] });
    cases.push({ name: "cleared dob keeps last result", steps: [set("dob", "1990-05-05"), set("ref", "2020-01-01"), set("dob", "")] });
    // The old page is only correct in UTC (it parsed dates as UTC and read
    // local getters); the time-zone test below covers every other zone.
    inZone("UTC", () => parity({ legacy: "math/age-calculator.html", Component: Age, outputs: ["age", "months", "weeks", "days", "next"], cases }));
  }, T);

  it("age calculator: same, correct results in every time zone", () => {
    const outputs = ["age", "months", "weeks", "days", "next"];
    const cases: Step[][] = [
      [set("dob", "1990-01-01"), set("ref", "2026-11-30")],
      [set("dob", "2000-02-29"), set("ref", "2026-03-01")],
      [set("dob", "1985-03-31"), set("ref", "2026-03-08")],
      [set("dob", "1999-12-31"), set("ref", "2026-10-31")],
    ];
    const outAll = (tz: string) => inZone(tz, () => cases.map((steps) => readAfter(Age, steps, outputs)));
    const want = outAll("UTC");
    // 1990-01-01 to 2026-11-30: 36 years, 10 months, 29 days; 13,482 days.
    expect(want[0]).toEqual(["36 yr 10 mo 29 d", "442 months", "1926 weeks", "13,482 days", "1 Jan 2027 (32d)"]);
    // A 29 February birthday counts as 28 February in common years (clamp).
    expect(want[1][0]).toBe("26 yr 0 mo 1 d");
    expect(want[1][4]).toBe("28 Feb 2027 (364d)");
    for (const tz of TZ_ZONES) expect(outAll(tz), tz).toEqual(want);
  }, T);

  it("age calculator: defaults to the visitor's local today", () => {
    // 15:04 UTC on 6 March 2026 is still 6 March in Los Angeles but already 7 March in Auckland.
    const now = Date.UTC(2026, 2, 6, 15, 4);
    for (const [tz, today] of [
      ["America/Los_Angeles", "2026-03-06"],
      ["UTC", "2026-03-06"],
      ["Pacific/Auckland", "2026-03-07"],
    ])
      inZone(tz, () => {
        const d = react(Age, { now });
        expect(d.read("value:ref"), tz).toBe(today);
        expect(d.read("value:dob"), tz).toBe("2001-01-01");
        expect(d.el("#date-notice"), tz).toBeNull();
        d.close();
      });
  }, T);

  it("age calculator: invalid dates show a notice and keep the last result", () => {
    const d = react(Age);
    runSteps(d, [set("dob", "1990-05-05"), set("ref", "2020-01-01")], "react");
    const age = d.read("age");
    expect(age).toBe("29 yr 7 mo 27 d");
    runSteps(d, [set("ref", "1980-01-01")], "react");
    expect(d.read("date-notice")).toContain("before the date of birth");
    expect(d.read("age")).toBe(age);
    runSteps(d, [set("ref", "2020-01-01"), set("dob", "")], "react");
    expect(d.read("date-notice")).toContain("date of birth");
    expect(d.read("age")).toBe(age);
    runSteps(d, [set("dob", "1990-05-05")], "react");
    expect(d.el("#date-notice")).toBeNull();
    d.close();
  }, T);

  it("date calculator (explicit dates)", () => {
    const cases: Case[] = [];
    const pairs = [
      ["2026-01-01", "2026-12-31"],
      ["2026-12-31", "2026-01-01"],
      ["2024-02-28", "2024-03-01"],
      ["2026-03-07", "2026-03-09"],
      ["2026-10-31", "2026-11-02"],
      ["1990-01-01", "2026-11-30"],
      ["2026-11-30", "2026-11-30"],
    ];
    for (const [a, b] of pairs)
      for (const [start, days] of [
        ["2026-11-30", "30"],
        ["2024-02-28", "1"],
        ["2026-01-31", "-45"],
        ["2026-03-07", "365"],
        ["2026-06-15", ""],
        ["2026-06-15", "0.5"],
      ])
        cases.push({ steps: [set("d1", a), set("d2", b), set("d3", start), set("days", days)] });
    cases.push({ name: "invalid start keeps resulting date", steps: [set("d1", "2026-01-01"), set("d2", "2026-02-01"), set("d3", "2026-05-01"), set("days", "10"), set("d3", "")] });
    // The old page is only correct in UTC (UTC parsing, local formatting).
    inZone("UTC", () => parity({ legacy: "math/date-calculator.html", Component: DateCalc, outputs: ["dur", "wks", "mos", "yrs", "res"], cases }));
  }, T);

  it("date calculator: invalid input shows a notice per section", () => {
    // Differs from the old page, which froze every output when a "difference" date was invalid.
    const d = react(DateCalc);
    runSteps(d, [set("d1", "2026-01-01"), set("d2", "2026-02-01"), set("d3", "2026-05-01"), set("days", "10"), set("d1", ""), set("days", "20")], "react");
    expect(d.read("dur")).toBe("31 days");
    expect(d.read("diff-notice")).toContain("Pick both dates to see the time between them.");
    expect(d.read("res")).toBe("Thu, 21 May 2026");
    expect(d.el("#add-notice")).toBeNull();
    // Differs from the old page, which printed "Invalid Date" for a day count past the date range.
    runSteps(d, [set("d1", "2026-01-01"), set("days", "30"), set("days", "1e12")], "react");
    expect(d.el("#diff-notice")).toBeNull();
    expect(d.read("res")).toBe("Sun, 31 May 2026");
    expect(d.read("add-notice")).toContain("Try a smaller number");
    runSteps(d, [set("days", "10"), set("d3", "")], "react");
    expect(d.read("res")).toBe("Mon, 11 May 2026");
    expect(d.read("add-notice")).toContain("Pick a start date to see the resulting date.");
    d.close();
  }, T);

  it("date calculator: same, correct results in every time zone", () => {
    const outputs = ["dur", "wks", "mos", "yrs", "res"];
    const cases: Step[][] = [
      [set("d1", "2026-03-07"), set("d2", "2026-03-09"), set("d3", "2026-11-30"), set("days", "30")],
      [set("d1", "2026-10-31"), set("d2", "2026-11-02"), set("d3", "2026-03-07"), set("days", "1")],
      [set("d1", "2026-12-31"), set("d2", "2026-01-01"), set("d3", "2026-01-31"), set("days", "-45")],
      [set("d1", "2024-02-28"), set("d2", "2024-03-01"), set("d3", "2026-06-15"), set("days", "0.5")],
    ];
    const outAll = (tz: string) => inZone(tz, () => cases.map((steps) => readAfter(DateCalc, steps, outputs)));
    const want = outAll("UTC");
    expect(want[0]).toEqual(["2 days", "0.3 wks", "0.1 mo", "0.01 yr", "Wed, 30 Dec 2026"]);
    expect(want[1][4]).toBe("Sun, 8 Mar 2026");
    expect(want[2][4]).toBe("Wed, 17 Dec 2025");
    expect(want[3][0]).toBe("2 days");
    expect(want[3][4]).toBe("Mon, 15 Jun 2026");
    for (const tz of TZ_ZONES) expect(outAll(tz), tz).toEqual(want);
  }, T);

  it("date calculator: defaults to the visitor's local today", () => {
    const now = Date.UTC(2026, 2, 6, 15, 4);
    for (const [tz, today, plus30] of [
      ["America/Los_Angeles", "2026-03-06", "2026-04-05"],
      ["Pacific/Auckland", "2026-03-07", "2026-04-06"],
    ])
      inZone(tz, () => {
        const d = react(DateCalc, { now });
        expect([d.read("value:d1"), d.read("value:d2"), d.read("value:d3"), d.read("dur")], tz).toEqual([today, plus30, today, "30 days"]);
        d.close();
      });
  }, T);

  it("random number: deterministic properties only", () => {
    // Values are random, so compare shape: line count, range, uniqueness,
    // and integer-ness, on both sides, for the same inputs.
    const lines = (s: string) => (s === "" ? [] : s.split("\n").map(Number));
    const configs: { min: string; max: string; count: string; unique: boolean }[] = [
      { min: "1", max: "100", count: "1", unique: false },
      { min: "1", max: "6", count: "50", unique: false },
      { min: "1", max: "10", count: "10", unique: true },
      { min: "50", max: "-50", count: "20", unique: true },
      { min: "0", max: "0", count: "5", unique: false },
      { min: "1", max: "1000000", count: "1000", unique: true },
    ];
    for (const c of configs) {
      const steps: Step[] = [set("min", c.min), set("max", c.max), set("count", c.count), ...(c.unique ? [click("#unique")] : [])];
      const old = legacyDriver("math/random-number.html");
      for (const st of steps) "set" in st ? old.set(st.set, st.value) : old.click(st.click);
      const oldOut = lines((old.window.document.getElementById("out") as unknown as HTMLTextAreaElement).value);
      old.window.close();
      const neu = reactDriver(RandomNumber);
      for (const st of steps) "set" in st ? neu.set(st.set, st.value) : neu.click(st.click);
      const newOut = lines((document.getElementById("out") as HTMLTextAreaElement).value);
      cleanup();
      const lo = Math.min(+c.min, +c.max);
      const hi = Math.max(+c.min, +c.max);
      // The old page could return fewer unique values than asked (it reused a
      // fixed random buffer); the new code always returns exactly count.
      expect(newOut.length, JSON.stringify(c)).toBe(+c.count);
      expect(oldOut.length).toBeLessThanOrEqual(+c.count);
      for (const out of [oldOut, newOut]) {
        for (const v of out) {
          expect(Number.isInteger(v)).toBe(true);
          expect(v).toBeGreaterThanOrEqual(lo);
          expect(v).toBeLessThanOrEqual(hi);
        }
        if (c.unique) expect(new Set(out).size).toBe(out.length);
      }
    }
  }, T);

  it("random number: impossible input shows a notice and keeps the output", () => {
    // The old page used alert() and kept the previous output. The new page
    // shows an inline notice (no browser dialogs), disables Generate and
    // also keeps the previous output.
    const steps: Step[] = [set("min", "1"), set("max", "5"), set("count", "3"), click("#unique"), set("count", "6")];
    const old = legacyDriver("math/random-number.html");
    (old.window as unknown as { alert: (m: string) => void }).alert = () => {};
    for (const st of steps) "set" in st ? old.set(st.set, st.value) : old.click(st.click);
    const oldCount = (old.window.document.getElementById("out") as unknown as HTMLTextAreaElement).value.split("\n").length;
    old.window.close();
    const spy = vi.spyOn(window, "alert");
    const neu = reactDriver(RandomNumber);
    for (const st of steps) "set" in st ? neu.set(st.set, st.value) : neu.click(st.click);
    const newCount = (document.getElementById("out") as HTMLTextAreaElement).value.split("\n").length;
    expect([newCount, oldCount]).toEqual([3, 3]);
    expect(document.getElementById("problem")?.textContent).toMatch(/only 5 different whole numbers/);
    expect((document.getElementById("gen") as HTMLButtonElement).disabled).toBe(true);
    neu.set("count", "0");
    expect(document.getElementById("problem")?.textContent).toMatch(/whole number of 1 or more/);
    neu.set("count", "4");
    expect(document.getElementById("problem")).toBeNull();
    expect((document.getElementById("out") as HTMLTextAreaElement).value.split("\n").length).toBe(4);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
    cleanup();
  });
});
