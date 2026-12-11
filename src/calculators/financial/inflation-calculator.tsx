"use client";

import { useState } from "react";
import { OverTimeChart } from "@/components/charts";
import { CurrencyPicker, CurrencySymbol, ModeTabs, Money, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useCurrency, useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import {
  cumulativeInflationPct,
  futureCost,
  inflationProblem,
  inflationSchedule,
  purchasingPower,
  purchasingPowerLostPct,
} from "@/formulas/inflation";

type Mode = "cost" | "power";

export default function Calculator() {
  const [mode, setMode] = useState<Mode>("cost");
  const [amount, setAmount] = useState("1000");
  const [rate, setRate] = useState("3");
  const [years, setYears] = useState("10");
  const f = useFormat();
  const { symbol } = useCurrency();

  const A = num(amount);
  const R = num(rate);
  const N = num(years);
  const problem = inflationProblem(A, R, N);
  const cost = problem ? 0 : futureCost(A, R, N);
  const power = problem ? 0 : purchasingPower(A, R, N);
  const rows = problem ? [] : inflationSchedule(A, R, N);
  const dash = <>-</>;
  const pct = (x: number) => `${f.num(x, 2)}%`;

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <CurrencyPicker />
          <ModeTabs
            ariaLabel="Question"
            value={mode}
            onChange={setMode}
            modes={[
              { value: "cost", label: "Future cost" },
              { value: "power", label: "Purchasing power" },
            ]}
          />
          <SliderField
            id="amount"
            label={
              <>
                {mode === "cost" ? "Cost today" : "Amount of money today"} <span className="label-hint"><CurrencySymbol /></span>
              </>
            }
            value={amount}
            onChange={setAmount}
            min={0}
            max={100000}
            step={1}
            inputMax={1000000000}
            prefix="currency"
            bounds={["0", "100K"]}
          />
          <SliderField
            id="rate"
            label={
              <>
                Inflation rate <span className="label-hint">% per year, assumed constant</span>
              </>
            }
            value={rate}
            onChange={setRate}
            min={0}
            max={15}
            step={0.1}
            inputMin={-99}
            inputMax={100}
            suffix="%"
            bounds={["0%", "15%"]}
          />
          <SliderField
            id="years"
            label={
              <>
                Years from now <span className="label-hint">whole years</span>
              </>
            }
            value={years}
            onChange={setYears}
            min={0}
            max={50}
            step={1}
            inputMax={100}
            suffix="Yr"
            bounds={["0 Yr", "50 Yr"]}
          />
          {problem && (
            <Notice tone="warning" id="problem">
              {problem}
            </Notice>
          )}
        </div>

        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">
              {mode === "cost" ? `Cost in ${problem ? "N" : N} years` : `Worth in today's money after ${problem ? "N" : N} years`}
            </div>
            <div className="value" id="headline">
              {problem ? dash : <Money value={mode === "cost" ? cost : power} decimals={2} />}
            </div>
          </div>
          <div className="result-breakdown">
            <div className="result-row principal">
              <div className="key">Amount today</div>
              <div className="value" id="today-value">
                {problem ? dash : <Money value={A} decimals={2} />}
              </div>
            </div>
            <div className="result-row interest">
              <div className="key">Future cost</div>
              <div className="value" id="cost-value">
                {problem ? dash : <Money value={cost} decimals={2} />}
              </div>
            </div>
            <div className="result-row interest">
              <div className="key">Purchasing power</div>
              <div className="value" id="power-value">
                {problem ? dash : <Money value={power} decimals={2} />}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Total price rise</div>
              <div className="value" id="rise-value">
                {problem ? "-" : pct(cumulativeInflationPct(R, N))}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Purchasing power lost</div>
              <div className="value" id="lost-value">
                {problem ? "-" : pct(purchasingPowerLostPct(R, N))}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {rows.length > 0 && (
        <section className="calc-extra">
          <h2>Year by year</h2>
          {/* Bars follow the mode the visitor chose; the other measure is the line. */}
          <OverTimeChart
            title="Future cost and purchasing power by year"
            labels={rows.map((row) => String(row.year))}
            bars={[
              mode === "cost"
                ? { label: "Future cost", color: CHART_COLORS.invested, values: rows.map((row) => row.futureCost) }
                : { label: "Purchasing power", color: CHART_COLORS.invested, values: rows.map((row) => row.purchasingPower) },
            ]}
            line={
              mode === "cost"
                ? { label: "Purchasing power", color: CHART_COLORS.third, values: rows.map((row) => row.purchasingPower) }
                : { label: "Future cost", color: CHART_COLORS.third, values: rows.map((row) => row.futureCost) }
            }
            start={{ line: A, bars: [A] }}
            period="Year"
            prefix={symbol}
          />
          <div className="table-scroll">
            <table className="data-table" id="schedule">
              <thead>
                <tr>
                  <th className="num">Year</th>
                  <th className="num">Future cost</th>
                  <th className="num">Purchasing power</th>
                  <th className="num">Total price rise</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.year}>
                    <td className="num">{row.year}</td>
                    <td className="num">{f.money(row.futureCost, 2)}</td>
                    <td className="num">{f.money(row.purchasingPower, 2)}</td>
                    <td className="num">{pct(row.cumulativePct)}</td>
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
