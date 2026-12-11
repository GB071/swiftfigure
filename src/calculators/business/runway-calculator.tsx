"use client";

import { useEffect, useState } from "react";
import { OverTimeChart } from "@/components/charts";
import { CurrencyPicker, Money, MoreOptions, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { useCurrency, useFormat } from "@/lib/currency";
import { CHART_COLORS } from "@/lib/charts";
import { num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import {
  MAX_MONTHS,
  groupPeriods,
  horizonMonths,
  runOutDate,
  runway,
  runwayProblem,
  yearsAndMonths,
  type RunwayInput,
} from "@/formulas/runway";

const PROFIT_COLOR = "#8fd9c2";

export default function Calculator() {
  const [cash, setCash] = useState("500000");
  const [expenses, setExpenses] = useState("60000");
  const [revenue, setRevenue] = useState("25000");
  const [revGrowth, setRevGrowth] = useState("0");
  const [expGrowth, setExpGrowth] = useState("0");
  useShareInputs({
    cash: { value: cash, set: setCash },
    expenses: { value: expenses, set: setExpenses },
    revenue: { value: revenue, set: setRevenue },
    revgrowth: { value: revGrowth, set: setRevGrowth },
    expgrowth: { value: expGrowth, set: setExpGrowth },
  });
  // Today is read after hydration, so the pre-rendered page does not depend
  // on the build date.
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setToday(new Date());
  }, []);
  const f = useFormat();
  const { symbol } = useCurrency();

  const input: RunwayInput = {
    cash: num(cash),
    monthlyExpenses: num(expenses),
    monthlyRevenue: num(revenue),
    revenueGrowth: num(revGrowth),
    expenseGrowth: num(expGrowth),
  };
  const problem = runwayProblem(input);
  const r = runway(input);
  const dash = <>-</>;
  const burning = r.netBurn > 0;

  const ym = r.runwayMonths !== null ? yearsAndMonths(r.runwayMonths) : null;
  const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
  const ymText = ym ? [ym.years ? plural(ym.years, "year") : "", ym.months || !ym.years ? plural(ym.months, "month") : ""].filter(Boolean).join(" ") : "";
  const runOut = today && r.runwayMonths !== null ? runOutDate(today, r.runwayMonths) : null;
  const monthYear = (d: Date) => d.toLocaleDateString(f.locale, { month: "long", year: "numeric" });

  let headline: React.ReactNode;
  if (problem) headline = dash;
  else if (r.status === "runs-out") headline = `${f.num(r.runwayMonths!, 1)} months`;
  else if (r.status === "beyond") headline = `Over ${MAX_MONTHS} months`;
  else headline = r.status === "profitable" ? "Cash grows" : "Cash lasts";

  const { by, periods } = groupPeriods(r.months.slice(0, horizonMonths(r)));
  const periodName = (p: { from: number; to: number }) => (p.from === p.to ? `Month ${p.from}` : `Months ${p.from}-${p.to}`);

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <CurrencyPicker />
          <SliderField
            id="cash"
            label={
              <>
                Cash in the bank <span className="label-hint">what the business has now</span>
              </>
            }
            value={cash}
            onChange={setCash}
            min={0}
            max={5000000}
            step={1000}
            inputMax={100000000000}
            prefix="currency"
            bounds={["0", "5M"]}
          />
          <SliderField
            id="expenses"
            label={
              <>
                Monthly expenses <span className="label-hint">salaries, rent, software, everything you pay out</span>
              </>
            }
            value={expenses}
            onChange={setExpenses}
            min={0}
            max={500000}
            step={500}
            inputMax={10000000000}
            prefix="currency"
            bounds={["0", "500K"]}
          />
          <SliderField
            id="revenue"
            label={
              <>
                Monthly revenue <span className="label-hint">money coming in from customers</span>
              </>
            }
            value={revenue}
            onChange={setRevenue}
            min={0}
            max={500000}
            step={500}
            inputMax={10000000000}
            prefix="currency"
            bounds={["0", "500K"]}
          />

          <MoreOptions changed={num(revGrowth) !== 0 || num(expGrowth) !== 0}>
            <SliderField
              id="revgrowth"
              label={
                <>
                  Revenue growth <span className="label-hint">% per month</span>
                </>
              }
              value={revGrowth}
              onChange={setRevGrowth}
              min={-20}
              max={50}
              step={0.5}
              inputMin={-50}
              inputMax={100}
              suffix="%"
              bounds={["-20%", "50%"]}
            />
            <SliderField
              id="expgrowth"
              label={
                <>
                  Expense growth <span className="label-hint">% per month, for hiring and rising costs</span>
                </>
              }
              value={expGrowth}
              onChange={setExpGrowth}
              min={-20}
              max={20}
              step={0.5}
              inputMin={-50}
              inputMax={100}
              suffix="%"
              bounds={["-20%", "20%"]}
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
            <div className="label">Cash runway</div>
            <div className="value" id="runway">
              {headline}
            </div>
          </div>
          <div className="result-breakdown">
            <div className="result-row">
              <div className="key">Gross burn (monthly expenses)</div>
              <div className="value" id="gross-burn">
                {problem ? dash : <Money value={r.grossBurn} decimals={2} />}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">{burning || problem ? "Net burn per month" : "Net cash gain per month"}</div>
              <div className="value" id="net-burn">
                {problem ? dash : <Money value={Math.abs(r.netBurn)} decimals={2} />}
              </div>
            </div>
            {!problem && r.status === "runs-out" && (
              <>
                <div className="result-row">
                  <div className="key">Runway in years and months</div>
                  <div className="value" id="runway-ym">
                    {ymText}
                  </div>
                </div>
                <div className="result-row total">
                  <div className="key">Cash runs out around</div>
                  <div className="value" id="run-out">
                    {runOut ? monthYear(runOut) : dash}
                  </div>
                </div>
              </>
            )}
            {!problem && r.breakEvenMonth !== null && (
              <div className="result-row">
                <div className="key">{r.status === "runs-out" ? "Revenue would overtake expenses in" : "Revenue overtakes expenses in"}</div>
                <div className="value" id="break-even">
                  Month {r.breakEvenMonth}
                </div>
              </div>
            )}
            {!problem && r.status !== "runs-out" && r.lowest.month > 0 && (
              <div className="result-row total">
                <div className="key">Lowest cash balance (month {r.lowest.month})</div>
                <div className="value" id="lowest">
                  <Money value={r.lowest.cash} decimals={2} />
                </div>
              </div>
            )}
          </div>
          {!problem && r.status === "profitable" && (
            <Notice tone="info" id="status-note">
              Revenue covers your expenses, so cash in the bank grows each month at these figures.
            </Notice>
          )}
          {!problem && r.status === "breaks-even" && (
            <Notice tone="info" id="status-note">
              At these growth rates revenue catches up with expenses before the cash runs out.
            </Notice>
          )}
          {!problem && r.status === "beyond" && (
            <Notice tone="info" id="status-note">
              You are still burning cash after {MAX_MONTHS} months (10 years), but the cash has not run out yet.
            </Notice>
          )}
          {!problem && r.status === "runs-out" && r.breakEvenMonth !== null && (
            <Notice tone="warning" id="status-note">
              Cash runs out before revenue catches up. You would need about{" "}
              <Money value={r.shortfallToBreakEven ?? 0} decimals={0} /> more to reach month {r.breakEvenMonth}.
            </Notice>
          )}
        </aside>
      </div>

      {!problem && periods.length > 0 && (
        <section className="calc-extra">
          <h2>Cash in the bank {by === "month" ? "month by month" : "quarter by quarter"}</h2>
          <OverTimeChart
            title={`Cash balance by ${by}, with expenses split into the part revenue covers and net burn`}
            labels={periods.map((p) => p.label)}
            bars={[
              { label: "Expenses covered by revenue", color: CHART_COLORS.returns, values: periods.map((p) => Math.min(p.revenue, p.expenses)) },
              { label: "Net burn", color: CHART_COLORS.third, values: periods.map((p) => Math.max(0, -p.netCashFlow)) },
              { label: "Profit", color: PROFIT_COLOR, values: periods.map((p) => Math.max(0, p.netCashFlow)) },
            ]}
            line={{ label: "Cash in the bank", color: CHART_COLORS.invested, values: periods.map((p) => p.cashEnd) }}
            period={by === "month" ? "Month" : "Quarter"}
            prefix={symbol}
          />
          <div className="table-scroll">
            <table className="data-table" id="runway-table">
              <thead>
                <tr>
                  <th>{by === "month" ? "Month" : "Quarter"}</th>
                  <th className="num">Revenue</th>
                  <th className="num">Expenses</th>
                  <th className="num">Net cash flow</th>
                  <th className="num">Cash at end</th>
                </tr>
              </thead>
              <tbody>
                {periods.map((p) => (
                  <tr key={p.label}>
                    <td>{periodName(p)}</td>
                    <td className="num">{f.money(p.revenue, 2)}</td>
                    <td className="num">{f.money(p.expenses, 2)}</td>
                    <td className="num">{f.money(p.netCashFlow, 2)}</td>
                    <td className="num">{f.money(p.cashEnd, 2)}</td>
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
