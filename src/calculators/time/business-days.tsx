"use client";

import { useEffect, useState } from "react";
import { DateInput } from "@/components/date-input";
import { Notice } from "@/components/notice";
import { useFormat } from "@/lib/currency";
import { parseDay, shiftDay, todayValue } from "@/formulas/dates";
import { BIZ_ADD_MAX, bizAdd, bizCount, fmtBizDate } from "@/formulas/time";

type Mode = "count" | "add";
type CountOut = { bd: string; td: string; wd: string; ww: string };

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
  const [count, setCount] = useState<CountOut>({ bd: "0", td: "0", wd: "0", ww: "0" });
  // The date, not its text, so it is shown in the visitor's locale once known.
  const [rDate, setRDate] = useState<Date | null>(null);
  const [countProblem, setCountProblem] = useState<string | null>(null);
  const [addProblem, setAddProblem] = useState<string | null>(null);

  const calcCount = (v1: string, v2: string) => {
    const a = parseDay(v1);
    const b = parseDay(v2);
    if (!a || !b) {
      setCountProblem("Pick both dates to count the business days between them.");
      return;
    }
    setCountProblem(null);
    const r = bizCount(a, b);
    setCount({ bd: String(r.bd), td: String(r.total), wd: String(r.weekend), ww: (r.bd / 5).toFixed(1) + " work weeks" });
  };
  const calcAdd = (v3: string, n: string) => {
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
    setRDate(bizAdd(s, k));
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
          Both dates are counted: Monday to Friday of the same week is 5 business days.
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
            <div className="result-row total">
              <div className="key">In weeks</div>
              <div className="value" id="ww">
                {count.ww}
              </div>
            </div>
          </div>
        </aside>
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
      </div>
    </>
  );
}
