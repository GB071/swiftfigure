"use client";

import { useState } from "react";
import { Donut, OverTimeChart } from "@/components/charts";
import { CurrencyPicker, ModeTabs, Money, MoreOptions, Select, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useCurrency, useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import { compoundSchedule, compoundWithDividends, type CompoundMode } from "@/formulas/savings";
import { flag, useShareInputs } from "@/lib/share-inputs";

const FREQUENCIES = [
  { value: "1", label: "Yearly" },
  { value: "2", label: "Half-yearly" },
  { value: "4", label: "Quarterly" },
  { value: "12", label: "Monthly" },
  { value: "365", label: "Daily" },
];

export default function Calculator() {
  const [mode, setMode] = useState<CompoundMode>("lumpsum");
  const [amount, setAmount] = useState("10000");
  const [monthly, setMonthly] = useState("200");
  const [rate, setRate] = useState("8");
  const [years, setYears] = useState("10");
  const [freq, setFreq] = useState("4");
  const [dividend, setDividend] = useState("0");
  const [reinvest, setReinvest] = useState(true);
  useShareInputs({
    mode: { value: mode, set: (v) => setMode(v as CompoundMode), options: ["lumpsum", "both"] },
    amount: { value: amount, set: setAmount },
    monthly: { value: monthly, set: setMonthly },
    rate: { value: rate, set: setRate },
    years: { value: years, set: setYears },
    freq: { value: freq, set: setFreq, options: FREQUENCIES.map((o) => o.value) },
    dividend: { value: dividend, set: setDividend },
    reinvest: flag(reinvest, setReinvest),
  });
  const f = useFormat();
  const { symbol } = useCurrency();

  const dividendPct = num(dividend);
  const input = {
    mode,
    principal: num(amount),
    monthly: num(monthly),
    ratePct: num(rate),
    years: num(years),
    freq: num(freq),
    dividendPct,
    reinvest,
  };
  const problem = dividendPct < 0 ? "Dividend yield cannot be negative. Enter 0 or more." : "";
  const { total, deposited, interest, dividends } = compoundWithDividends(input);
  const paidOut = dividendPct > 0 && !reinvest;
  const schedule = problem ? [] : compoundSchedule(input);
  const show = (v: number) => (problem ? <>-</> : <Money value={v} decimals={2} />);

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <CurrencyPicker />
          <ModeTabs
            ariaLabel="Deposit type"
            value={mode}
            onChange={setMode}
            modes={[
              { value: "lumpsum", label: "Lump sum only" },
              { value: "both", label: "Lump sum + monthly" },
            ]}
          />
          <SliderField
            id="amount"
            label={mode === "both" ? "Starting principal" : "Principal amount"}
            value={amount}
            onChange={setAmount}
            min={0}
            max={1000000}
            step={100}
            prefix="currency"
            bounds={["0", "1M"]}
          />
          {mode === "both" && (
            <SliderField
              id="monthly"
              label={
                <>
                  Monthly contribution <span className="label-hint">added at the start of each month</span>
                </>
              }
              value={monthly}
              onChange={setMonthly}
              min={0}
              max={10000}
              step={50}
              prefix="currency"
              bounds={["0", "10K"]}
            />
          )}
          <SliderField
            id="rate"
            label="Interest rate"
            value={rate}
            onChange={setRate}
            min={0.1}
            max={30}
            step={0.1}
            suffix="%"
            bounds={["0.1%", "30%"]}
          />
          <SliderField
            id="years"
            label="Time period"
            value={years}
            onChange={setYears}
            min={1}
            max={50}
            suffix="Yr"
            bounds={["1 Yr", "50 Yr"]}
          />
          <div className="form-group">
            <label className="form-label" htmlFor="freq">
              Compounding frequency
            </label>
            <Select id="freq" value={freq} onChange={setFreq} options={FREQUENCIES} ariaLabel="Compounding frequency" searchable={false} />
          </div>
          {/* Hidden in the embed so its fixed height stays the same. */}
          <div className="embed-hide">
            <MoreOptions changed={dividendPct !== 0 || !reinvest}>
              <SliderField
                id="dividend"
                label={
                  <>
                    Dividend yield <span className="label-hint">for shares or funds; leave at 0 for a savings account</span>
                  </>
                }
                value={dividend}
                onChange={setDividend}
                min={0}
                max={10}
                step={0.1}
                inputMax={100}
                suffix="%"
                bounds={["0%", "10%"]}
              />
              <div className="form-group">
                <span className="form-label">Dividends</span>
                <ModeTabs
                  ariaLabel="Dividends"
                  value={reinvest ? "reinvest" : "payout"}
                  onChange={(v) => setReinvest(v === "reinvest")}
                  modes={[
                    { value: "reinvest", label: "Reinvest dividends" },
                    { value: "payout", label: "Take as cash" },
                  ]}
                />
              </div>
            </MoreOptions>
          </div>
          {problem && (
            <Notice tone="warning" id="problem">
              {problem}
            </Notice>
          )}
        </div>

        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">Final amount</div>
            <div className="value" id="fv">
              {show(total)}
            </div>
          </div>
          <Donut
            money={true}
            segments={[
              { value: deposited, color: CHART_COLORS.invested, label: "Total paid in" },
              { value: Math.max(interest, 0), color: CHART_COLORS.returns, label: "Total interest" },
              ...(paidOut && !problem ? [{ value: dividends, color: CHART_COLORS.third, label: "Dividends paid out" }] : []),
            ]}
          />
          <div className="result-breakdown">
            <div className="result-row principal">
              <div className="key" id="depLabel">
                {mode === "both" ? "Total deposited" : "Principal"}
              </div>
              <div className="value" id="invested">
                {show(deposited)}
              </div>
            </div>
            <div className="result-row interest">
              <div className="key">{dividendPct > 0 && reinvest ? "Interest and reinvested dividends" : "Compound interest"}</div>
              <div className="value" id="returns">
                {show(interest)}
              </div>
            </div>
            {paidOut && (
              <div className="result-row">
                <div className="key">Dividends received (paid out)</div>
                <div className="value" id="dividends">
                  {show(dividends)}
                </div>
              </div>
            )}
            <div className="result-row total">
              <div className="key">{paidOut ? "Total (balance, without the dividends paid out)" : "Total"}</div>
              <div className="value" id="total">
                {show(total)}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {schedule.length > 0 && (
        <section className="calc-extra embed-hide">
          <h2>Year-by-year growth</h2>
          <OverTimeChart
            title="Money paid in, interest earned and balance by year"
            labels={schedule.map((row) => String(row.year))}
            bars={[
              { label: "Total paid in", color: CHART_COLORS.invested, values: schedule.map((row) => row.totalPaidIn) },
              { label: "Total interest", color: CHART_COLORS.returns, values: schedule.map((row) => Math.max(0, row.totalInterest)) },
            ]}
            line={{ label: "Balance", color: CHART_COLORS.third, values: schedule.map((row) => row.balance) }}
            start={{ line: input.principal, bars: [input.principal, 0] }}
            period="Year"
            prefix={symbol}
          />
          <div className="table-scroll">
            <table className="data-table" id="schedule">
              <thead>
                <tr>
                  <th>Year</th>
                  <th className="num">Paid in</th>
                  <th className="num">{dividendPct > 0 && reinvest ? "Interest and dividends" : "Interest"}</th>
                  {paidOut && <th className="num">Dividends received</th>}
                  <th className="num">Balance</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((row) => (
                  <tr key={row.year}>
                    <td>{row.year}</td>
                    <td className="num">{f.money(row.paidIn, 2)}</td>
                    <td className="num">{f.money(row.interest, 2)}</td>
                    {paidOut && <td className="num">{f.money(row.dividends, 2)}</td>}
                    <td className="num">{f.money(row.balance, 2)}</td>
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
