"use client";

import { useState } from "react";
import { OverTimeChart } from "@/components/charts";
import { MoreOptions, Select, SliderField, type Option } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useFormat } from "@/lib/currency";
import { fmtMoneyIn, num } from "@/lib/format";
import { flag, useShareInputs } from "@/lib/share-inputs";
import {
  INTEREST_CAP,
  INTEREST_PERIOD,
  PLAN_ORDER,
  PLANS,
  RPI,
  STUDENT_LOAN_TAX_YEAR,
  studentLoanProblem,
  studentLoanProjection,
  type LoanPlan,
  type StudentLoanInput,
} from "@/formulas/uk-student-loan";

// UK student loans are repaid in pounds: fixed GBP symbol, no currency picker.
const GBP = "£";
const PLAN_OPTIONS: Option[] = PLAN_ORDER.map((p) => ({ value: p, label: `${PLANS[p].label}: ${PLANS[p].who}` }));
const TOGGLE = { display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 14 } as const;

export default function Calculator() {
  const [plan, setPlan] = useState<LoanPlan>("plan2");
  const [balance, setBalance] = useState("45000");
  const [salary, setSalary] = useState("35000");
  const [growth, setGrowth] = useState("3");
  const [thrGrowth, setThrGrowth] = useState("0");
  const [since, setSince] = useState("0");
  const [ownRate, setOwnRate] = useState(false);
  const [rate, setRate] = useState("6");
  useShareInputs({
    plan: { value: plan, set: (v) => setPlan(v as LoanPlan), options: PLAN_ORDER },
    balance: { value: balance, set: setBalance },
    salary: { value: salary, set: setSalary },
    growth: { value: growth, set: setGrowth },
    thr: { value: thrGrowth, set: setThrGrowth },
    since: { value: since, set: setSince },
    own: flag(ownRate, setOwnRate),
    rate: { value: rate, set: setRate },
  });

  const { locale, num: fnum } = useFormat();
  const money = (n: number, d = 2) => fmtMoneyIn(n, GBP, "GBP", d, locale);
  const pct = (n: number) => `${fnum(n, 2)}%`;

  const rules = PLANS[plan];
  const input: StudentLoanInput = {
    plan,
    balance: num(balance),
    salary: num(salary),
    salaryGrowth: num(growth),
    thresholdGrowth: num(thrGrowth),
    yearsSince: num(since),
    customRate: ownRate ? num(rate) : null,
  };
  const problem = studentLoanProblem(input);
  const r = problem ? null : studentLoanProjection(input);
  const dash = "-";

  const clearText = (months: number) => {
    const y = Math.floor(months / 12);
    const m = months % 12;
    const ys = `${y} ${y === 1 ? "year" : "years"}`;
    return m ? `${ys} ${m} ${m === 1 ? "month" : "months"}` : ys;
  };

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <div className="form-group">
            <label className="form-label" htmlFor="plan">
              Repayment plan <span className="label-hint">shown on your Student Loans Company account</span>
            </label>
            <Select id="plan" value={plan} onChange={(v) => setPlan(v as LoanPlan)} options={PLAN_OPTIONS} ariaLabel="Repayment plan" searchable={false} />
          </div>
          <SliderField
            id="balance"
            label={
              <>
                What you owe now <span className="label-hint">loan balance</span>
              </>
            }
            value={balance}
            onChange={setBalance}
            min={0}
            max={150000}
            step={500}
            inputMax={10000000}
            prefix={GBP}
            bounds={["£0", "£150K"]}
          />
          <SliderField
            id="salary"
            label={
              <>
                Salary now <span className="label-hint">yearly, before tax</span>
              </>
            }
            value={salary}
            onChange={setSalary}
            min={0}
            max={150000}
            step={500}
            inputMax={100000000}
            prefix={GBP}
            bounds={["£0", "£150K"]}
          />

          <MoreOptions changed={num(growth) !== 3 || num(thrGrowth) !== 0 || num(since) !== 0 || ownRate}>
            <SliderField
              id="growth"
              label={
                <>
                  Yearly pay rise <span className="label-hint">your assumption</span>
                </>
              }
              value={growth}
              onChange={setGrowth}
              min={0}
              max={10}
              step={0.5}
              inputMin={-10}
              inputMax={20}
              suffix="%"
              bounds={["0%", "10%"]}
            />
            <SliderField
              id="thr"
              label={
                <>
                  Yearly rise in the repayment threshold <span className="label-hint">0 keeps today&apos;s threshold</span>
                </>
              }
              value={thrGrowth}
              onChange={setThrGrowth}
              min={0}
              max={10}
              step={0.5}
              suffix="%"
              bounds={["0%", "10%"]}
            />
            <SliderField
              id="since"
              label={
                <>
                  Years since you were first due to repay{" "}
                  <span className="label-hint">0 if you start this April</span>
                </>
              }
              value={since}
              onChange={setSince}
              min={0}
              max={rules.writeOffYears - 1}
              step={1}
              bounds={["0", String(rules.writeOffYears - 1)]}
            />
            <label style={TOGGLE}>
              <input type="checkbox" id="own-rate" checked={ownRate} onChange={(e) => setOwnRate(e.target.checked)} /> Use my own
              interest rate for every year
            </label>
            {ownRate && (
              <SliderField
                id="rate"
                label={
                  <>
                    Interest rate <span className="label-hint">per year</span>
                  </>
                }
                value={rate}
                onChange={setRate}
                min={0}
                max={10}
                step={0.05}
                inputMax={20}
                suffix="%"
                bounds={["0%", "10%"]}
              />
            )}
          </MoreOptions>

          <Notice tone="info" id="rates-note">
            {rules.label}: you repay {rules.repayRate}% of income over {money(rules.threshold, 0)} a year ({STUDENT_LOAN_TAX_YEAR}{" "}
            threshold).{" "}
            {rules.interest === null
              ? `Interest from ${INTEREST_PERIOD} runs from ${fnum(RPI, 1)}% to a ${fnum(INTEREST_CAP, 0)}% cap depending on income.`
              : `Interest from ${INTEREST_PERIOD} is ${fnum(rules.interest, 1)}%.`}{" "}
            Written off {rules.writeOffYears} years after the April you were first due to repay. Later years assume these rates stay the same.
          </Notice>

          {problem && (
            <Notice tone="warning" id="problem">
              {problem}
            </Notice>
          )}
        </div>

        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">Monthly repayment now</div>
            <div className="value" id="monthly-value">
              {r ? money(r.monthlyNow) : dash}
            </div>
          </div>
          <div className="result-breakdown">
            <div className="result-row">
              <div className="key">Interest rate this year</div>
              <div className="value" id="rate-value">
                {r ? pct(r.rateNow) : dash}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">{r && r.monthsToClear === null ? "Loan ends" : "Paid off in"}</div>
              <div className="value" id="clear-value">
                {r ? (r.monthsToClear === null ? `Written off after ${r.yearsLeft} ${r.yearsLeft === 1 ? "year" : "years"}` : clearText(r.monthsToClear)) : dash}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Total you repay</div>
              <div className="value" id="repaid-value">
                {r ? money(r.totalRepaid) : dash}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Total interest added</div>
              <div className="value" id="interest-value">
                {r ? money(r.totalInterest) : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Amount written off</div>
              <div className="value" id="written-off-value">
                {r ? money(r.writtenOff) : dash}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {r && r.rows.length > 0 && (
        <section className="calc-extra">
          <h2>Your loan year by year</h2>
          <OverTimeChart
            title="Student loan balance, repayments and interest by year"
            labels={r.rows.map((row) => String(row.year))}
            bars={[
              { label: "Repaid", color: CHART_COLORS.invested, values: r.rows.map((row) => row.repaid) },
              { label: "Interest added", color: CHART_COLORS.returns, values: r.rows.map((row) => row.interest) },
            ]}
            line={{ label: "Balance", color: CHART_COLORS.third, values: r.rows.map((row) => row.balance) }}
            start={{ line: input.balance }}
            period="Year"
            prefix={GBP}
          />
          <div className="table-scroll">
            <table className="data-table" id="year-table">
              <thead>
                <tr>
                  <th className="num">Year</th>
                  <th className="num">Salary</th>
                  <th className="num">Interest rate</th>
                  <th className="num">Repaid</th>
                  <th className="num">Interest added</th>
                  <th className="num">Balance at year end</th>
                </tr>
              </thead>
              <tbody>
                {r.rows.map((row) => (
                  <tr key={row.year}>
                    <td className="num">{row.year}</td>
                    <td className="num">{money(row.salary, 0)}</td>
                    <td className="num">{pct(row.rate)}</td>
                    <td className="num">{money(row.repaid)}</td>
                    <td className="num">{money(row.interest)}</td>
                    <td className="num">{money(row.balance)}</td>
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
