"use client";

// 401(k) projection in dollars: the contribution limits are US rules.

import { useState } from "react";
import { Donut, OverTimeChart } from "@/components/charts";
import { SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useFormat } from "@/lib/currency";
import { fmtMoneyIn, num } from "@/lib/format";
import { CATCH_UP_50, CATCH_UP_60_63, DEFERRAL_LIMIT, LIMIT_YEAR, k401Problem, project401k } from "@/formulas/retirement-401k";

export default function Calculator() {
  const [currentAge, setCurrentAge] = useState("35");
  const [retireAge, setRetireAge] = useState("65");
  const [balance, setBalance] = useState("25000");
  const [salary, setSalary] = useState("75000");
  const [raise, setRaise] = useState("3");
  const [employee, setEmployee] = useState("8");
  const [match, setMatch] = useState("50");
  const [matchUpTo, setMatchUpTo] = useState("6");
  const [ret, setRet] = useState("7");

  const f = useFormat();
  const usd = (n: number) => fmtMoneyIn(n, "$", "USD", 2, f.locale);

  const input = {
    currentAge: num(currentAge),
    retireAge: num(retireAge),
    balance: num(balance),
    salary: num(salary),
    raisePct: num(raise),
    employeePct: num(employee),
    matchPct: num(match),
    matchUpToPct: num(matchUpTo),
    returnPct: num(ret),
  };
  const problem = k401Problem(input);
  const r = problem ? null : project401k(input);
  const anyCapped = r?.rows.some((row) => row.capped);
  // Chart: running totals that add up to each year's end balance
  // (starting balance + your contributions + employer's + growth).
  const cum = { you: 0, employer: 0, growth: 0 };
  const running = (r?.rows ?? []).map((row) => {
    cum.you += row.employee;
    cum.employer += row.employer;
    cum.growth += row.growth;
    return { ...cum };
  });
  const dash = "-";

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <SliderField id="current-age" label="Current age" value={currentAge} onChange={setCurrentAge} min={18} max={75} suffix="yrs" bounds={["18", "75"]} />
          <SliderField id="retire-age" label="Retirement age" value={retireAge} onChange={setRetireAge} min={40} max={80} suffix="yrs" bounds={["40", "80"]} />
          <SliderField
            id="balance"
            label="Current 401(k) balance"
            value={balance}
            onChange={setBalance}
            min={0}
            max={1000000}
            step={1000}
            inputMax={100000000}
            prefix="$"
            bounds={["$0", "$1M"]}
          />
          <SliderField
            id="salary"
            label="Annual salary"
            value={salary}
            onChange={setSalary}
            min={0}
            max={400000}
            step={1000}
            inputMax={100000000}
            prefix="$"
            bounds={["$0", "$400K"]}
          />
          <SliderField
            id="raise"
            label="Annual salary increase"
            value={raise}
            onChange={setRaise}
            min={0}
            max={10}
            step={0.1}
            inputMin={-20}
            inputMax={30}
            suffix="%"
            bounds={["0%", "10%"]}
          />
          <SliderField
            id="employee-pct"
            label={
              <>
                Your contribution <span className="label-hint">% of salary</span>
              </>
            }
            value={employee}
            onChange={setEmployee}
            min={0}
            max={50}
            step={0.5}
            inputMax={100}
            suffix="%"
            bounds={["0%", "50%"]}
          />
          <SliderField
            id="match-pct"
            label={
              <>
                Employer match <span className="label-hint">% of your contributions</span>
              </>
            }
            value={match}
            onChange={setMatch}
            min={0}
            max={200}
            step={5}
            suffix="%"
            bounds={["0%", "200%"]}
          />
          <SliderField
            id="match-up-to"
            label={
              <>
                Match applies up to <span className="label-hint">% of salary</span>
              </>
            }
            value={matchUpTo}
            onChange={setMatchUpTo}
            min={0}
            max={15}
            step={0.5}
            inputMax={100}
            suffix="%"
            bounds={["0%", "15%"]}
            hint="For example, 50% up to 6% means the employer adds 50 cents for every dollar you put in, on the first 6% of your salary."
          />
          <SliderField
            id="return"
            label="Expected annual return"
            value={ret}
            onChange={setRet}
            min={0}
            max={12}
            step={0.1}
            inputMin={-20}
            inputMax={30}
            suffix="%"
            bounds={["0%", "12%"]}
          />

          {problem && (
            <Notice tone="warning" id="problem">
              {problem}
            </Notice>
          )}
          {anyCapped && (
            <Notice tone="info" id="capped">
              In some years your contribution is capped at the {LIMIT_YEAR} limit: {fmtMoneyIn(DEFERRAL_LIMIT, "$", "USD", 0, f.locale)}, plus a
              catch-up of {fmtMoneyIn(CATCH_UP_50, "$", "USD", 0, f.locale)} from age 50 or{" "}
              {fmtMoneyIn(CATCH_UP_60_63, "$", "USD", 0, f.locale)} at ages 60 to 63. Limits are held at {LIMIT_YEAR} amounts.
            </Notice>
          )}
        </div>

        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">Balance at retirement</div>
            <div className="value" id="final-balance">
              {r ? usd(r.finalBalance) : dash}
            </div>
          </div>
          <Donut
            money={"$"}
            segments={[
              { value: r ? r.startBalance + r.totalEmployee : 0, color: CHART_COLORS.invested, label: "Your money" },
              { value: r ? r.totalEmployer : 0, color: CHART_COLORS.third, label: "Employer contributions" },
              { value: r ? Math.max(r.totalGrowth, 0) : 0, color: CHART_COLORS.returns, label: "Investment growth" },
            ]}
          />
          <div className="result-breakdown">
            <div className="result-row principal">
              <div className="key">Starting balance</div>
              <div className="value" id="start-balance">
                {r ? usd(r.startBalance) : dash}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">Your contributions</div>
              <div className="value" id="total-employee">
                {r ? usd(r.totalEmployee) : dash}
              </div>
            </div>
            <div className="result-row tax">
              <div className="key">Employer contributions</div>
              <div className="value" id="total-employer">
                {r ? usd(r.totalEmployer) : dash}
              </div>
            </div>
            <div className="result-row interest">
              <div className="key">Investment growth</div>
              <div className="value" id="total-growth">
                {r ? usd(r.totalGrowth) : dash}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {r && r.rows.length > 0 && (
        <section className="calc-extra">
          <h2>Year-by-year projection</h2>
          <OverTimeChart
            title="Your contributions, employer contributions and growth so far at the end of each year, and the balance"
            labels={r.rows.map((row) => String(row.year))}
            bars={[
              ...(r.startBalance > 0 ? [{ label: "Starting balance", color: "#A99BFA", values: r.rows.map(() => r.startBalance) }] : []),
              { label: "You paid in", color: CHART_COLORS.invested, values: running.map((c) => c.you) },
              { label: "Employer paid in", color: "#3b82f6", values: running.map((c) => c.employer) },
              { label: "Growth", color: CHART_COLORS.returns, values: running.map((c) => c.growth) },
            ]}
            line={{ label: "Balance", color: CHART_COLORS.third, values: r.rows.map((row) => row.endBalance) }}
            start={{ line: r.startBalance, bars: r.startBalance > 0 ? [r.startBalance, 0, 0, 0] : [0, 0, 0] }}
            period="Year"
            prefix="$"
          />
          <div className="table-scroll">
            <table className="data-table" id="schedule">
              <thead>
                <tr>
                  <th>Year</th>
                  <th className="num">Age</th>
                  <th className="num">Salary</th>
                  <th className="num">You</th>
                  <th className="num">Employer</th>
                  <th className="num">Growth</th>
                  <th className="num">End balance</th>
                </tr>
              </thead>
              <tbody>
                {r.rows.map((row) => (
                  <tr key={row.year}>
                    <td>{row.year}</td>
                    <td className="num">{row.age}</td>
                    <td className="num">{usd(row.salary)}</td>
                    <td className="num">
                      {usd(row.employee)}
                      {row.capped ? "*" : ""}
                    </td>
                    <td className="num">{usd(row.employer)}</td>
                    <td className="num">{usd(row.growth)}</td>
                    <td className="num">{usd(row.endBalance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="form-hint">
            Not adjusted for inflation. Contributions are paid monthly and the balance compounds monthly.
            {anyCapped && " * Capped at the contribution limit for that age."}
          </p>
        </section>
      )}
    </>
  );
}
