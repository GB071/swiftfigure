"use client";

import { useState } from "react";
import { Donut, OverTimeChart } from "@/components/charts";
import { CurrencyPicker, CurrencySymbol, ModeTabs, Money, SliderField, MoreOptions } from "@/components/controls";
import { CHART_COLORS } from "@/lib/charts";
import { useCurrency, useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import { lumpSumByYear, lumpSumFV, monthlyContributionByYear, monthlyContributionFV, totalContributed } from "@/formulas/investment";

type Mode = "monthly" | "lumpsum";

export default function Calculator() {
  const [mode, setMode] = useState<Mode>("monthly");
  const [amount, setAmount] = useState("500");
  const [lump, setLump] = useState("10000");
  const [rate, setRate] = useState("7");
  const [years, setYears] = useState("10");
  const [stepup, setStepup] = useState("0");

  const r = num(rate);
  const y = num(years);
  const fv = mode === "monthly" ? monthlyContributionFV(num(amount), r, y, num(stepup)) : lumpSumFV(num(lump), r, y);
  const invested = mode === "monthly" ? totalContributed(num(amount), y, num(stepup)) : num(lump);
  const returns = fv - invested;
  // Same formula as the result: the last row is the displayed result.
  const yearly = mode === "monthly" ? monthlyContributionByYear(num(amount), r, y, num(stepup)) : lumpSumByYear(num(lump), r, y);
  const f = useFormat();
  const { symbol } = useCurrency();

  const sym = (
    <span className="label-hint">
      <CurrencySymbol />
    </span>
  );

  return (
    <>
    <div className="calc-layout">
      <div className="calc-form">
        <CurrencyPicker />
        <ModeTabs
          ariaLabel="Investment type"
          value={mode}
          onChange={setMode}
          modes={[
            { value: "monthly", label: "Monthly" },
            { value: "lumpsum", label: "Lump sum" },
          ]}
        />
        {mode === "monthly" && (
          <SliderField
            id="amount"
            label={<>Monthly contribution {sym}</>}
            value={amount}
            onChange={setAmount}
            min={50}
            max={10000}
            step={50}
            inputMin={1}
            inputMax={1000000}
            prefix="currency"
            bounds={["50", "10K"]}
          />
        )}
        {mode === "lumpsum" && (
          <SliderField
            id="lump"
            label={<>Lump sum {sym}</>}
            value={lump}
            onChange={setLump}
            min={0}
            max={1000000}
            step={1000}
            inputMax={100000000}
            prefix="currency"
            bounds={["0", "1M"]}
          />
        )}
        <SliderField
          id="rate"
          label={
            <>
              Expected annual return <span className="label-hint">% per year</span>
            </>
          }
          value={rate}
          onChange={setRate}
          min={0}
          max={20}
          step={0.1}
          inputMax={50}
          suffix="%"
          bounds={["0%", "20%"]}
        />
        <SliderField
          id="years"
          label={
            <>
              Time period <span className="label-hint">years</span>
            </>
          }
          value={years}
          onChange={setYears}
          min={1}
          max={50}
          inputMax={60}
          suffix="Yr"
          bounds={["1 Yr", "50 Yr"]}
        />
        {mode === "monthly" && (
          <MoreOptions changed={num(stepup) !== 0}>
            <SliderField
              id="stepup"
              label={
                <>
                  Yearly increase <span className="label-hint">optional, % per year</span>
                </>
              }
              value={stepup}
              onChange={setStepup}
              min={0}
              max={25}
              suffix="%"
              bounds={["0%", "25%"]}
              hint="Raise your monthly contribution by this percentage each year, for example in line with pay rises."
            />
          </MoreOptions>
        )}
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label" id="fvLabel">
            {mode === "lumpsum" ? "Maturity value" : "Future value"}
          </div>
          <div className="value" id="fv">
            <Money value={fv} decimals={2} />
          </div>
        </div>
        <Donut
          money={true}
          segments={[
            { value: invested, color: CHART_COLORS.invested, label: "Total contributed" },
            { value: Math.max(returns, 0), color: CHART_COLORS.returns, label: "Estimated growth" },
          ]}
        />
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Total contributed</div>
            <div className="value" id="invested">
              <Money value={invested} decimals={2} />
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Estimated growth</div>
            <div className="value" id="returns">
              <Money value={returns} decimals={2} />
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Total value</div>
            <div className="value" id="total">
              <Money value={fv} decimals={2} />
            </div>
          </div>
        </div>
      </aside>
    </div>

    {yearly.length > 0 && (
      <section className="calc-extra">
        <h2>Year-by-year growth</h2>
        <OverTimeChart
          title="Paid in and growth by the end of each year, and the total value"
          labels={yearly.map((y) => String(y.year))}
          bars={[
            { label: "Paid in", color: CHART_COLORS.invested, values: yearly.map((y) => y.paidIn) },
            { label: "Growth", color: CHART_COLORS.returns, values: yearly.map((y) => y.growth) },
          ]}
          line={{ label: "Total value", color: CHART_COLORS.third, values: yearly.map((y) => y.value) }}
          start={mode === "monthly" ? { line: 0 } : { line: num(lump), bars: [num(lump), 0] }}
          period="Year"
          prefix={symbol}
        />
        <div className="table-scroll">
          <table className="data-table" id="growth-table">
            <thead>
              <tr>
                <th>Year</th>
                <th className="num">Paid in</th>
                <th className="num">Growth</th>
                <th className="num">Value</th>
              </tr>
            </thead>
            <tbody>
              {yearly.map((row) => (
                <tr key={row.year}>
                  <td>{row.year}</td>
                  <td className="num">{f.money(row.paidIn, 2)}</td>
                  <td className="num">{f.money(row.growth, 2)}</td>
                  <td className="num">{f.money(row.value, 2)}</td>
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
