"use client";

import { useState } from "react";
import { Donut, OverTimeChart } from "@/components/charts";
import { CurrencyPicker, ModeTabs, Money, SliderField, MoreOptions } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useCurrency, useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import {
  cardProblem,
  monthlyInterest,
  payoffFixed,
  payoffInMonths,
  payoffMinimum,
  requiredPayment,
  yearlySummary,
} from "@/formulas/credit-card";

type Mode = "payment" | "months";

const TOGGLE = { display: "inline-flex", alignItems: "center", gap: 6, margin: "10px 0 6px" } as const;

function duration(months: number) {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} ${y === 1 ? "year" : "years"}`);
  if (m || !y) parts.push(`${m} ${m === 1 ? "month" : "months"}`);
  return parts.join(" ");
}

export default function Calculator() {
  const [mode, setMode] = useState<Mode>("payment");
  const [balance, setBalance] = useState("5000");
  const [apr, setApr] = useState("22");
  const [payment, setPayment] = useState("200");
  const [months, setMonths] = useState("24");
  const [minPct, setMinPct] = useState("3");
  const [minFloor, setMinFloor] = useState("25");
  const [monthly, setMonthly] = useState(false);
  const f = useFormat();
  const { symbol } = useCurrency();

  const B = num(balance);
  const APR = num(apr);
  const N = Math.round(num(months));
  let problem = cardProblem(B, APR);
  if (!problem && mode === "months" && (N < 1 || N > 600)) problem = "Choose a payoff time from 1 to 600 months.";

  const pay = problem ? 0 : mode === "payment" ? num(payment) : requiredPayment(B, APR, N);
  // Pay-off-by mode uses the exact closed-form schedule for N equal payments.
  const plan = problem ? null : mode === "payment" ? payoffFixed(B, APR, pay) : payoffInMonths(B, APR, N);
  const firstInterest = problem ? 0 : monthlyInterest(B, APR);
  const minimum = problem ? null : payoffMinimum(B, APR, num(minPct), num(minFloor));
  const ok = plan?.paysOff ? plan : null;
  const years = ok ? yearlySummary(ok.rows) : [];
  // Chart by month for payoffs of two years or less, otherwise by year.
  const byMonth = !!ok && ok.rows.length <= 24;
  const chart = byMonth
    ? (ok?.rows ?? []).map((row) => ({ label: String(row.month), principal: row.payment - row.interest, interest: row.interest, balance: Math.max(0, row.balance) }))
    : years.map((row) => ({ label: String(row.year), principal: row.paid - row.interest, interest: row.interest, balance: Math.max(0, row.balance) }));
  const dash = <>-</>;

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
              { value: "payment", label: "I can pay a fixed amount" },
              { value: "months", label: "Pay off by a date" },
            ]}
          />
          <SliderField
            id="balance"
            label={
              <>
                Card balance
              </>
            }
            value={balance}
            onChange={setBalance}
            min={0}
            max={30000}
            step={50}
            inputMax={10000000}
            prefix="currency"
            bounds={["0", "30K"]}
          />
          <SliderField
            id="apr"
            label={
              <>
                APR <span className="label-hint">% per year</span>
              </>
            }
            value={apr}
            onChange={setApr}
            min={0}
            max={40}
            step={0.1}
            inputMax={100}
            suffix="%"
            bounds={["0%", "40%"]}
          />
          {mode === "payment" ? (
            <SliderField
              id="payment"
              label={
                <>
                  Monthly payment
                </>
              }
              value={payment}
              onChange={setPayment}
              min={0}
              max={2000}
              step={5}
              inputMax={10000000}
              prefix="currency"
              bounds={["0", "2K"]}
            />
          ) : (
            <SliderField
              id="months"
              label={
                <>
                  Pay off in <span className="label-hint">months</span>
                </>
              }
              value={months}
              onChange={setMonths}
              min={1}
              max={120}
              step={1}
              inputMax={600}
              suffix="Mo"
              bounds={["1", "120"]}
            />
          )}

          <MoreOptions changed={num(minPct) !== 3 || num(minFloor) !== 25}>
            <p className="form-hint" style={{ marginTop: 0 }}>Your card&apos;s minimum payment rule, used for the comparison with paying only the minimum.</p>
            <SliderField
              id="min-pct"
              label={
                <>
                  Minimum payment <span className="label-hint">% of the balance</span>
                </>
              }
              value={minPct}
              onChange={setMinPct}
              min={0}
              max={10}
              step={0.5}
              inputMax={100}
              suffix="%"
              bounds={["0%", "10%"]}
            />
            <SliderField
              id="min-floor"
              label={
                <>
                  Minimum payment floor
                </>
              }
              value={minFloor}
              onChange={setMinFloor}
              min={0}
              max={100}
              step={1}
              inputMax={100000}
              prefix="currency"
              bounds={["0", "100"]}
              hint="Each issuer sets its own rule. Check your statement for yours."
            />
          </MoreOptions>

          {problem && (
            <Notice tone="warning" id="problem">
              {problem}
            </Notice>
          )}
          {plan && !plan.paysOff && pay <= 0 && (
            <Notice tone="warning" id="never">
              Enter a monthly payment above zero.
            </Notice>
          )}
          {plan && !plan.paysOff && pay > firstInterest && (
            <Notice tone="warning" id="never">
              At <Money value={pay} decimals={2} /> a month the balance would take more than 100 years to clear. Pay more each month.
            </Notice>
          )}
          {plan && !plan.paysOff && pay > 0 && pay <= firstInterest && (
            <Notice tone="warning" id="never">
              A payment of <Money value={pay} decimals={2} /> does not cover the first month&apos;s interest of{" "}
              <Money value={firstInterest} decimals={2} />, so the balance would never go down. Pay more than that each month.
            </Notice>
          )}
        </div>

        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">{mode === "payment" ? "Time to pay off" : "Monthly payment needed"}</div>
            <div className="value" id="headline">
              {mode === "payment" ? (ok ? duration(ok.months) : dash) : ok ? <Money value={pay} decimals={2} /> : dash}
            </div>
          </div>
          <Donut
            money={true}
            segments={[
              { value: ok ? B : 0, color: CHART_COLORS.invested, label: "Balance" },
              { value: ok ? ok.totalInterest : 0, color: CHART_COLORS.returns, label: "Total interest" },
            ]}
          />
          <div className="result-breakdown">
            <div className="result-row principal">
              <div className="key">Balance</div>
              <div className="value" id="balance-value">
                {problem ? dash : <Money value={B} decimals={2} />}
              </div>
            </div>
            <div className="result-row interest">
              <div className="key">Total interest</div>
              <div className="value" id="interest-value">
                {ok ? <Money value={ok.totalInterest} decimals={2} /> : dash}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Payments</div>
              <div className="value" id="months-value">
                {ok ? `${ok.months}` : "-"}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Final payment</div>
              <div className="value" id="last-value">
                {ok ? <Money value={ok.lastPayment} decimals={2} /> : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Total paid</div>
              <div className="value" id="total-value">
                {ok ? <Money value={ok.totalPaid} decimals={2} /> : dash}
              </div>
            </div>
          </div>
          {minimum && (
            <div className="result-breakdown" style={{ marginTop: 12 }} id="minimum">
              <div className="result-row">
                <div className="key">Minimum payments only</div>
                <div className="value" id="min-time">
                  {minimum.paysOff ? duration(minimum.months) : "Never paid off"}
                </div>
              </div>
              <div className="result-row">
                <div className="key">Interest at the minimum</div>
                <div className="value" id="min-interest">
                  {minimum.paysOff ? <Money value={minimum.totalInterest} decimals={2} /> : dash}
                </div>
              </div>
              {ok && minimum.paysOff && (
                <div className="result-row total">
                  <div className="key">Your plan saves</div>
                  <div className="value" id="saved-value">
                    <Money value={minimum.totalInterest - ok.totalInterest} decimals={2} />
                  </div>
                </div>
              )}
            </div>
          )}
        </aside>
      </div>

      {ok && (
        <section className="calc-extra">
          <h2>Payoff schedule</h2>
          <OverTimeChart
            title={`Principal and interest paid each ${byMonth ? "month" : "year"}, and the balance left`}
            labels={chart.map((c) => c.label)}
            bars={[
              { label: "Principal paid", color: CHART_COLORS.invested, values: chart.map((c) => c.principal) },
              { label: "Interest paid", color: CHART_COLORS.returns, values: chart.map((c) => c.interest) },
            ]}
            line={{ label: "Balance left", color: CHART_COLORS.third, values: chart.map((c) => c.balance) }}
            start={{ line: B }}
            period={byMonth ? "Month" : "Year"}
            prefix={symbol}
          />
          <label style={TOGGLE}>
            <input type="checkbox" id="show-monthly" checked={monthly} onChange={(e) => setMonthly(e.target.checked)} /> Show every month
          </label>
          <div className="table-scroll">
            <table className="data-table" id="schedule">
              <thead>
                <tr>
                  <th>{monthly ? "Month" : "Year"}</th>
                  <th className="num">Paid</th>
                  <th className="num">Interest</th>
                  <th className="num">Balance left</th>
                </tr>
              </thead>
              <tbody>
                {monthly
                  ? ok.rows.map((row) => (
                      <tr key={row.month}>
                        <td>{row.month}</td>
                        <td className="num">{f.money(row.payment, 2)}</td>
                        <td className="num">{f.money(row.interest, 2)}</td>
                        <td className="num">{f.money(Math.max(0, row.balance), 2)}</td>
                      </tr>
                    ))
                  : years.map((row) => (
                      <tr key={row.year}>
                        <td>{row.year}</td>
                        <td className="num">{f.money(row.paid, 2)}</td>
                        <td className="num">{f.money(row.interest, 2)}</td>
                        <td className="num">{f.money(Math.max(0, row.balance), 2)}</td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>
          <p className="form-hint">Interest is worked out as APR / 12 on the balance each month. Real cards use the average daily balance, so your statement will differ slightly.</p>
        </section>
      )}
    </>
  );
}
