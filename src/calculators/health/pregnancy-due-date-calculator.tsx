"use client";

import { useEffect, useState } from "react";
import { Select } from "@/components/controls";
import { DateInput } from "@/components/date-input";
import { num } from "@/lib/format";
import { pregnancy } from "@/formulas/health";
import { Notice } from "@/components/notice";
import { fmtShortDate, shiftDay, todayValue } from "@/formulas/dates";
import { NumberField, useLastValid } from "./fields";

export default function Calculator() {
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

  const current = now === null ? null : pregnancy(method, date, num(cycle), now);
  const r = useLastValid(current);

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
        {ready && !current && (
          <Notice tone="warning" id="date-notice">
            {method === "lmp" ? "Pick the first day of your last period to see your due date." : "Pick your conception date to see your due date."}
          </Notice>
        )}
        <NumberField id="cycle" label="Cycle length (LMP only)" value={cycle} onChange={setCycle} min={20} max={45} suffix="days" />
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Estimated due date</div>
          <div className="value" id="due">
            {r ? fmtShortDate(r.due) : "-"}
          </div>
        </div>
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Conception (estimated)</div>
            <div className="value" id="conc">
              {r ? fmtShortDate(r.conc) : "-"}
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Current week</div>
            <div className="value" id="week">
              {r ? r.weeks + " wk " + r.dayOfWeek + " d" : "-"}
            </div>
          </div>
          <div className="result-row tax">
            <div className="key">Trimester</div>
            <div className="value" id="tri">
              {r ? r.trimester : "-"}
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Days remaining</div>
            <div className="value" id="left">
              {r ? r.daysLeft + " days" : "-"}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
