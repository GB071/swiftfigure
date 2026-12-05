"use client";

import { useState } from "react";
import { CurrencyPicker, CurrencySymbol, ModeTabs, MoreOptions, Money, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import {
  COMPARE_PERCENTS,
  applyRaise,
  fromYearly,
  payRaise,
  raiseProblem,
  toYearly,
  type PayPeriod,
  type RaiseMode,
} from "@/formulas/pay-raise";

/** A typed amount converted to the other period, rounded to cents. */
const convert = (v: string, from: PayPeriod, to: PayPeriod, hours: number) => {
  if (v === "" || !(hours > 0)) return v;
  return String(Math.round(fromYearly(toYearly(num(v), from, hours), to, hours) * 100) / 100);
};

export default function Calculator() {
  const [pay, setPay] = useState("60000");
  const [period, setPeriod] = useState<PayPeriod>("year");
  const [mode, setMode] = useState<RaiseMode>("percent");
  const [pct, setPct] = useState("4");
  const [amount, setAmount] = useState("2400");
  const [hours, setHours] = useState("40");
  useShareInputs({
    pay: { value: pay, set: setPay },
    per: { value: period, set: (v) => setPeriod(v as PayPeriod), options: ["year", "hour"] },
    by: { value: mode, set: (v) => setMode(v as RaiseMode), options: ["percent", "amount"] },
    pct: { value: pct, set: setPct },
    amount: { value: amount, set: setAmount },
    hours: { value: hours, set: setHours },
  });
  const f = useFormat();

  // Switching between yearly and hourly pay converts the typed amounts, so
  // the same pay is shown in the new period.
  const changePeriod = (next: PayPeriod) => {
    if (next === period) return;
    setPay(convert(pay, period, next, num(hours)));
    setAmount(convert(amount, period, next, num(hours)));
    setPeriod(next);
  };

  const input = {
    pay: num(pay),
    period,
    mode,
    raise: num(mode === "percent" ? pct : amount),
    hoursPerWeek: num(hours),
  };
  const problem = raiseProblem(input);
  const r = payRaise(input);
  const yearly = period === "year";
  const per = yearly ? "per year" : "per hour";
  const dash = <>-</>;

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <CurrencyPicker />
          <ModeTabs
            ariaLabel="Current pay given"
            value={period}
            onChange={changePeriod}
            modes={[
              { value: "year", label: "Per year" },
              { value: "hour", label: "Per hour" },
            ]}
          />
          <SliderField
            id="pay"
            label={
              <>
                Current pay <span className="label-hint">before tax, {per}</span>
              </>
            }
            value={pay}
            onChange={setPay}
            min={0}
            max={yearly ? 250000 : 150}
            step={yearly ? 100 : 0.01}
            inputMax={100000000}
            prefix="currency"
            bounds={yearly ? ["0", "250K"] : ["0", "150"]}
          />
          <ModeTabs
            ariaLabel="Raise given"
            value={mode}
            onChange={setMode}
            modes={[
              { value: "percent", label: "By %" },
              { value: "amount", label: "By amount" },
            ]}
          />
          {mode === "percent" ? (
            <SliderField
              id="pct"
              label={
                <>
                  Raise <span className="label-hint">% of current pay</span>
                </>
              }
              value={pct}
              onChange={setPct}
              min={0}
              max={20}
              step={0.1}
              inputMax={1000}
              suffix="%"
              bounds={["0%", "20%"]}
            />
          ) : (
            <SliderField
              id="amount"
              label={
                <>
                  Raise <span className="label-hint">extra pay, <CurrencySymbol /> {per}</span>
                </>
              }
              value={amount}
              onChange={setAmount}
              min={0}
              max={yearly ? 20000 : 10}
              step={yearly ? 100 : 0.01}
              inputMax={100000000}
              prefix="currency"
              bounds={yearly ? ["0", "20K"] : ["0", "10"]}
            />
          )}
          <MoreOptions changed={num(hours) !== 40}>
            <div className="form-group">
              <label className="form-label" htmlFor="hours">
                Hours per week <span className="label-hint">only used to turn hourly pay into yearly pay and back</span>
              </label>
              <div className="input-wrap">
                <input type="number" id="hours" min={1} max={168} step="any" value={hours} onChange={(e) => setHours(e.target.value)} />
                <span className="suffix">hrs</span>
              </div>
            </div>
          </MoreOptions>
          {problem && (
            <Notice tone="warning" id="problem">
              {problem}
            </Notice>
          )}
        </div>

        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">New pay {per}</div>
            <div className="value" id="new-pay">
              {problem ? dash : <Money value={r.newPay} decimals={2} />}
            </div>
          </div>
          <div className="result-breakdown">
            <div className="result-row principal">
              <div className="key">Raise per year</div>
              <div className="value" id="raise-year">
                {problem ? dash : <Money value={r.perYear} decimals={2} />}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Raise per month</div>
              <div className="value" id="raise-month">
                {problem ? dash : <Money value={r.perMonth} decimals={2} />}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Raise per week</div>
              <div className="value" id="raise-week">
                {problem ? dash : <Money value={r.perWeek} decimals={2} />}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Raise per hour</div>
              <div className="value" id="raise-hour">
                {problem ? dash : <Money value={r.perHour} decimals={2} />}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Raise as a percentage</div>
              <div className="value" id="raise-pct">
                {problem ? dash : `${f.num(r.percent, 2)}%`}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {!problem && (
        <section className="calc-extra">
          <h2>Raise at other percentages</h2>
          <div className="table-scroll">
            <table className="data-table" id="compare-table">
              <thead>
                <tr>
                  <th>Raise</th>
                  <th className="num">New pay {per}</th>
                  <th className="num">Extra per month</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_PERCENTS.map((p) => (
                  <tr key={p}>
                    <td>{p}%</td>
                    <td className="num">{f.money(applyRaise(input.pay, p), 2)}</td>
                    <td className="num">{f.money(payRaise({ ...input, mode: "percent", raise: p }).perMonth, 2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </>
  );
}
