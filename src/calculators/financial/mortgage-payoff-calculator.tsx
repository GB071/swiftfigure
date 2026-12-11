"use client";

import { useEffect, useState } from "react";
import { MoreOptions, SliderField } from "@/components/controls";
import { OverTimeChart } from "@/components/charts";
import { Notice } from "@/components/notice";
import { useFormat } from "@/lib/currency";
import { CHART_COLORS } from "@/lib/charts";
import { fmtMoneyIn, num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import { yearsMonths } from "@/formulas/mortgage";
import { monthsFrom, mortgageOverpayment, overpaymentProblem, type OverpaymentInput } from "@/formulas/mortgage-overpayment";

// US page: dollars only, no currency picker. The UK page
// (uk-mortgage-overpayment-calculator) runs on the same engine in pounds.
const USD = "$";

export default function Calculator() {
  const [balance, setBalance] = useState("250000");
  const [rate, setRate] = useState("6.5");
  const [years, setYears] = useState("25");
  const [extra, setExtra] = useState("200");
  const [lump, setLump] = useState("0");
  const [lumpMonth, setLumpMonth] = useState("12");
  useShareInputs({
    balance: { value: balance, set: setBalance },
    rate: { value: rate, set: setRate },
    years: { value: years, set: setYears },
    extra: { value: extra, set: setExtra },
    lump: { value: lump, set: setLump },
    month: { value: lumpMonth, set: setLumpMonth },
  });
  // Today's month for the payoff date; only known in the browser.
  const [now, setNow] = useState<{ year: number; month0: number } | null>(null);
  useEffect(() => {
    const d = new Date();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow({ year: d.getFullYear(), month0: d.getMonth() });
  }, []);

  const { locale, num: fnum } = useFormat();
  const money = (n: number, d = 2) => fmtMoneyIn(n, USD, "USD", d, locale);
  const span = (months: number) => {
    const t = yearsMonths(months);
    return `${t.years} yr ${t.months} mo`;
  };

  const input: OverpaymentInput = {
    balance: num(balance),
    ratePct: num(rate),
    years: num(years),
    extraMonthly: num(extra),
    lumpSum: num(lump),
    lumpMonth: num(lumpMonth),
  };
  const problem = overpaymentProblem(input);
  const r = problem ? null : mortgageOverpayment(input);
  const payoff = r && now ? monthsFrom(now.year, now.month0, r.months) : null;
  const payoffText = payoff ? new Date(payoff.year, payoff.month0, 1).toLocaleDateString(locale, { month: "long", year: "numeric" }) : null;
  const dash = "-";
  const maxMonth = Math.max(1, Math.round(num(years) * 12));

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <SliderField
            id="balance"
            label={
              <>
                Mortgage balance <span className="label-hint">what you still owe</span>
              </>
            }
            value={balance}
            onChange={setBalance}
            min={0}
            max={1000000}
            step={1000}
            inputMax={100000000}
            prefix={USD}
            bounds={["$0", "$1M"]}
          />
          <SliderField
            id="rate"
            label="Interest rate"
            value={rate}
            onChange={setRate}
            min={0}
            max={15}
            step={0.05}
            inputMax={30}
            suffix="%"
            bounds={["0%", "15%"]}
          />
          <SliderField
            id="years"
            label={
              <>
                Years left <span className="label-hint">on the mortgage</span>
              </>
            }
            value={years}
            onChange={setYears}
            min={1}
            max={40}
            step={1}
            inputMin={0}
            inputMax={50}
            bounds={["1", "40"]}
          />
          <SliderField
            id="extra"
            label={
              <>
                Extra payment <span className="label-hint">every month, toward principal</span>
              </>
            }
            value={extra}
            onChange={setExtra}
            min={0}
            max={3000}
            step={10}
            inputMax={10000000}
            prefix={USD}
            bounds={["$0", "$3K"]}
          />

          <MoreOptions changed={num(lump) !== 0 || lumpMonth !== "12"}>
            <SliderField
              id="lump"
              label={
                <>
                  One-time lump sum <span className="label-hint">a bonus, tax refund or inheritance</span>
                </>
              }
              value={lump}
              onChange={setLump}
              min={0}
              max={100000}
              step={500}
              inputMax={100000000}
              prefix={USD}
              bounds={["$0", "$100K"]}
            />
            <SliderField
              id="lump-month"
              label={
                <>
                  Pay the lump sum in month <span className="label-hint">1 = with your next payment</span>
                </>
              }
              value={lumpMonth}
              onChange={setLumpMonth}
              min={1}
              max={Math.min(maxMonth, 120)}
              step={1}
              inputMax={600}
              bounds={["1", String(Math.min(maxMonth, 120))]}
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
            <div className="label">Mortgage paid off in</div>
            <div className="value" id="payoff-time">
              {r ? span(r.months) : dash}
            </div>
          </div>
          <div className="result-breakdown">
            <div className="result-row">
              <div className="key">New payoff date</div>
              <div className="value" id="payoff-date">
                {r && payoffText ? payoffText : dash}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">Interest saved</div>
              <div className="value" id="interest-saved">
                {r ? money(r.interestSaved) : dash}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Time saved</div>
              <div className="value" id="time-saved">
                {r ? span(r.monthsSaved) : dash}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Monthly payment (principal and interest)</div>
              <div className="value" id="payment">
                {r ? money(r.payment) : dash}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Paying each month with the extra</div>
              <div className="value" id="monthly-total">
                {r ? money(r.payment + (input.extraMonthly ?? 0)) : dash}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Total interest, normal schedule</div>
              <div className="value" id="base-interest">
                {r ? money(r.baseInterest) : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Total interest, paying extra</div>
              <div className="value" id="new-interest">
                {r ? money(r.interest) : dash}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {r && (
        <section className="calc-extra">
          <h2>Balance by year, with and without extra payments</h2>
          <OverTimeChart
            title="Mortgage balance at the end of each year, paying extra compared with the normal schedule"
            labels={r.yearly.map((y) => String(y.year))}
            bars={[{ label: "Balance paying extra", color: CHART_COLORS.invested, values: r.yearly.map((y) => y.balance) }]}
            line={{ label: "Balance on the normal schedule", color: CHART_COLORS.third, values: r.yearly.map((y) => y.baseBalance) }}
            start={{ line: input.balance, bars: [input.balance] }}
            period="Year"
            prefix={USD}
          />
          <div className="table-scroll">
            <table className="data-table" id="year-table">
              <thead>
                <tr>
                  <th className="num">Year</th>
                  <th className="num">Interest paid</th>
                  <th className="num">Extra paid</th>
                  <th className="num">Balance paying extra</th>
                  <th className="num">Normal balance</th>
                </tr>
              </thead>
              <tbody>
                {r.yearly.map((y) => (
                  <tr key={y.year}>
                    <td className="num">{fnum(y.year)}</td>
                    <td className="num">{money(y.interest)}</td>
                    <td className="num">{money(y.overpaid)}</td>
                    <td className="num">{money(y.balance)}</td>
                    <td className="num">{money(y.baseBalance)}</td>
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
