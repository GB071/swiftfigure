"use client";

import { useFormat } from "@/lib/currency";
import { useEffect, useState } from "react";
import { DateInput } from "@/components/date-input";
import { Notice } from "@/components/notice";
import { ageBetween, fmtShortDate, parseDay, todayValue } from "@/formulas/dates";
import { useLastValid } from "../health/fields";

export default function Calculator() {
  const { num: fmtNum, dateLocale } = useFormat();
  const [dob, setDob] = useState("");
  const [ref, setRef] = useState("");
  const [ready, setReady] = useState(false);

  // Defaults: 1 January 25 years ago, and the visitor's local today. Set
  // after mount so the pre-rendered page does not freeze the build date.
  useEffect(() => {
    const now = new Date();
    /* eslint-disable react-hooks/set-state-in-effect -- defaults depend on today's date */
    setDob(now.getFullYear() - 25 + "-01-01");
    setRef(todayValue(now));
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const current = ageBetween(dob, ref);
  const a = useLastValid(current);
  // Explain why the result is not updating; the last result stays visible.
  let problem: string | null = null;
  if (ready && !current) {
    if (!parseDay(dob)) problem = "Pick your date of birth to see your age.";
    else if (!parseDay(ref)) problem = 'Pick the "Age as of" date to see your age.';
    else problem = 'The "Age as of" date is before the date of birth. Pick a later date.';
  }

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <div className="form-group">
          <label className="form-label" htmlFor="dob">
            Date of birth
          </label>
          <DateInput id="dob" value={dob} onChange={setDob} ariaLabel="Date of birth" />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="ref">
            Age as of
          </label>
          <DateInput id="ref" value={ref} onChange={setRef} ariaLabel="Age as of" />
        </div>
        {problem && (
          <Notice tone="warning" id="date-notice">
            {problem}
          </Notice>
        )}
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Your age</div>
          <div className="value" id="age">
            {a ? a.years + " yr " + a.months + " mo " + a.days + " d" : "0"}
          </div>
        </div>
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">In months</div>
            <div className="value" id="months">
              {a ? a.totalMonths + " months" : "0"}
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">In weeks</div>
            <div className="value" id="weeks">
              {a ? a.totalWeeks + " weeks" : "0"}
            </div>
          </div>
          <div className="result-row tax">
            <div className="key">In days</div>
            <div className="value" id="days">
              {a ? fmtNum(a.totalDays) + " days" : "0"}
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Next birthday</div>
            <div className="value" id="next">
              {a ? fmtShortDate(a.nextBirthday, dateLocale) + " (" + a.daysToNext + "d)" : "-"}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
