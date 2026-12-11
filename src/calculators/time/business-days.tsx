"use client";

import { useEffect, useState } from "react";
import { Select } from "@/components/controls";
import { DateInput } from "@/components/date-input";
import { Notice } from "@/components/notice";
import { useFormat } from "@/lib/currency";
import { parseDay, shiftDay, todayValue } from "@/formulas/dates";
import { HOLIDAY_REGIONS, type HolidayRegion, holidayCoverageStart, holidayMap } from "@/formulas/holidays";
import { BIZ_ADD_MAX, bizAdd, bizCount, fmtBizDate } from "@/formulas/time";

type Mode = "count" | "add";
type CountOut = { bd: string; td: string; wd: string; hd: string; ww: string };
/** A holiday or day off that fell on a weekday in the range, so it was skipped. */
type Skipped = { date: Date; name: string };

/** Weekday days off between two day Dates (inclusive), in date order. */
function skippedDays(a: Date, b: Date, off: Map<string, string>): Skipped[] {
  const [lo, hi] = a <= b ? [a, b] : [b, a];
  const out: Skipped[] = [];
  for (const [k, name] of off) {
    const d = parseDay(k);
    if (!d || d < lo || d > hi || d.getUTCDay() === 0 || d.getUTCDay() === 6) continue;
    out.push({ date: d, name });
  }
  return out.sort((x, y) => x.date.getTime() - y.date.getTime());
}

/** Region suggested by the browser languages: US federal for US, England and Wales for GB. */
function guessRegion(languages: readonly string[]): HolidayRegion {
  for (const tag of languages) {
    const region = tag.split(/[-_]/).find((p, i) => i > 0 && /^[A-Za-z]{2}$/.test(p))?.toUpperCase();
    if (region === "US") return "us";
    if (region === "GB") return "uk-ew";
    if (region) return "none";
  }
  return "none";
}

const REGION_OPTIONS = HOLIDAY_REGIONS.map((r) => ({ value: r.value, label: r.label }));

const GRID = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 } as const;

export default function Calculator() {
  const { dateLocale } = useFormat();
  const [mode, setMode] = useState<Mode>("count");
  // Dates start empty and are filled after mount, so pre-rendered markup does
  // not depend on the build date.
  const [d1, setD1] = useState("");
  const [d2, setD2] = useState("");
  const [d3, setD3] = useState("");
  const [addN, setAddN] = useState("10");
  // Results are kept, not derived: an invalid input leaves the previous
  // result on screen, with a notice saying what to fix.
  const [count, setCount] = useState<CountOut>({ bd: "0", td: "0", wd: "0", hd: "0", ww: "0" });
  const [region, setRegion] = useState<HolidayRegion>("none");
  const [regionPicked, setRegionPicked] = useState(false);
  const [offs, setOffs] = useState<string[]>([]);
  const [offDate, setOffDate] = useState("");
  const [countSkipped, setCountSkipped] = useState<Skipped[]>([]);
  const [addSkipped, setAddSkipped] = useState<Skipped[]>([]);
  // The date, not its text, so it is shown in the visitor's locale once known.
  const [rDate, setRDate] = useState<Date | null>(null);
  const [countProblem, setCountProblem] = useState<string | null>(null);
  const [addProblem, setAddProblem] = useState<string | null>(null);

  const calcCount = (v1: string, v2: string, reg = region, extra = offs) => {
    const a = parseDay(v1);
    const b = parseDay(v2);
    if (!a || !b) {
      setCountProblem("Pick both dates to count the business days between them.");
      return;
    }
    setCountProblem(null);
    const off = holidayMap(reg, a, b, extra);
    const r = bizCount(a, b, off);
    setCount({ bd: String(r.bd), td: String(r.total), wd: String(r.weekend), hd: String(r.holidays), ww: (r.bd / 5).toFixed(1) + " work weeks" });
    setCountSkipped(skippedDays(a, b, off));
  };
  const calcAdd = (v3: string, n: string, reg = region, extra = offs) => {
    const s = parseDay(v3);
    if (!s) {
      setAddProblem("Pick a start date to see the resulting date.");
      return;
    }
    const k = n.trim() === "" ? 0 : +n;
    if (!Number.isInteger(k)) {
      setAddProblem("Enter a whole number of business days, such as 10 or -5.");
      return;
    }
    if (Math.abs(k) > BIZ_ADD_MAX) {
      setAddProblem("Enter up to " + BIZ_ADD_MAX.toLocaleString("en-US") + " business days, forward or back.");
      return;
    }
    setAddProblem(null);
    // Holidays for every year the move can reach: at most about 1.6 calendar
    // days per business day, plus a margin.
    const reach = new Date(s.getTime() + Math.sign(k || 1) * (Math.abs(k) * 1.6 + 40) * 86400000);
    const off = holidayMap(reg, s, reach, extra);
    const r = bizAdd(s, k, off);
    setRDate(r);
    // The start date itself is not counted.
    const step = k >= 0 ? 1 : -1;
    setAddSkipped(k === 0 ? [] : skippedDays(new Date(s.getTime() + step * 86400000), r, off));
  };
  // Earliest year in use for the open mode (the add result can reach back).
  const inUse = (mode === "add" ? [d3] : [d1, d2]).map((v) => parseDay(v)).filter((d): d is Date => !!d);
  if (mode === "add" && rDate) inUse.push(rDate);
  const coverage = inUse.length ? holidayCoverageStart(region, Math.min(...inUse.map((d) => d.getUTCFullYear()))) : null;

  /** Recalculate both modes after the holiday settings change. */
  const recalc = (reg: HolidayRegion, extra: string[]) => {
    if (d1 && d2) calcCount(d1, d2, reg, extra);
    if (d3) calcAdd(d3, addN, reg, extra);
  };
  const pickRegion = (v: string) => {
    const reg = v as HolidayRegion;
    setRegion(reg);
    setRegionPicked(true);
    recalc(reg, offs);
  };
  const addOff = () => {
    if (!parseDay(offDate) || offs.includes(offDate)) return;
    const next = [...offs, offDate].sort();
    setOffs(next);
    setOffDate("");
    recalc(region, next);
  };
  const removeOff = (v: string) => {
    const next = offs.filter((o) => o !== v);
    setOffs(next);
    recalc(region, next);
  };

  useEffect(() => {
    const a = todayValue();
    const b = shiftDay(a, 30);
    /* eslint-disable react-hooks/set-state-in-effect -- defaults depend on today's date */
    setD1(a);
    setD2(b);
    setD3(a);
    calcCount(a, b);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // Once the browser locale is known, preselect the visitor's holidays (US or
  // UK) unless they already chose. Pre-rendered markup counts weekends only.
  useEffect(() => {
    if (!dateLocale || regionPicked || !d1) return;
    const reg = guessRegion(navigator.languages?.length ? navigator.languages : [navigator.language]);
    if (reg === region) return;
    /* eslint-disable-next-line react-hooks/set-state-in-effect -- depends on the browser locale */
    setRegion(reg);
    recalc(reg, offs);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateLocale, d1]);

  const skippedList = (list: Skipped[], id: string) =>
    list.length > 0 && (
      <div className="mt-2" id={id}>
        <div className="text-muted" style={{ fontSize: 13, marginBottom: 4 }}>
          Skipped as days off:
        </div>
        <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14 }}>
          {list.map((h) => (
            <li key={h.date.toISOString()}>
              {fmtBizDate(h.date, dateLocale)}: {h.name}
            </li>
          ))}
        </ul>
      </div>
    );

  const pickMode = (m: Mode) => {
    setMode(m);
    if (m === "count") calcCount(d1, d2);
    else calcAdd(d3, addN);
  };

  return (
    <>
      <div className="tool-actions">
        <button type="button" className={"tool-action-btn" + (mode === "count" ? " active" : "")} data-m="count" onClick={() => pickMode("count")}>
          Count between dates
        </button>
        <button type="button" className={"tool-action-btn" + (mode === "add" ? " active" : "")} data-m="add" onClick={() => pickMode("add")}>
          Add business days
        </button>
      </div>

      <div className="mt-3" style={GRID}>
        <div className="form-group">
          <label className="form-label" htmlFor="region">
            Holidays
          </label>
          <Select id="region" value={region} onChange={pickRegion} options={REGION_OPTIONS} ariaLabel="Holidays" searchable={false} />
          {coverage !== null && (
            <Notice id="holiday-coverage">
              Holidays are counted from {coverage}, when today&apos;s rules were in place. Earlier dates skip weekends only.
            </Notice>
          )}
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="offDate">
            Add your own day off
          </label>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <DateInput id="offDate" value={offDate} onChange={setOffDate} ariaLabel="Add your own day off" />
            </div>
            <button type="button" className="btn btn-outline" id="addOff" onClick={addOff} disabled={!parseDay(offDate)}>
              Add
            </button>
          </div>
        </div>
      </div>
      {offs.length > 0 && (
        <div id="offs" style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
          {offs.map((o) => (
            <button key={o} type="button" className="tool-action-btn" data-off={o} onClick={() => removeOff(o)} aria-label={"Remove day off " + o}>
              {fmtBizDate(parseDay(o)!, dateLocale)} &times;
            </button>
          ))}
        </div>
      )}

      <div id="m-count" className={"mt-3" + (mode === "count" ? "" : " hidden")}>
        <div style={GRID}>
          <div className="form-group">
            <label className="form-label" htmlFor="d1">
              From
            </label>
            <DateInput
              id="d1"
              value={d1}
              onChange={(v) => {
                setD1(v);
                calcCount(v, d2);
              }}
              ariaLabel="From"
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="d2">
              To
            </label>
            <DateInput
              id="d2"
              value={d2}
              onChange={(v) => {
                setD2(v);
                calcCount(d1, v);
              }}
              ariaLabel="To"
            />
          </div>
        </div>
        <p className="text-muted" id="count-rule" style={{ fontSize: 13, margin: "4px 0 0" }}>
          Both dates are counted: Monday to Friday of the same week is 5 business days. Holidays that fall on a weekend do not reduce the count.
        </p>
        {countProblem && (
          <Notice tone="warning" id="count-notice">
            {countProblem}
          </Notice>
        )}
        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">Business days</div>
            <div className="value" id="bd">
              {count.bd}
            </div>
          </div>
          <div className="result-breakdown">
            <div className="result-row principal">
              <div className="key">Total days</div>
              <div className="value" id="td">
                {count.td}
              </div>
            </div>
            <div className="result-row interest">
              <div className="key">Weekends</div>
              <div className="value" id="wd">
                {count.wd}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Holidays and days off</div>
              <div className="value" id="hd">
                {count.hd}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">In weeks</div>
              <div className="value" id="ww">
                {count.ww}
              </div>
            </div>
          </div>
        </aside>
        {skippedList(countSkipped, "count-skipped")}
      </div>

      <div id="m-add" className={"mt-3" + (mode === "add" ? "" : " hidden")}>
        <div style={GRID}>
          <div className="form-group">
            <label className="form-label" htmlFor="d3">
              Start date
            </label>
            <DateInput
              id="d3"
              value={d3}
              onChange={(v) => {
                setD3(v);
                calcAdd(v, addN);
              }}
              ariaLabel="Start date"
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="addN">
              Business days to add
            </label>
            <div className="input-wrap">
              <input
                type="number"
                id="addN"
                value={addN}
                onChange={(e) => {
                  setAddN(e.target.value);
                  calcAdd(d3, e.target.value);
                }}
              />
            </div>
          </div>
        </div>
        <p className="text-muted" id="add-rule" style={{ fontSize: 13, margin: "4px 0 0" }}>
          The start date is not counted: 1 business day after a Friday is the next Monday. Use a negative number to count back.
        </p>
        {addProblem && (
          <Notice tone="warning" id="add-notice">
            {addProblem}
          </Notice>
        )}
        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">Resulting date</div>
            <div className="value" id="rDate">
              {rDate ? fmtBizDate(rDate, dateLocale) : "-"}
            </div>
          </div>
        </aside>
        {skippedList(addSkipped, "add-skipped")}
      </div>
    </>
  );
}
