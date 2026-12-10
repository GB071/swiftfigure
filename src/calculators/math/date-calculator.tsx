"use client";

import { useFormat } from "@/lib/currency";
import { useEffect, useState } from "react";
import { DateInput } from "@/components/date-input";
import { num } from "@/lib/format";
import { Notice } from "@/components/notice";
import { addDays, daysBetween, shiftDay, todayValue } from "@/formulas/dates";
import { useLastValid } from "../health/fields";

const H2 = { fontSize: 18, fontWeight: 700, marginBottom: 16 } as const;

export default function Calculator() {
  const { num: fmtNum, dateLocale } = useFormat();
  const [d1, setD1] = useState("");
  const [d2, setD2] = useState("");
  const [d3, setD3] = useState("");
  const [days, setDays] = useState("30");
  const [ready, setReady] = useState(false);

  // Defaults: the visitor's local today, today + 30 days, today. Set after
  // mount so the pre-rendered page does not freeze the build date.
  useEffect(() => {
    const t = todayValue();
    /* eslint-disable react-hooks/set-state-in-effect -- defaults depend on today's date */
    setD1(t);
    setD2(shiftDay(t, 30));
    setD3(t);
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // The two sections are independent: an invalid date in one shows a notice
  // there and keeps its last result, without freezing the other.
  const diff = daysBetween(d1, d2);
  const resDate = addDays(d3, num(days));
  const resOk = resDate !== null && !isNaN(resDate.getTime());
  const shownDiff = useLastValid(diff);
  const shownRes = useLastValid(
    resOk ? resDate.toLocaleDateString(dateLocale ?? "en-GB", { day: "numeric", month: "short", year: "numeric", weekday: "short", timeZone: "UTC" }) : null,
  );
  const diffProblem = ready && diff === null ? "Pick both dates to see the time between them." : null;
  const addProblem = !ready || resOk ? null : resDate === null ? "Pick a start date to see the resulting date." : "That many days goes past the supported date range. Try a smaller number.";

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <h2 style={H2}>Difference between dates</h2>
        <div className="form-group">
          <label className="form-label" htmlFor="d1">
            From
          </label>
          <DateInput id="d1" value={d1} onChange={setD1} ariaLabel="From" />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="d2">
            To
          </label>
          <DateInput id="d2" value={d2} onChange={setD2} ariaLabel="To" />
        </div>
        {diffProblem && (
          <Notice tone="warning" id="diff-notice">
            {diffProblem}
          </Notice>
        )}
        <h2 style={{ ...H2, margin: "24px 0 16px", paddingTop: 24, borderTop: "1px solid var(--border-soft)" }}>Add/subtract days</h2>
        <div className="form-group">
          <label className="form-label" htmlFor="d3">
            Start date
          </label>
          <DateInput id="d3" value={d3} onChange={setD3} ariaLabel="Start date" />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="days">
            Days to add (use negative to subtract)
          </label>
          <div className="input-wrap">
            <input type="number" id="days" value={days} onChange={(e) => setDays(e.target.value)} />
          </div>
        </div>
        {addProblem && (
          <Notice tone="warning" id="add-notice">
            {addProblem}
          </Notice>
        )}
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Duration</div>
          <div className="value" id="dur">
            {shownDiff === null ? "0 days" : fmtNum(shownDiff) + " days"}
          </div>
        </div>
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">In weeks</div>
            <div className="value" id="wks">
              {shownDiff === null ? "0" : (shownDiff / 7).toFixed(1) + " wks"}
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">In months (approx.)</div>
            <div className="value" id="mos">
              {shownDiff === null ? "0" : (shownDiff / 30.44).toFixed(1) + " mo"}
            </div>
          </div>
          <div className="result-row tax">
            <div className="key">In years (approx.)</div>
            <div className="value" id="yrs">
              {shownDiff === null ? "0" : (shownDiff / 365.25).toFixed(2) + " yr"}
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Resulting date</div>
            <div className="value" id="res">
              {shownRes ?? "-"}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
