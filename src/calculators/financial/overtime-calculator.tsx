"use client";

import { useState } from "react";
import { CurrencyPicker, CurrencySymbol, Money, MoreOptions, Select, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import { OVERTIME_RATES, overtimePay, overtimeProblem } from "@/formulas/overtime";

const RATE_OPTIONS = OVERTIME_RATES.map((o) => ({ value: o.value, label: o.label }));
const RATE_VALUES = RATE_OPTIONS.map((o) => o.value);
// Overtime hours shown in the table below the result.
const TABLE_HOURS = [1, 2, 5, 10, 15, 20];

export default function Calculator() {
  const [rate, setRate] = useState("20");
  const [regular, setRegular] = useState("40");
  const [overtime, setOvertime] = useState("5");
  const [otRate, setOtRate] = useState("1.5");
  const [custom, setCustom] = useState("1.25");
  const [double, setDouble] = useState("0");
  useShareInputs({
    rate: { value: rate, set: setRate },
    regular: { value: regular, set: setRegular },
    overtime: { value: overtime, set: setOvertime },
    ot: { value: otRate, set: setOtRate, options: RATE_VALUES },
    custom: { value: custom, set: setCustom },
    double: { value: double, set: setDouble },
  });
  const f = useFormat();

  const multiplier = otRate === "other" ? num(custom) : num(otRate);
  const input = {
    rate: num(rate),
    regularHours: num(regular),
    overtimeHours: num(overtime),
    multiplier,
    doubleHours: num(double),
  };
  const problem = overtimeProblem(input);
  const r = overtimePay(input);
  const dash = <>-</>;
  const multText = `${f.num(multiplier, 2)}×`;

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <CurrencyPicker />
          <SliderField
            id="rate"
            label={
              <>
                Hourly pay <span className="label-hint">your normal rate, <CurrencySymbol /> per hour</span>
              </>
            }
            value={rate}
            onChange={setRate}
            min={0}
            max={100}
            step={0.25}
            inputMax={100000}
            prefix="currency"
            bounds={["0", "100"]}
          />
          <SliderField
            id="regular"
            label={
              <>
                Regular hours <span className="label-hint">this week</span>
              </>
            }
            value={regular}
            onChange={setRegular}
            min={0}
            max={60}
            step={0.5}
            inputMax={168}
            suffix="hrs"
            bounds={["0", "60"]}
          />
          <SliderField
            id="overtime"
            label={
              <>
                Overtime hours <span className="label-hint">this week</span>
              </>
            }
            value={overtime}
            onChange={setOvertime}
            min={0}
            max={40}
            step={0.5}
            inputMax={168}
            suffix="hrs"
            bounds={["0", "40"]}
          />
          <div className="form-group">
            <label className="form-label" htmlFor="ot-rate">
              Overtime pay rate
            </label>
            <Select id="ot-rate" value={otRate} onChange={setOtRate} options={RATE_OPTIONS} ariaLabel="Overtime pay rate" searchable={false} />
          </div>
          {otRate === "other" && (
            <SliderField
              id="custom"
              label={
                <>
                  Overtime multiplier <span className="label-hint">times your hourly pay</span>
                </>
              }
              value={custom}
              onChange={setCustom}
              min={1}
              max={3}
              step={0.05}
              inputMax={10}
              suffix="×"
              bounds={["1×", "3×"]}
            />
          )}

          <MoreOptions changed={num(double) !== 0}>
            <SliderField
              id="double"
              label={
                <>
                  Double-time hours <span className="label-hint">extra hours paid at 2×</span>
                </>
              }
              value={double}
              onChange={setDouble}
              min={0}
              max={24}
              step={0.5}
              inputMax={168}
              suffix="hrs"
              bounds={["0", "24"]}
              hint="Only if some hours are paid at double time on top of the overtime hours above."
            />
          </MoreOptions>

          {problem && (
            <Notice tone="warning" id="problem">
              {problem}
            </Notice>
          )}
        </div>

        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">Total pay for the week</div>
            <div className="value" id="total-value">
              {problem ? dash : <Money value={r.total} decimals={2} />}
            </div>
          </div>
          <div className="result-breakdown">
            <div className="result-row">
              <div className="key">Overtime hourly rate ({problem ? "-" : multText})</div>
              <div className="value" id="ot-rate-value">
                {problem ? dash : <Money value={r.overtimeRate} decimals={2} />}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">Regular pay</div>
              <div className="value" id="regular-value">
                {problem ? dash : <Money value={r.regularPay} decimals={2} />}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Overtime pay</div>
              <div className="value" id="overtime-value">
                {problem ? dash : <Money value={r.overtimePay} decimals={2} />}
              </div>
            </div>
            {!problem && input.doubleHours > 0 && (
              <div className="result-row">
                <div className="key">Double-time pay</div>
                <div className="value" id="double-value">
                  <Money value={r.doublePay} decimals={2} />
                </div>
              </div>
            )}
            <div className="result-row">
              <div className="key">Hours worked</div>
              <div className="value" id="hours-value">
                {problem ? dash : `${f.num(r.totalHours, 2)} hrs`}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Average pay per hour</div>
              <div className="value" id="average-value">
                {problem || r.averageRate === null ? dash : <Money value={r.averageRate} decimals={2} />}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {!problem && (
        <section className="calc-extra">
          <h2>Overtime pay for more or fewer hours</h2>
          <div className="table-scroll">
            <table className="data-table" id="hours-table">
              <thead>
                <tr>
                  <th className="num">Overtime hours</th>
                  <th className="num">At 1.5×</th>
                  <th className="num">At 2×</th>
                </tr>
              </thead>
              <tbody>
                {TABLE_HOURS.map((h) => {
                  const half = overtimePay({ ...input, overtimeHours: h, multiplier: 1.5 });
                  const twice = overtimePay({ ...input, overtimeHours: h, multiplier: 2 });
                  return (
                    <tr key={h}>
                      <td className="num">{h}</td>
                      <td className="num">{f.money(half.overtimePay, 2)}</td>
                      <td className="num">{f.money(twice.overtimePay, 2)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </>
  );
}
