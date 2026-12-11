"use client";

import { useState } from "react";
import { Donut, OverTimeChart } from "@/components/charts";
import { CurrencyPicker, CurrencySymbol, Money, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useCurrency, useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import { savingsGoal, savingsGoalProblem, savingsGoalSchedule } from "@/formulas/savings-goal";

/** Starting savings: a lighter purple than deposits, in the donut, rows and chart. */
const START_COLOR = "#A99BFA";

function period(months: number) {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} yr`);
  if (m || !y) parts.push(`${m} mo`);
  return parts.join(" ");
}

export default function Calculator() {
  const [target, setTarget] = useState("20000");
  const [current, setCurrent] = useState("2000");
  const [rate, setRate] = useState("4");
  const [years, setYears] = useState("3");
  const [extraMonths, setExtraMonths] = useState("0");
  const f = useFormat();
  const { symbol } = useCurrency();

  const input = {
    target: num(target),
    current: num(current),
    annualRatePct: num(rate),
    months: num(years) * 12 + num(extraMonths),
  };
  const problem = savingsGoalProblem(input);
  const r = problem ? null : savingsGoal(input);
  const rows = r ? savingsGoalSchedule(input.current, r.monthly, input.annualRatePct, input.months) : [];
  const dash = <>-</>;
  // Chart points are the table's rows: each full year, plus the last month
  // when the plan does not end on a whole year (then it counts in months).
  const wholeYears = rows.every((row) => row.month % 12 === 0);
  const chartLabels = rows.map((row) => String(wholeYears ? row.month / 12 : row.month));

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <CurrencyPicker />
          <SliderField
            id="target"
            label={
              <>
                Savings target <span className="label-hint"><CurrencySymbol /></span>
              </>
            }
            value={target}
            onChange={setTarget}
            min={0}
            max={200000}
            step={100}
            inputMax={1000000000}
            prefix="currency"
            bounds={["0", "200K"]}
          />
          <SliderField
            id="current"
            label={
              <>
                Saved so far <span className="label-hint"><CurrencySymbol /></span>
              </>
            }
            value={current}
            onChange={setCurrent}
            min={0}
            max={100000}
            step={100}
            inputMax={1000000000}
            prefix="currency"
            bounds={["0", "100K"]}
          />
          <SliderField
            id="rate"
            label={
              <>
                Interest rate <span className="label-hint">% per year, compounded monthly</span>
              </>
            }
            value={rate}
            onChange={setRate}
            min={0}
            max={12}
            step={0.1}
            inputMax={50}
            suffix="%"
            bounds={["0%", "12%"]}
          />
          <SliderField
            id="years"
            label={
              <>
                Time to save <span className="label-hint">years</span>
              </>
            }
            value={years}
            onChange={setYears}
            min={0}
            max={40}
            step={1}
            inputMax={100}
            suffix="Yr"
            bounds={["0 Yr", "40 Yr"]}
          />
          <SliderField
            id="months"
            label={
              <>
                Plus <span className="label-hint">months</span>
              </>
            }
            value={extraMonths}
            onChange={setExtraMonths}
            min={0}
            max={11}
            step={1}
            suffix="Mo"
            bounds={["0", "11"]}
            hint="Deposits are made at the end of each month."
          />
          {problem && (
            <Notice tone="warning" id="problem">
              {problem}
            </Notice>
          )}
          {r?.onTrack && (
            <Notice tone="success" id="on-track">
              Your current savings reach the target on their own: they grow to <Money value={r.currentGrown} decimals={2} /> in{" "}
              {period(input.months)} at this rate, with no further deposits.
            </Notice>
          )}
        </div>

        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">Save each month</div>
            <div className="value" id="monthly-value">
              {r ? <Money value={r.monthly} decimals={2} /> : dash}
            </div>
          </div>
          {/* Same three colors as the rows below and the progress chart (2026-12-11). */}
          <Donut
            money
            segments={[
              { value: r ? input.current : 0, color: START_COLOR, label: "Starting savings" },
              { value: r ? r.deposited : 0, color: CHART_COLORS.invested, label: "Total deposited" },
              { value: r ? Math.max(r.interest, 0) : 0, color: CHART_COLORS.returns, label: "Interest earned" },
            ]}
          />
          <div className="result-breakdown">
            <div className="result-row principal">
              <div className="key">Total deposited</div>
              <div className="value" id="deposited-value">
                {r ? <Money value={r.deposited} decimals={2} /> : dash}
              </div>
            </div>
            <div className="result-row start">
              <div className="key">Starting savings</div>
              <div className="value" id="current-value">
                {r ? <Money value={input.current} decimals={2} /> : dash}
              </div>
            </div>
            <div className="result-row interest">
              <div className="key">Interest earned</div>
              <div className="value" id="interest-value">
                {r ? <Money value={r.interest} decimals={2} /> : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Balance after {problem ? "-" : period(input.months)}</div>
              <div className="value" id="final-value">
                {r ? <Money value={r.finalBalance} decimals={2} /> : dash}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {rows.length > 0 && (
        <section className="calc-extra">
          <h2>Progress toward your goal</h2>
          <OverTimeChart
            title="Starting savings, deposits and interest by the end of each year, and the balance"
            labels={chartLabels}
            bars={[
              ...(input.current > 0 ? [{ label: "Starting savings", color: START_COLOR, values: rows.map(() => input.current) }] : []),
              { label: "Deposited", color: CHART_COLORS.invested, values: rows.map((row) => row.deposited) },
              { label: "Interest", color: CHART_COLORS.returns, values: rows.map((row) => row.interest) },
            ]}
            line={{ label: "Balance", color: CHART_COLORS.third, values: rows.map((row) => row.balance) }}
            start={{ line: input.current, bars: input.current > 0 ? [input.current, 0, 0] : [0, 0] }}
            period={wholeYears ? "Year" : "Month"}
            prefix={symbol}
          />
          <div className="table-scroll">
            <table className="data-table" id="schedule">
              <thead>
                <tr>
                  <th>After</th>
                  <th className="num">Deposited</th>
                  <th className="num">Interest</th>
                  <th className="num">Balance</th>
                  <th className="num">Of target</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.month}>
                    <td>{period(row.month)}</td>
                    <td className="num">{f.money(row.deposited, 2)}</td>
                    <td className="num">{f.money(row.interest, 2)}</td>
                    <td className="num">{f.money(row.balance, 2)}</td>
                    <td className="num">{f.num((row.balance / input.target) * 100, 1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="form-hint">Deposited excludes your starting savings. Balance includes them.</p>
        </section>
      )}
    </>
  );
}
