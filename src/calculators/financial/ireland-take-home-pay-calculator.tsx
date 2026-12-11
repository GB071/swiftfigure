"use client";

import { useState } from "react";
import { Donut } from "@/components/charts";
import { Facts } from "@/components/facts";
import { MoreOptions, Select, SliderField, type Option } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useFormat } from "@/lib/currency";
import { fmtMoneyIn, num } from "@/lib/format";
import { AGE_LABELS, STATUS_LABELS, TAX_YEAR_LABEL, ieProblem, ieTakeHome, type AgeBand, type Status } from "@/formulas/ie-tax";
import { useShareInputs } from "@/lib/share-inputs";

// Irish tax rules only apply in euros, so this page uses a fixed euro symbol
// instead of the site-wide currency picker.
const EUR = "€";

const STATUSES: Option[] = (Object.keys(STATUS_LABELS) as Status[]).map((s) => ({ value: s, label: STATUS_LABELS[s] }));
const AGES: Option[] = (Object.keys(AGE_LABELS) as AgeBand[]).map((a) => ({ value: a, label: AGE_LABELS[a] }));
const TABLE_SALARIES = [25000, 35000, 45000, 55000, 75000, 100000];

export default function Calculator() {
  const [salary, setSalary] = useState("45000");
  const [status, setStatus] = useState<Status>("single");
  const [partner, setPartner] = useState("30000");
  const [pension, setPension] = useState("0");
  const [age, setAge] = useState<AgeBand>("30");
  useShareInputs({
    salary: { value: salary, set: setSalary },
    status: { value: status, set: (v) => setStatus(v as Status), options: STATUSES.map((o) => o.value) },
    partner: { value: partner, set: setPartner },
    pension: { value: pension, set: setPension },
    age: { value: age, set: (v) => setAge(v as AgeBand), options: AGES.map((o) => o.value) },
  });

  const { locale, num: fnum } = useFormat();
  const money = (n: number, d = 0) => fmtMoneyIn(n, EUR, "EUR", d, locale);
  const pct = (n: number) => {
    const v = +n.toFixed(1);
    return `${fnum(v, v % 1 ? 1 : 0)}%`;
  };

  const two = status === "married2";
  const problem = ieProblem(num(salary), num(partner), status, num(pension));
  const input = { status, gross: num(salary), partnerGross: two ? num(partner) : 0, pensionPct: num(pension), age };
  const r = problem ? null : ieTakeHome(input);
  const dash = "-";

  const lines: { key: string; label: string; value: number; show: boolean }[] = r
    ? [
        { key: "gross", label: two ? "Gross pay (both)" : "Gross pay", value: r.gross, show: true },
        { key: "pension", label: "Pension", value: r.pension, show: r.pension > 0 },
        { key: "tax", label: "Income tax", value: r.incomeTax, show: true },
        { key: "usc", label: "USC", value: r.usc, show: true },
        { key: "prsi", label: "PRSI", value: r.prsi, show: true },
        { key: "net", label: "Take-home pay", value: r.takeHome, show: true },
      ]
    : [];

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <SliderField
            id="salary"
            label={two ? "Your yearly salary (before tax)" : "Yearly salary (before tax)"}
            value={salary}
            onChange={setSalary}
            min={0}
            max={200000}
            step={500}
            inputMax={100000000}
            prefix={EUR}
            bounds={["€0", "€200K"]}
          />

          <div className="form-group">
            <label className="form-label" htmlFor="status">
              Tax status
            </label>
            <Select id="status" value={status} onChange={(v) => setStatus(v as Status)} options={STATUSES} ariaLabel="Tax status" searchable={false} />
            <div className="form-hint">Married couples and civil partners here are taxed together (joint assessment).</div>
          </div>

          {two && (
            <SliderField
              id="partner"
              label="Partner's yearly salary"
              value={partner}
              onChange={setPartner}
              min={0}
              max={200000}
              step={500}
              inputMax={100000000}
              prefix={EUR}
              bounds={["€0", "€200K"]}
            />
          )}

          <MoreOptions changed={num(pension) !== 0 || age !== "30"}>
            <SliderField
              id="pension"
              label={
                <>
                  Pension contribution <span className="label-hint">% of {two ? "each salary" : "salary"}</span>
                </>
              }
              value={pension}
              onChange={setPension}
              min={0}
              max={40}
              step={0.5}
              inputMax={100}
              suffix="%"
              bounds={["0%", "40%"]}
              hint="Gets income tax relief at your highest rate. USC and PRSI are still charged on the full salary."
            />
            <div className="form-group">
              <label className="form-label" htmlFor="age">
                Your age
              </label>
              <Select id="age" value={age} onChange={(v) => setAge(v as AgeBand)} options={AGES} ariaLabel="Age" searchable={false} />
              <div className="form-hint">Sets how much of your pay can go into a pension with tax relief.</div>
            </div>
          </MoreOptions>

          {problem && (
            <Notice tone="warning" id="problem">
              {problem}
            </Notice>
          )}
        </div>

        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">{two ? "Take-home pay per month (both)" : "Take-home pay per month"}</div>
            <div className="value" id="net-month">
              {r ? money(r.takeHome / 12, 2) : dash}
            </div>
          </div>
          <Donut
            money={"€"}
            segments={[
              { value: r ? Math.max(r.takeHome, 0) : 0, color: CHART_COLORS.returns, label: "Take-home pay" },
              { value: r ? r.incomeTax + r.usc + r.prsi : 0, color: CHART_COLORS.invested, label: "Tax, USC and PRSI" },
              { value: r ? r.pension : 0, color: CHART_COLORS.third, label: "Pension" },
            ]}
          />
          <div className="result-breakdown">
            <div className="result-row interest">
              <div className="key">Take-home per year</div>
              <div className="value" id="net-year">
                {r ? money(r.takeHome, 2) : dash}
              </div>
            </div>
            <div className="result-row interest">
              <div className="key">Take-home per week</div>
              <div className="value" id="net-week">
                {r ? money(r.takeHome / 52, 2) : dash}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">Income tax</div>
              <div className="value" id="income-tax">
                {r ? money(r.incomeTax, 2) : dash}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">USC</div>
              <div className="value" id="usc">
                {r ? money(r.usc, 2) : dash}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">PRSI</div>
              <div className="value" id="prsi">
                {r ? money(r.prsi, 2) : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Effective rate</div>
              <div className="value" id="effective-rate">
                {r ? pct(r.effectiveRate) : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Marginal rate (tax + USC + PRSI)</div>
              <div className="value" id="marginal-rate">
                {r ? pct(r.marginalTotal) : dash}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {r && (
        <section className="calc-extra">
          <h2>Your pay for {TAX_YEAR_LABEL}</h2>
          <div className="table-scroll">
            <table className="data-table" id="breakdown">
              <thead>
                <tr>
                  <th></th>
                  <th className="num">Year</th>
                  <th className="num">Month</th>
                  <th className="num">Week</th>
                </tr>
              </thead>
              <tbody>
                {lines
                  .filter((l) => l.show)
                  .map((l) => (
                    <tr key={l.key} id={`row-${l.key}`}>
                      <td>{l.key === "net" ? <strong>{l.label}</strong> : l.label}</td>
                      <td className="num">{money(l.value, 2)}</td>
                      <td className="num">{money(l.value / 12, 2)}</td>
                      <td className="num">{money(l.value / 52, 2)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          <Facts
            items={[
              { label: "Standard rate band (20%, the rest at 40%)", value: money(r.band), id: "band" },
              { label: "Tax credits", value: money(r.credits), id: "credits" },
              { label: "Income tax on your next €1", value: pct(r.marginalTax), id: "marginal-tax" },
            ]}
          />
          {r.pension > r.pensionRelieved + 0.005 && (
            <Notice tone="info" id="pension-limit">
              Only {money(r.pensionRelieved, 2)} of your {money(r.pension, 2)} pension contribution gets tax relief this year, because of the age-related
              limit on a maximum of €115,000 of earnings.
            </Notice>
          )}

          <h2>Take-home pay at other salaries</h2>
          <div className="table-scroll">
            <table className="data-table" id="salary-table">
              <thead>
                <tr>
                  <th className="num">{two ? "Your salary" : "Salary"}</th>
                  <th className="num">Income tax</th>
                  <th className="num">USC</th>
                  <th className="num">PRSI</th>
                  <th className="num">Take-home (year)</th>
                  <th className="num">Take-home (month)</th>
                </tr>
              </thead>
              <tbody>
                {TABLE_SALARIES.map((g) => {
                  const t = ieTakeHome({ ...input, gross: g });
                  return (
                    <tr key={g}>
                      <td className="num">{money(g)}</td>
                      <td className="num">{money(t.incomeTax)}</td>
                      <td className="num">{money(t.usc)}</td>
                      <td className="num">{money(t.prsi)}</td>
                      <td className="num">{money(t.takeHome)}</td>
                      <td className="num">{money(t.takeHome / 12)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="form-hint">
            Estimate for {TAX_YEAR_LABEL} using the rates announced in Budget 2027, for a PAYE employee paying Class A PRSI, worked out over the
            whole year. {two ? "Figures are for both of you together. " : ""}Payroll works per pay period, so payslips can differ by a few euros.
          </p>
        </section>
      )}
    </>
  );
}
