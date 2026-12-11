"use client";

import { useState } from "react";
import { OverTimeChart } from "@/components/charts";
import { CurrencyPicker, CurrencySymbol, Money, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useCurrency, useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import { MAX_YEARS, cagr, cagrProblem, cagrSchedule } from "@/formulas/cagr";

export default function Calculator() {
  const [start, setStart] = useState("10000");
  const [end, setEnd] = useState("18000");
  const [years, setYears] = useState("5");
  useShareInputs({
    start: { value: start, set: setStart },
    end: { value: end, set: setEnd },
    years: { value: years, set: setYears },
  });
  const f = useFormat();
  const { symbol } = useCurrency();

  const input = { start: num(start), end: num(end), years: num(years) };
  const problem = cagrProblem(input);
  const r = problem ? null : cagr(input);
  const rows = problem ? [] : cagrSchedule(input);
  const dash = <>-</>;
  const pct = (x: number) => `${f.num(x * 100, 2)}%`;

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <CurrencyPicker />
          <SliderField
            id="start"
            label={
              <>
                Beginning value <span className="label-hint"><CurrencySymbol /> at the start</span>
              </>
            }
            value={start}
            onChange={setStart}
            min={0}
            max={100000}
            step={100}
            inputMax={1e12}
            prefix="currency"
            bounds={["0", "100K"]}
          />
          <SliderField
            id="end"
            label={
              <>
                Ending value <span className="label-hint"><CurrencySymbol /> at the end</span>
              </>
            }
            value={end}
            onChange={setEnd}
            min={0}
            max={200000}
            step={100}
            inputMax={1e12}
            prefix="currency"
            bounds={["0", "200K"]}
          />
          <SliderField
            id="years"
            label={
              <>
                Number of years <span className="label-hint">decimals allowed, such as 2.5</span>
              </>
            }
            value={years}
            onChange={setYears}
            min={0}
            max={40}
            step={0.5}
            inputMax={MAX_YEARS}
            suffix="years"
            bounds={["0", "40"]}
          />
          {problem && (
            <Notice tone="warning" id="problem">
              {problem}
            </Notice>
          )}
        </div>

        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">Compound annual growth rate (CAGR)</div>
            <div className="value" id="cagr-value">
              {r ? `${pct(r.rate)} a year` : dash}
            </div>
          </div>
          <div className="result-breakdown">
            <div className="result-row">
              <div className="key">Total growth</div>
              <div className="value" id="total-value">
                {r ? pct(r.totalGrowth) : dash}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Growth multiple</div>
              <div className="value" id="multiple-value">
                {r ? `${f.num(r.multiple, 2)}×` : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">{r && r.gain < 0 ? "Loss" : "Gain"}</div>
              <div className="value" id="gain-value">
                {r ? <Money value={r.gain} decimals={2} /> : dash}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {r && (
        <section className="calc-extra">
          <h2>Year by year at {pct(r.rate)} a year</h2>
          <OverTimeChart
            title={`Value by year, growing at ${pct(r.rate)} a year`}
            labels={rows.map((row) => String(row.year))}
            bars={[{ label: "Value", color: CHART_COLORS.invested, values: rows.map((row) => row.value) }]}
            start={{ line: 0, bars: [input.start] }}
            period="Year"
            prefix={symbol}
          />
          <div className="table-scroll">
            <table className="data-table" id="year-table">
              <thead>
                <tr>
                  <th className="num">Year</th>
                  <th className="num">Value</th>
                  <th className="num">Change that year</th>
                  <th className="num">Total growth</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.year}>
                    <td className="num">{f.num(row.year, Number.isInteger(row.year) ? 0 : 2)}</td>
                    <td className="num">{f.money(row.value, 2)}</td>
                    <td className="num">{f.money(row.change, 2)}</td>
                    <td className="num">{pct(row.totalGrowth)}</td>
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
