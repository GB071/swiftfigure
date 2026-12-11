"use client";

import { useEffect, useState, type ReactNode } from "react";
import { OverTimeChart } from "@/components/charts";
import { CurrencyPicker, CurrencySymbol, Money, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useCurrency, useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import {
  DEBTS_PATTERN,
  MAX_DEBTS,
  compareStrategies,
  debtProblem,
  decodeDebts,
  encodeDebts,
  firstMonthInterest,
  payoffDuration,
  startingBalance,
  totalMinimums,
  yearlySummary,
  type Debt,
  type DebtRow,
  type StrategyResult,
} from "@/formulas/debt-payoff";

// Example debts, labelled as examples on the page.
const EXAMPLE: DebtRow[] = [
  { name: "Credit card", balance: "7500", rate: "22.9", minimum: "225" },
  { name: "Car loan", balance: "14000", rate: "7.5", minimum: "320" },
  { name: "Personal loan", balance: "3000", rate: "9.9", minimum: "110" },
];

export default function Calculator() {
  const [rows, setRows] = useState<DebtRow[]>(EXAMPLE);
  const [extra, setExtra] = useState("200");
  useShareInputs({
    debts: {
      value: encodeDebts(rows),
      set: (v) => {
        const r = decodeDebts(v);
        if (r) setRows(r);
      },
      pattern: DEBTS_PATTERN,
    },
    extra: { value: extra, set: setExtra },
  });
  const f = useFormat();
  const { symbol } = useCurrency();
  // Today's month, read in the browser after hydration (not at build time).
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setToday(new Date());
  }, []);

  const debts: Debt[] = rows.map((r, i) => ({
    name: r.name.trim() || `Debt ${i + 1}`,
    balance: num(r.balance),
    ratePct: num(r.rate),
    minimum: num(r.minimum),
  }));
  const extraPay = num(extra);
  const invalid = debtProblem(debts, extraPay);
  const c = invalid ? null : compareStrategies(debts, extraPay);
  const budget = totalMinimums(debts) + extraPay;
  const never = !!c && (!c.snowball.paysOff || !c.avalanche.paysOff);
  const ok = c && !never ? c : null;
  const dash = <>-</>;

  const update = (i: number, next: Partial<DebtRow>) => setRows((all) => all.map((row, k) => (k === i ? { ...row, ...next } : row)));
  const freeDate = (months: number) =>
    today ? new Date(today.getFullYear(), today.getMonth() + months, 1).toLocaleDateString(f.locale, { month: "long", year: "numeric" }) : "";
  const time = (r: StrategyResult) => (
    <>
      {payoffDuration(r.months)}
      {today && <span className="label-hint"> ({freeDate(r.months)})</span>}
    </>
  );

  // Chart and table: total balance at the end of each year, both strategies.
  const snowYears = ok ? yearlySummary(ok.snowball.rows) : [];
  const avaYears = ok ? yearlySummary(ok.avalanche.rows) : [];
  const nYears = Math.max(snowYears.length, avaYears.length);
  const yearIdx = Array.from({ length: nYears }, (_, k) => k);
  const start = startingBalance(debts);
  const at = (ys: typeof snowYears, k: number) => ys[k] ?? { year: k + 1, interest: 0, paid: 0, balance: 0 };

  let saveLabel = "Avalanche saves you";
  let saveValue: ReactNode = dash;
  if (ok) {
    if (ok.tie) {
      saveLabel = "Avalanche vs snowball";
      saveValue = "Same cost";
    } else if (ok.interestSaved > 0) {
      saveValue = <Money value={ok.interestSaved} decimals={2} />;
    } else {
      saveLabel = "Snowball saves you";
      saveValue = <Money value={-ok.interestSaved} decimals={2} />;
    }
  }

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <CurrencyPicker />
          <Notice tone="info" id="example-note">
            The three debts below are examples. Replace them with your own balances, interest rates and minimum payments.
          </Notice>

          {rows.map((row, i) => (
            <fieldset className="sqft-row" key={i}>
              <div className="sqft-row-head">
                <legend className="form-label">Debt {i + 1}</legend>
                {rows.length > 1 && (
                  <button type="button" className="sqft-remove" onClick={() => setRows((all) => all.filter((_, k) => k !== i))} aria-label={`Remove debt ${i + 1}`}>
                    Remove
                  </button>
                )}
              </div>
              <label className="sqft-dim">
                <span className="sqft-dim-label">Name</span>
                <span className="input-wrap">
                  <input type="text" id={`debt-name-${i}`} maxLength={40} placeholder={`Debt ${i + 1}`} value={row.name} onChange={(e) => update(i, { name: e.target.value })} />
                </span>
              </label>
              <div className="sqft-dims">
                <label className="sqft-dim">
                  <span className="sqft-dim-label">Balance</span>
                  <span className="input-wrap">
                    <span className="prefix">
                      <CurrencySymbol />
                    </span>
                    <input type="number" id={`debt-balance-${i}`} min={0} step="any" value={row.balance} onChange={(e) => update(i, { balance: e.target.value })} />
                  </span>
                </label>
                <label className="sqft-dim">
                  <span className="sqft-dim-label">Interest rate</span>
                  <span className="input-wrap">
                    <input type="number" id={`debt-rate-${i}`} min={0} max={100} step="any" value={row.rate} onChange={(e) => update(i, { rate: e.target.value })} />
                    <span className="suffix">%</span>
                  </span>
                </label>
                <label className="sqft-dim">
                  <span className="sqft-dim-label">Minimum payment</span>
                  <span className="input-wrap">
                    <span className="prefix">
                      <CurrencySymbol />
                    </span>
                    <input type="number" id={`debt-min-${i}`} min={0} step="any" value={row.minimum} onChange={(e) => update(i, { minimum: e.target.value })} />
                  </span>
                </label>
              </div>
            </fieldset>
          ))}

          {rows.length < MAX_DEBTS && (
            <button
              type="button"
              className="btn btn-secondary btn-sm sqft-add"
              id="add-debt"
              onClick={() => setRows((all) => [...all, { name: "", balance: "", rate: "", minimum: "" }])}
            >
              + Add another debt
            </button>
          )}

          <SliderField
            id="extra"
            label={
              <>
                Extra payment <span className="label-hint">per month, on top of the minimums</span>
              </>
            }
            value={extra}
            onChange={setExtra}
            min={0}
            max={2000}
            step={10}
            inputMax={10000000}
            prefix="currency"
            bounds={["0", "2K"]}
          />

          {invalid && (
            <Notice tone="warning" id="problem">
              {invalid}
            </Notice>
          )}
          {never && (
            <Notice tone="warning" id="problem">
              {budget <= firstMonthInterest(debts) ? (
                <>
                  Paying <Money value={budget} decimals={2} /> a month does not cover the first month&apos;s interest of{" "}
                  <Money value={firstMonthInterest(debts)} decimals={2} />, so these debts would never be paid off. Raise the extra payment.
                </>
              ) : (
                <>
                  At <Money value={budget} decimals={2} /> a month these debts would not be paid off in 100 years, because the payments do not keep up with
                  the interest. Raise the extra payment.
                </>
              )}
            </Notice>
          )}
        </div>

        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">{saveLabel}</div>
            <div className="value" id="saved-value">
              {saveValue}
            </div>
          </div>
          <div className="result-breakdown">
            <div className="result-row principal">
              <div className="key">Avalanche: debt-free in</div>
              <div className="value" id="avalanche-time">
                {ok ? time(ok.avalanche) : dash}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">Avalanche: total interest</div>
              <div className="value" id="avalanche-interest">
                {ok ? <Money value={ok.avalanche.totalInterest} decimals={2} /> : dash}
              </div>
            </div>
            <div className="result-row interest">
              <div className="key">Snowball: debt-free in</div>
              <div className="value" id="snowball-time">
                {ok ? time(ok.snowball) : dash}
              </div>
            </div>
            <div className="result-row interest">
              <div className="key">Snowball: total interest</div>
              <div className="value" id="snowball-interest">
                {ok ? <Money value={ok.snowball.totalInterest} decimals={2} /> : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">You pay each month</div>
              <div className="value" id="budget-value">
                {invalid ? dash : <Money value={budget} decimals={2} />}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {ok && (
        <section className="calc-extra">
          <h2>Payoff order</h2>
          <div className="table-scroll">
            <table className="data-table" id="order-table">
              <thead>
                <tr>
                  <th className="num">#</th>
                  <th>Snowball (smallest balance first)</th>
                  <th>Avalanche (highest rate first)</th>
                </tr>
              </thead>
              <tbody>
                {ok.snowball.order.map((s, k) => {
                  const a = ok.avalanche.order[k];
                  return (
                    <tr key={k}>
                      <td className="num">{k + 1}</td>
                      <td>
                        {s.name}, paid off in month {s.month}
                      </td>
                      <td>{a ? `${a.name}, paid off in month ${a.month}` : ""}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <h2>Total balance by year</h2>
          <OverTimeChart
            title="Total debt balance at the end of each year, avalanche bars and snowball line"
            labels={["Now", ...yearIdx.map((k) => String(k + 1))]}
            bars={[{ label: "Avalanche balance", color: CHART_COLORS.invested, values: [start, ...yearIdx.map((k) => at(avaYears, k).balance)] }]}
            line={{ label: "Snowball balance", color: CHART_COLORS.third, values: [start, ...yearIdx.map((k) => at(snowYears, k).balance)] }}
            period="Year"
            prefix={symbol}
          />
          <div className="table-scroll">
            <table className="data-table" id="year-table">
              <thead>
                <tr>
                  <th>Year</th>
                  <th className="num">Snowball interest</th>
                  <th className="num">Snowball balance</th>
                  <th className="num">Avalanche interest</th>
                  <th className="num">Avalanche balance</th>
                </tr>
              </thead>
              <tbody>
                {yearIdx.map((k) => (
                  <tr key={k}>
                    <td>{k + 1}</td>
                    <td className="num">{f.money(at(snowYears, k).interest, 2)}</td>
                    <td className="num">{f.money(at(snowYears, k).balance, 2)}</td>
                    <td className="num">{f.money(at(avaYears, k).interest, 2)}</td>
                    <td className="num">{f.money(at(avaYears, k).balance, 2)}</td>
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
