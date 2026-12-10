"use client";

import { useEffect, useState } from "react";
import { Select } from "@/components/controls";
import { DateInput } from "@/components/date-input";
import { num } from "@/lib/format";
import { cycleProblem, pregnancy } from "@/formulas/health";
import { Notice } from "@/components/notice";
import { useFormat } from "@/lib/currency";
import { fmtShortDate, shiftDay, todayValue } from "@/formulas/dates";
import { NumberField, useLastValid } from "./fields";

export default function Calculator() {
  const { dateLocale } = useFormat();
  const [method, setMethod] = useState("lmp");
  const [date, setDate] = useState("");
  const [cycle, setCycle] = useState("28");
  // The current time, read once after mount (null while pre-rendering).
  const [now, setNow] = useState<number | null>(null);
  const ready = now !== null;

  // Default: 10 weeks before the visitor's local today. Set after mount so
  // the pre-rendered page does not freeze the build date.
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- the default depends on today's date */
    const t = Date.now();
    setDate(shiftDay(todayValue(new Date(t)), -70));
    setNow(t);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // A cycle length outside 20-45 days (LMP method only) shows a notice and no result.
  const cycProblem = method === "lmp" ? cycleProblem(num(cycle)) : null;
  const current = now === null || cycProblem ? null : pregnancy(method, date, num(cycle), now);
  const kept = useLastValid(current);
  const r = cycProblem ? null : kept;
  // Week, trimester and days left only make sense between the dating start and about 44 weeks.
  const progress = r !== null && r.status === "ok";

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <div className="form-group">
          <label className="form-label" htmlFor="method">
            Calculate from
          </label>
          <Select
            id="method"
            value={method}
            onChange={setMethod}
            options={[
              { value: "lmp", label: "Last Menstrual Period (LMP)" },
              { value: "conception", label: "Conception date" },
            ]}
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="date">
            Date
          </label>
          <DateInput id="date" value={date} onChange={setDate} ariaLabel="Date" />
        </div>
        {ready && !current && !cycProblem && (
          <Notice tone="warning" id="date-notice">
            {method === "lmp" ? "Pick the first day of your last period to see your due date." : "Pick your conception date to see your due date."}
          </Notice>
        )}
        <NumberField id="cycle" label="Cycle length (LMP only)" value={cycle} onChange={setCycle} min={20} max={45} suffix="days" />
        {cycProblem && (
          <Notice tone="warning" id="cycle-notice">
            {cycProblem}
          </Notice>
        )}
        {r && r.status === "future" && (
          <Notice tone="warning" id="range-notice">
            {method === "lmp" ? "That date is in the future. Enter the first day of your last period." : "That conception date is in the future, so there is no current week to show yet."}
          </Notice>
        )}
        {r && r.status === "past" && (
          <Notice tone="warning" id="range-notice">
            That date is more than 44 weeks ago, so it cannot be a current pregnancy. Check the date.
          </Notice>
        )}
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Estimated due date</div>
          <div className="value" id="due">
            {r ? fmtShortDate(r.due, dateLocale) : "-"}
          </div>
        </div>
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Conception (estimated)</div>
            <div className="value" id="conc">
              {r ? fmtShortDate(r.conc, dateLocale) : "-"}
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Current week</div>
            <div className="value" id="week">
              {progress ? r.weeks + " wk " + r.dayOfWeek + " d" : "-"}
            </div>
          </div>
          <div className="result-row tax">
            <div className="key">Trimester</div>
            <div className="value" id="tri">
              {progress ? r.trimester : "-"}
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Days remaining</div>
            <div className="value" id="left">
              {progress ? r.daysLeft + " days" : "-"}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
