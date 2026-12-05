"use client";

import { useState } from "react";
import { CurrencyPicker, CurrencySymbol, MoreOptions, Money } from "@/components/controls";
import { Notice } from "@/components/notice";
import { useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import { flag, useShareInputs } from "@/lib/share-inputs";
import { formatDuration } from "@/formulas/duration";
import {
  DAYS,
  DAYS_PATTERN,
  decodeDays,
  encodeDays,
  hoursMinutes,
  timeCard,
  timeCardProblem,
  type DayStrings,
} from "@/formulas/time-card";

const WEEKDAY: DayStrings = { start: "09:00", end: "17:00", brk: "30" };
const OFF: DayStrings = { start: "", end: "", brk: "" };
const DEFAULT_DAYS: DayStrings[] = [WEEKDAY, WEEKDAY, WEEKDAY, WEEKDAY, WEEKDAY, OFF, OFF];

export default function Calculator() {
  const [days, setDays] = useState<DayStrings[]>(DEFAULT_DAYS);
  const [rate, setRate] = useState("0");
  const [overtime, setOvertime] = useState(true);
  const [after, setAfter] = useState("40");
  const [mult, setMult] = useState("1.5");
  useShareInputs({
    days: {
      value: encodeDays(days),
      set: (v) => {
        const d = decodeDays(v);
        if (d) setDays(d);
      },
      pattern: DAYS_PATTERN,
    },
    rate: { value: rate, set: setRate },
    ot: flag(overtime, setOvertime),
    after: { value: after, set: setAfter },
    x: { value: mult, set: setMult },
  });
  const f = useFormat();

  const entries = days.map((d) => ({ start: d.start, end: d.end, breakMin: num(d.brk) }));
  const pay = { rate: num(rate), overtime, afterHours: num(after), multiplier: num(mult) };
  const problem = timeCardProblem(entries, pay);
  const r = timeCard(entries, pay);
  const showPay = num(rate) > 0;
  const showOvertime = showPay && overtime;
  const hrs = (x: number) => f.num(x, 2);
  const dash = <>-</>;

  const setDay = (i: number, key: keyof DayStrings, v: string) =>
    setDays((all) => all.map((d, k) => (k === i ? { ...d, [key]: v } : d)));

  return (
    <div className="calc-layout">
      <div className="calc-form">
        {days.map((d, i) => {
          const day = r.perDay[i];
          const name = DAYS[i];
          return (
            <fieldset className="sqft-row" key={name}>
              <div className="sqft-row-head">
                <legend className="form-label">{name}</legend>
                {(d.start || d.end) && (
                  <button type="button" className="sqft-remove" id={`clear-${i}`} onClick={() => setDays((all) => all.map((x, k) => (k === i ? OFF : x)))} aria-label={`Clear ${name}`}>
                    Clear
                  </button>
                )}
              </div>
              <div className="sqft-dims">
                <label className="sqft-dim">
                  <span className="sqft-dim-label">Start</span>
                  <span className="input-wrap">
                    <input type="time" id={`start-${i}`} step={60} value={d.start} onChange={(e) => setDay(i, "start", e.target.value)} aria-label={`${name} start time`} />
                  </span>
                </label>
                <label className="sqft-dim">
                  <span className="sqft-dim-label">End</span>
                  <span className="input-wrap">
                    <input type="time" id={`end-${i}`} step={60} value={d.end} onChange={(e) => setDay(i, "end", e.target.value)} aria-label={`${name} end time`} />
                  </span>
                </label>
                <label className="sqft-dim">
                  <span className="sqft-dim-label">Break</span>
                  <span className="input-wrap">
                    <input type="number" id={`break-${i}`} min={0} step={1} placeholder="0" value={d.brk} onChange={(e) => setDay(i, "brk", e.target.value)} aria-label={`${name} break in minutes`} />
                    <span className="suffix">min</span>
                  </span>
                </label>
              </div>
              <div className="sqft-row-area" id={`day-${i}`}>
                {day.problem ? "" : day.off ? "Day off" : `${hoursMinutes(day.minutes)} (${hrs(day.minutes / 60)} h)${day.overnight ? ", overnight" : ""}`}
              </div>
            </fieldset>
          );
        })}

        <MoreOptions changed={num(rate) !== 0 || !overtime || num(after) !== 40 || num(mult) !== 1.5}>
          <div className="form-group">
            <label className="form-label" htmlFor="rate">
              Hourly rate <span className="label-hint">optional, for weekly pay</span>
            </label>
            <span className="input-wrap">
              <span className="prefix">
                <CurrencySymbol />
              </span>
              <input type="number" id="rate" min={0} step="any" value={rate} onChange={(e) => setRate(e.target.value)} />
            </span>
          </div>
          <div className="form-group">
            <label className="form-label" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" id="overtime" checked={overtime} onChange={(e) => setOvertime(e.target.checked)} />
              Pay overtime
            </label>
          </div>
          {overtime && (
            <div className="sqft-dims">
              <label className="sqft-dim">
                <span className="sqft-dim-label">After this many hours a week</span>
                <span className="input-wrap">
                  <input type="number" id="after" min={0} step="any" value={after} onChange={(e) => setAfter(e.target.value)} />
                  <span className="suffix">h</span>
                </span>
              </label>
              <label className="sqft-dim">
                <span className="sqft-dim-label">At this times the hourly rate</span>
                <span className="input-wrap">
                  <input type="number" id="mult" min={1} step="any" value={mult} onChange={(e) => setMult(e.target.value)} />
                  <span className="suffix">×</span>
                </span>
              </label>
            </div>
          )}
          <CurrencyPicker />
        </MoreOptions>

        {problem && (
          <Notice tone="warning" id="problem">
            {problem}
          </Notice>
        )}
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Total hours this week</div>
          <div className="value" id="total-hm">
            {problem ? dash : formatDuration(r.totalMinutes)}
          </div>
        </div>
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Decimal hours</div>
            <div className="value" id="total-dec">
              {problem ? dash : `${hrs(r.totalMinutes / 60)} hours`}
            </div>
          </div>
          <div className="result-row">
            <div className="key">Days worked</div>
            <div className="value" id="days-worked">
              {problem ? dash : r.daysWorked}
            </div>
          </div>
          {showOvertime && (
            <>
              <div className="result-row">
                <div className="key">Regular pay ({problem ? "-" : hrs(r.pay.regularHours)} h)</div>
                <div className="value" id="regular-pay">
                  {problem ? dash : <Money value={r.pay.regularPay} decimals={2} />}
                </div>
              </div>
              <div className="result-row interest">
                <div className="key">Overtime pay ({problem ? "-" : hrs(r.pay.overtimeHours)} h)</div>
                <div className="value" id="overtime-pay">
                  {problem ? dash : <Money value={r.pay.overtimePay} decimals={2} />}
                </div>
              </div>
            </>
          )}
          {showPay && (
            <div className="result-row total">
              <div className="key">Weekly pay</div>
              <div className="value" id="weekly-pay">
                {problem ? dash : <Money value={r.pay.total} decimals={2} />}
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
