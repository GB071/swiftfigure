"use client";

import { useState } from "react";
import { Donut } from "@/components/charts";
import { Facts } from "@/components/facts";
import { ModeTabs, Select, SliderField, type Option, MoreOptions } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useFormat } from "@/lib/currency";
import { fmtMoneyIn, num } from "@/lib/format";
import {
  PLAN_LABELS,
  REGION_LABELS,
  TAPER_END,
  TAPER_START,
  TAX_YEAR_LABEL,
  takeHomeProblem,
  ukTakeHome,
  type PensionMethod,
  type Region,
  type StudentPlan,
} from "@/formulas/uk-tax";
import { flag, useShareInputs } from "@/lib/share-inputs";

// UK tax rules only apply in pounds, so this page uses a fixed GBP symbol
// instead of the site-wide currency picker.
const GBP = "£";

const REGIONS: Option[] = (Object.keys(REGION_LABELS) as Region[]).map((r) => ({ value: r, label: REGION_LABELS[r] }));
const PLANS: Option[] = (Object.keys(PLAN_LABELS) as StudentPlan[]).map((p) => ({ value: p, label: PLAN_LABELS[p] }));
const METHODS: Option[] = [
  { value: "sacrifice", label: "Salary sacrifice" },
  { value: "netpay", label: "Net pay arrangement" },
];
const TOGGLE = { display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 14 } as const;

type PayMode = "annual" | "hourly";

export default function Calculator() {
  const [mode, setMode] = useState<PayMode>("annual");
  const [salary, setSalary] = useState("35000");
  const [hourly, setHourly] = useState("15");
  const [hours, setHours] = useState("37.5");
  const [region, setRegion] = useState<Region>("ruk");
  const [pension, setPension] = useState("5");
  const [method, setMethod] = useState<PensionMethod>("netpay");
  const [plan, setPlan] = useState<StudentPlan>("none");
  const [postgrad, setPostgrad] = useState(false);
  useShareInputs({
    mode: { value: mode, set: (v) => setMode(v as PayMode), options: ["annual", "hourly"] },
    salary: { value: salary, set: setSalary },
    hourly: { value: hourly, set: setHourly },
    hours: { value: hours, set: setHours },
    region: { value: region, set: (v) => setRegion(v as Region), options: REGIONS.map((o) => o.value) },
    pension: { value: pension, set: setPension },
    method: { value: method, set: (v) => setMethod(v as PensionMethod), options: METHODS.map((o) => o.value) },
    plan: { value: plan, set: (v) => setPlan(v as StudentPlan), options: PLANS.map((o) => o.value) },
    postgrad: flag(postgrad, setPostgrad),
  });

  const { locale, num: fnum } = useFormat();
  const money = (n: number, d = 0) => fmtMoneyIn(n, GBP, "GBP", d, locale);
  const pct = (n: number) => {
    const v = +n.toFixed(1);
    return `${fnum(v, v % 1 ? 1 : 0)}%`;
  };

  const gross = mode === "annual" ? num(salary) : num(hourly) * num(hours) * 52;
  const problem = takeHomeProblem(gross, num(pension));
  const r = problem
    ? null
    : ukTakeHome({ gross, region, pensionPct: num(pension), pensionMethod: method, plan, postgrad });
  const dash = "-";

  const lines: { key: string; label: string; value: number; show: boolean }[] = r
    ? [
        { key: "gross", label: "Gross pay", value: r.gross, show: true },
        { key: "pension", label: "Pension", value: r.pension, show: r.pension > 0 },
        { key: "tax", label: "Income Tax", value: r.incomeTax, show: true },
        { key: "ni", label: "National Insurance", value: r.ni, show: true },
        { key: "sl", label: "Student loan", value: r.studentLoan, show: plan !== "none" },
        { key: "pg", label: "Postgraduate loan", value: r.postgradLoan, show: postgrad },
        { key: "net", label: "Take-home pay", value: r.takeHome, show: true },
      ]
    : [];

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <ModeTabs
            ariaLabel="How you are paid"
            value={mode}
            onChange={setMode}
            modes={[
              { value: "annual", label: "Annual salary" },
              { value: "hourly", label: "Hourly rate" },
            ]}
          />
          {mode === "annual" ? (
            <SliderField
              id="salary"
              label="Annual salary (before tax)"
              value={salary}
              onChange={setSalary}
              min={0}
              max={200000}
              step={500}
              inputMax={100000000}
              prefix={GBP}
              bounds={["£0", "£200K"]}
            />
          ) : (
            <>
              <SliderField
                id="hourly"
                label="Hourly rate"
                value={hourly}
                onChange={setHourly}
                min={0}
                max={100}
                step={0.01}
                inputMax={100000}
                prefix={GBP}
                bounds={["£0", "£100"]}
              />
              <SliderField
                id="hours"
                label="Hours per week"
                value={hours}
                onChange={setHours}
                min={1}
                max={80}
                step={0.5}
                suffix="hrs"
                bounds={["1", "80"]}
                hint={`Paid for 52 weeks a year: ${money(gross, 2)} a year.`}
              />
            </>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="region">
              Where you pay Income Tax
            </label>
            <Select id="region" value={region} onChange={(v) => setRegion(v as Region)} options={REGIONS} ariaLabel="Tax region" searchable={false} />
          </div>

          <SliderField
            id="pension"
            label={
              <>
                Pension contribution <span className="label-hint">% of gross pay</span>
              </>
            }
            value={pension}
            onChange={setPension}
            min={0}
            max={30}
            step={0.5}
            inputMax={100}
            suffix="%"
            bounds={["0%", "30%"]}
          />

          <div className="form-group">
            <label className="form-label" htmlFor="plan">
              Student loan
            </label>
            <Select id="plan" value={plan} onChange={(v) => setPlan(v as StudentPlan)} options={PLANS} ariaLabel="Student loan plan" searchable={false} />
          </div>

          <MoreOptions changed={method !== "netpay" || postgrad}>
            <div className="form-group">
              <label className="form-label" htmlFor="pension-method">
                How the pension is taken
              </label>
              <Select
                id="pension-method"
                value={method}
                onChange={(v) => setMethod(v as PensionMethod)}
                options={METHODS}
                ariaLabel="Pension method"
                searchable={false}
              />
              <div className="form-hint">
                Both lower your taxable pay. Salary sacrifice also lowers the pay National Insurance and student loans are charged on.
              </div>
            </div>
            <label style={TOGGLE}>
              <input type="checkbox" id="postgrad" checked={postgrad} onChange={(e) => setPostgrad(e.target.checked)} /> I am repaying a Postgraduate Loan
            </label>
          </MoreOptions>

          {problem && (
            <Notice tone="warning" id="problem">
              {problem}
            </Notice>
          )}
        </div>

        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">Take-home pay per month</div>
            <div className="value" id="net-month">
              {r ? money(r.takeHome / 12, 2) : dash}
            </div>
          </div>
          <Donut
            money={"£"}
            segments={[
              { value: r ? Math.max(r.takeHome, 0) : 0, color: CHART_COLORS.returns, label: "Take-home pay" },
              { value: r ? r.incomeTax + r.ni + r.loans : 0, color: CHART_COLORS.invested, label: "Tax, NI and loans" },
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
            <div className="result-row principal">
              <div className="key">Tax, NI and loans per year</div>
              <div className="value" id="deductions-year">
                {r ? money(r.incomeTax + r.ni + r.loans, 2) : dash}
              </div>
            </div>
            <div className="result-row tax">
              <div className="key">Pension per year</div>
              <div className="value" id="pension-year">
                {r ? money(r.pension, 2) : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Effective rate</div>
              <div className="value" id="effective-rate">
                {r ? pct(r.effectiveRate) : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Marginal rate (tax + NI + loans)</div>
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
              { label: "Personal Allowance", value: money(r.allowance, 2), id: "allowance" },
              { label: "Taxable income", value: money(r.taxable, 2), id: "taxable" },
              { label: "Income Tax on your next £1", value: pct(r.marginalTax), id: "marginal-tax" },
            ]}
          />
          {r.adjustedNetIncome >= TAPER_START && r.adjustedNetIncome < TAPER_END && (
            <Notice tone="info" id="taper-note">
              Your pay after pension is between {money(TAPER_START)} and {money(TAPER_END)}, where the Personal Allowance is withdrawn at £1 for
              every £2. Each extra £1 here costs {pct(r.marginalTax)} in Income Tax. Paying more into a pension can bring your income back below{" "}
              {money(TAPER_START)}.
            </Notice>
          )}
          <p className="form-hint">
            Estimate for the {TAX_YEAR_LABEL} tax year using the standard tax code (1257L), worked out over the whole year. Payroll works per pay
            period, so monthly payslips can differ by a few pounds.
          </p>
        </section>
      )}
    </>
  );
}
