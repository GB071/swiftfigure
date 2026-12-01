import { WORLD_CLOCK_DEFAULT } from "@/formulas/time";
import { afterAll, describe, expect, it } from "vitest";
import { expectParityX, react, run, type Case, type Step } from "./legacy-tools";
import { inZone, TZ_ZONES } from "./hm-helpers";
import BusinessDays from "@/calculators/time/business-days";
import CountdownTimer from "@/calculators/time/countdown-timer";
import TimezoneConverter from "@/calculators/time/timezone-converter";
import UnixTimestamp from "@/calculators/time/unix-timestamp";
import WorldClock from "@/calculators/time/world-clock";

// Both pages run in this process, so the process time zone applies to both.
// The old date scripts were only right where local time is UTC, so parity
// runs there; the "every time zone" tests check the fixed tools elsewhere.
const ORIGINAL_TZ = process.env.TZ;
afterAll(() => {
  if (ORIGINAL_TZ === undefined) delete process.env.TZ;
  else process.env.TZ = ORIGINAL_TZ;
});

// Friday 6 March 2026, 15:04:05.678 UTC.
const NOW = Date.UTC(2026, 2, 6, 15, 4, 5, 678);

describe("time parity", () => {
  it("business days matches business-days.html", () => {
    const outputs = ["bd", "td", "wd", "ww", "rDate", "value:d1", "value:d2", "value:d3", "attr:class:m-count", "attr:class:m-add"];
    const ADD = { click: '[data-m="add"]' };
    const COUNT = { click: '[data-m="count"]' };
    const cases: Case[] = [{ name: "defaults from today", steps: [] }];
    const pairs = [
      ["2026-03-02", "2026-03-06"],
      ["2026-03-06", "2026-03-09"],
      ["2026-03-07", "2026-03-08"],
      ["2026-01-01", "2026-12-31"],
      ["2026-12-31", "2026-01-01"],
      ["2026-03-29", "2026-03-29"],
      ["2024-02-26", "2024-03-04"],
    ];
    for (const [a, b] of pairs) cases.push({ steps: [{ set: "d1", value: a }, { set: "d2", value: b }] });
    cases.push({ name: "empty date keeps last result", steps: [{ set: "d1", value: "2026-03-02" }, { set: "d2", value: "2026-03-20" }, { set: "d2", value: "" }] });
    for (const start of ["2026-03-02", "2026-03-06", "2026-03-07", "2026-12-24"])
      // "2.5" now shows a notice (the old page moved 3 days); see tests/verify.
      for (const n of ["0", "1", "3", "5", "10", "-1", "-7", ""])
        cases.push({ steps: [ADD, { set: "d3", value: start }, { set: "addN", value: n }] });
    cases.push({ name: "add tab shows result for defaults", steps: [ADD] });
    cases.push({ name: "add then back to count", steps: [ADD, { set: "d3", value: "2026-05-01" }, COUNT, { set: "d1", value: "2026-05-01" }, { set: "d2", value: "2026-05-31" }] });
    cases.push({ name: "empty start keeps last", steps: [ADD, { set: "d3", value: "2026-05-01" }, { set: "addN", value: "4" }, { set: "d3", value: "" }] });
    // The old page is only correct where local midnight is UTC midnight
    // (it parsed dates as UTC and read local weekdays). Other zones are
    // covered by the time-zone test below.
    for (const tz of ["UTC", "Europe/London"]) inZone(tz, () => expectParityX({ legacy: "time/business-days.html", Component: BusinessDays, outputs, cases, options: { now: NOW } }));
  }, 120000);

  it("business days: same, correct results in every time zone", () => {
    const outputs = ["bd", "td", "wd", "ww", "rDate"];
    const ADD = { click: '[data-m="add"]' };
    const cases: Step[][] = [
      [{ set: "d1", value: "2026-03-02" }, { set: "d2", value: "2026-03-06" }],
      [{ set: "d1", value: "2026-03-07" }, { set: "d2", value: "2026-03-08" }],
      [{ set: "d1", value: "2026-03-06" }, { set: "d2", value: "2026-03-09" }],
      [{ set: "d1", value: "2026-12-31" }, { set: "d2", value: "2026-01-01" }],
      [ADD, { set: "d3", value: "2026-03-06" }, { set: "addN", value: "1" }],
      [ADD, { set: "d3", value: "2026-03-07" }, { set: "addN", value: "-1" }],
      [ADD, { set: "d3", value: "2026-10-30" }, { set: "addN", value: "10" }],
    ];
    const outAll = (tz: string) =>
      inZone(tz, () =>
        cases.map((steps) => {
          const d = react(BusinessDays);
          run(d, steps, "react");
          // Each case reads only its own mode (the other shows defaults from today).
          const out = steps[0] === ADD ? [d.read("rDate")] : outputs.slice(0, 4).map((o) => d.read(o));
          d.close();
          return out;
        }),
      );
    const want = outAll("UTC");
    expect(want[0].slice(0, 4)).toEqual(["5", "5", "0", "1.0 work weeks"]); // Mon 2 to Fri 6 March
    expect(want[1].slice(0, 3)).toEqual(["0", "2", "2"]); // a weekend
    expect(want[2].slice(0, 3)).toEqual(["2", "4", "2"]); // Fri to Mon
    expect(want[3].slice(0, 3)).toEqual(["261", "365", "104"]); // all of 2026, either order
    expect(want[4]).toEqual(["Mon, Mar 9, 2026"]);
    expect(want[5]).toEqual(["Fri, Mar 6, 2026"]);
    expect(want[6]).toEqual(["Fri, Nov 13, 2026"]);
    for (const tz of TZ_ZONES) expect(outAll(tz), tz).toEqual(want);
  }, 120000);

  it("business days: defaults to local today; invalid input shows a notice", () => {
    for (const [tz, today, plus30] of [
      ["America/Los_Angeles", "2026-03-06", "2026-04-05"],
      ["Pacific/Auckland", "2026-03-07", "2026-04-06"],
    ])
      inZone(tz, () => {
        const d = react(BusinessDays, { now: NOW });
        expect([d.read("value:d1"), d.read("value:d2"), d.read("value:d3")], tz).toEqual([today, plus30, today]);
        expect(d.el("#count-notice"), tz).toBeNull();
        d.close();
      });
    const d = react(BusinessDays);
    run(d, [{ set: "d1", value: "2026-03-02" }, { set: "d2", value: "2026-03-20" }, { set: "d2", value: "" }], "react");
    expect(d.read("bd")).toBe("15");
    expect(d.read("count-notice")).toContain("Pick both dates");
    run(d, [{ click: '[data-m="add"]' }, { set: "d3", value: "2026-05-01" }, { set: "addN", value: "4" }, { set: "addN", value: "1e9" }], "react");
    // Differs from the old page, which looped (and froze the tab) on huge counts.
    expect(d.read("rDate")).toBe("Thu, May 7, 2026");
    expect(d.read("add-notice")).toContain("Enter up to 10,000 business days");
    run(d, [{ set: "addN", value: "4" }], "react");
    expect(d.el("#add-notice")).toBeNull();
    run(d, [{ set: "d3", value: "" }], "react");
    expect(d.read("add-notice")).toContain("Pick a start date");
    d.close();
  }, 120000);

  it("countdown timer matches countdown-timer.html", () => {
    const outputs = ["lbl", "d", "h", "m", "s", "msg", "value:target", "value:title"];
    const cases: Case[] = [
      { name: "default target", steps: [] },
      { name: "default after 65 s", steps: [{ advance: 65000 }] },
      { steps: [{ set: "target", value: "2026-03-07T00:00" }] },
      { steps: [{ set: "target", value: "2026-12-25T09:30" }, { set: "title", value: "Christmas" }] },
      { steps: [{ set: "target", value: "2026-03-06T15:06" }, { advance: 3000 }] },
      { name: "past target", steps: [{ set: "target", value: "2025-01-01T00:00" }] },
      { name: "reaches zero", steps: [{ set: "target", value: "2026-03-06T15:05" }, { advance: 120000 }] },
      { name: "empty title", steps: [{ set: "title", value: "" }] },
      { name: "invalid target keeps label", steps: [{ set: "target", value: "2026-04-01T12:00" }, { set: "target", value: "" }, { set: "title", value: "New label" }] },
      { name: "far future", steps: [{ set: "target", value: "2030-01-01T00:00" }, { advance: 2000 }] },
    ];
    // Where local time is UTC the old default target was right; elsewhere it
    // wrote UTC wall time into the local field, so the default-target cases
    // are compared only in UTC (direct checks follow).
    inZone("UTC", () => expectParityX({ legacy: "time/countdown-timer.html", Component: CountdownTimer, outputs, cases, options: { now: NOW } }));
    const explicit = cases.filter((c) => c.steps.some((st) => "set" in st && st.set === "target" && st.value !== ""));
    for (const tz of ["Europe/London", "America/New_York", "Asia/Dubai"])
      inZone(tz, () => expectParityX({ legacy: "time/countdown-timer.html", Component: CountdownTimer, outputs, cases: explicit, options: { now: NOW } }));
  }, 120000);

  it("countdown timer: default target is local now + 30 days; invalid target shows a notice", () => {
    // NOW is 15:04:05.678 UTC on 6 March 2026. The target keeps the local wall time across DST changes.
    for (const [tz, target, left] of [
      ["UTC", "2026-04-05T15:04", "29 23 59 54"],
      ["America/New_York", "2026-04-05T10:04", "29 22 59 54"], // US clocks go forward on 8 March
      ["Asia/Dubai", "2026-04-05T19:04", "29 23 59 54"],
      ["Pacific/Auckland", "2026-04-06T04:04", "30 00 59 54"], // NZ clocks go back on 5 April
    ])
      inZone(tz, () => {
        const d = react(CountdownTimer, { now: NOW });
        expect(d.read("value:target"), tz).toBe(target);
        expect(["d", "h", "m", "s"].map((k) => d.read(k)).join(" "), tz).toBe(left);
        expect(d.el("#target-notice"), tz).toBeNull();
        d.close();
      });
    inZone("UTC", () => {
      const d = react(CountdownTimer, { now: NOW });
      run(d, [{ set: "target", value: "2026-03-07T15:04" }, { set: "target", value: "" }], "react");
      expect(d.read("target-notice")).toContain("Pick a target date and time");
      expect([d.read("d"), d.read("h")]).toEqual(["0", "23"]); // the last countdown stays visible
      run(d, [{ set: "target", value: "2026-03-08T15:04" }], "react");
      expect(d.el("#target-notice")).toBeNull();
      d.close();
    });
  }, 120000);

  it("time zone converter matches timezone-converter.html", () => {
    const outputs = ["value:dt2", "value:dt1", "value:tz1", "value:tz2", "clocks"];
    const cases: Case[] = [{ name: "defaults", steps: [] }, { name: "clocks tick", steps: [{ advance: 61000 }] }];
    const pairs = [
      ["America/New_York", "Asia/Tokyo"],
      ["Europe/London", "America/Los_Angeles"],
      ["Asia/Dubai", "UTC"],
      ["Australia/Sydney", "Europe/Berlin"],
      ["Pacific/Auckland", "America/Sao_Paulo"],
      ["UTC", "Asia/Dubai"],
    ];
    // Wall times next to a clock change are left out: the old page read them
    // an hour out (fixed 2026-12-01; checked in tests/verify/time-generators).
    const times = ["2026-03-06T09:00", "2026-07-04T18:45", "2026-11-15T07:30", "2026-12-31T23:59", "2026-01-01T00:00"];
    for (const [a, b] of pairs)
      for (const t of times)
        cases.push({ steps: [{ set: "tz1", value: a }, { set: "tz2", value: b }, { set: "dt1", value: t }] });
    cases.push({ name: "swap", steps: [{ set: "tz1", value: "America/Chicago" }, { set: "tz2", value: "Asia/Dubai" }, { set: "dt1", value: "2026-07-04T18:45" }, { click: "swap" }] });
    cases.push({ name: "use current time", steps: [{ set: "tz1", value: "Asia/Tokyo" }, { set: "dt1", value: "2020-01-01T00:00" }, { advance: 5000 }, { click: "now" }] });
    cases.push({ name: "empty date keeps result", steps: [{ set: "dt1", value: "2026-05-05T05:05" }, { set: "dt1", value: "" }, { set: "tz2", value: "Europe/Moscow" }] });
    // Local zones in the converter's list; the old page breaks for others (see below).
    // The old page showed one more clock (an Indian city) that the new zone list drops.
    // The pattern must match the old page's output; delete it with the old site.
    const dropLegacyOnlyClock = (out: string, sel: string) => (sel === "clocks" ? out.replace(/Kolkata\d\d:\d\d/, "") : out);
    // The new default target zone differs from the old page, so pin it first.
    const pinTarget = cases.map((c) => ({ ...c, steps: [{ set: "tz2", value: "Asia/Dubai" }, ...c.steps] }));
    for (const tz of ["Europe/London", "America/New_York", "Asia/Tokyo"])
      inZone(tz, () => expectParityX({ legacy: "time/timezone-converter.html", Component: TimezoneConverter, outputs, cases: pinTarget, options: { now: NOW }, legacyFix: dropLegacyOnlyClock }));
  }, 120000);

  it("time zone converter falls back to UTC for a local zone outside its list", () => {
    // The old page leaves the select empty and throws here, so there is
    // nothing to compare against.
    // Visitor zones outside the converter list fall back to UTC.
    for (const tz of ["Europe/Madrid", "Asia/Kathmandu"])
      inZone(tz, () => {
        const d = react(TimezoneConverter, { now: NOW });
        expect(d.read("value:tz1")).toBe("UTC");
        expect(d.read("value:dt1")).toBe("2026-03-06T15:04");
        expect(d.read("value:dt2")).toBe("Fri, Mar 6, 2026, 03:04 PM"); // default target: London (GMT in March)
        d.close();
      });
  }, 120000);

  it("unix timestamp matches unix-timestamp.html", () => {
    const outputs = ["nowTs", "utc", "local", "iso", "rel", "tsOutS", "tsOutMs", "value:ts", "value:dt"];
    const cases: Case[] = [{ name: "defaults", steps: [] }, { name: "now ticks", steps: [{ advance: 7000 }] }];
    for (const ts of ["0", "1700000000", "1772809445", "1772809500", "1772806000", "1772000000", "1740000000", "1900000000", "-86400", "1.5", "", "99999999999999"])
      for (const unit of ["s", "ms"]) cases.push({ steps: [{ set: "unit", value: unit }, { set: "ts", value: ts }] });
    cases.push({ name: "invalid keeps iso", steps: [{ set: "ts", value: "1600000000" }, { set: "ts", value: "99999999999999" }] });
    cases.push({ name: "unit switch", steps: [{ set: "ts", value: "1772809445123" }, { set: "unit", value: "ms" }] });
    for (const dt of ["2026-03-06T15:04", "1970-01-01T00:00", "2038-01-19T03:14", "1969-07-20T20:17"]) cases.push({ steps: [{ set: "dt", value: dt }] });
    cases.push({ name: "empty date keeps output", steps: [{ set: "dt", value: "2000-01-01T00:00" }, { set: "dt", value: "" }] });
    // Out-of-range timestamps now clear the results with a notice (the old
    // page showed "Invalid Date" beside stale values); checked directly below.
    const setsTo = (c: Case, id: string, v: string) => c.steps.some((st) => "set" in st && st.set === id && st.value === v);
    const kept = cases.filter((c) => !(setsTo(c, "ts", "99999999999999") && setsTo(c, "unit", "s")) && c.name !== "invalid keeps iso");
    // The old default date-time was UTC wall time in a local field, so the
    // default cases are compared in full only where local time is UTC.
    for (const tz of ["UTC", "Europe/London"])
      inZone(tz, () => expectParityX({ legacy: "time/unix-timestamp.html", Component: UnixTimestamp, outputs, cases: kept, options: { now: NOW } }));
    const timestampOnly = outputs.filter((o) => o !== "value:dt" && o !== "tsOutS" && o !== "tsOutMs");
    const withDate = kept.filter((c) => c.steps.some((st) => "set" in st && st.set === "dt"));
    for (const tz of ["America/New_York", "Asia/Dubai"])
      inZone(tz, () => {
        expectParityX({ legacy: "time/unix-timestamp.html", Component: UnixTimestamp, outputs: timestampOnly, cases: kept, options: { now: NOW } });
        expectParityX({ legacy: "time/unix-timestamp.html", Component: UnixTimestamp, outputs, cases: withDate, options: { now: NOW } });
      });
  }, 120000);

  it("unix timestamp: default date-time is local now; bad input shows a notice", () => {
    // The default is the current minute in local time, so its timestamp is the same everywhere.
    for (const [tz, dt] of [
      ["America/Los_Angeles", "2026-03-06T07:04"],
      ["America/New_York", "2026-03-06T10:04"],
      ["UTC", "2026-03-06T15:04"],
      ["Pacific/Auckland", "2026-03-07T04:04"],
    ])
      inZone(tz, () => {
        const d = react(UnixTimestamp, { now: NOW });
        expect([d.read("value:dt"), d.read("tsOutS"), d.read("tsOutMs")], tz).toEqual([dt, "1772809440", "1772809440000"]);
        d.close();
      });
    const d = react(UnixTimestamp, { now: NOW });
    run(d, [{ set: "unit", value: "s" }, { set: "ts", value: "1600000000" }, { set: "ts", value: "99999999999999" }], "react");
    expect(["utc", "local", "iso", "rel"].map((k) => d.read(k))).toEqual(["-", "-", "-", "-"]);
    expect(d.read("ts-notice")).toContain("Check the unit");
    run(d, [{ set: "unit", value: "ms" }], "react");
    expect(d.el("#ts-notice")).toBeNull();
    expect(d.read("iso")).toBe(new Date(99999999999999).toISOString());
    run(d, [{ set: "dt", value: "2000-01-01T00:00" }, { set: "dt", value: "" }], "react");
    expect(d.read("dt-notice")).toContain("Pick a date and time");
    expect(d.read("tsOutS")).toBe(String(new Date(2000, 0, 1).getTime() / 1000));
    d.close();
  }, 120000);

  it("world clock matches world-clock.html", () => {
    const outputs = ["clocks", "storage:worldclock"];
    const cases: Case[] = [
      { name: "default list", steps: [] },
      { name: "ticks", steps: [{ advance: 3000 }] },
      { name: "add zone", steps: [{ set: "addTz", value: "Asia/Bangkok" }, { click: "addBtn" }] },
      { name: "add duplicate", steps: [{ set: "addTz", value: "Europe/London" }, { click: "addBtn" }] },
      { name: "remove", steps: [{ click: '[data-rm="1"]' }] },
      { name: "remove then add", steps: [{ click: '[data-rm="0"]' }, { click: '[data-rm="0"]' }, { set: "addTz", value: "Pacific/Auckland" }, { click: "addBtn" }, { advance: 2000 }] },
      { name: "saved list", storage: { worldclock: JSON.stringify(["Australia/Sydney", "America/Chicago"]) }, steps: [] },
      { name: "saved empty list", storage: { worldclock: "[]" }, steps: [{ set: "addTz", value: "UTC" }, { click: "addBtn" }] },
      { name: "saved list, remove", storage: { worldclock: JSON.stringify(["Africa/Cairo", "Asia/Seoul", "Europe/Moscow"]) }, steps: [{ click: '[data-rm="1"]' }] },
    ];
    // The new default list differs from the old page, so start both sides from it.
    const seeded = cases.map((c) => ({ ...c, storage: c.storage ?? { worldclock: JSON.stringify(WORLD_CLOCK_DEFAULT) } }));
    expectParityX({ legacy: "time/world-clock.html", Component: WorldClock, outputs, cases: seeded, options: { now: NOW } });
  }, 120000);
});
