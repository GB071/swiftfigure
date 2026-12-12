"use client";

import { useState } from "react";
import { MoreOptions, Select, SliderField, type Option } from "@/components/controls";
import { Donut } from "@/components/charts";
import { Facts } from "@/components/facts";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useFormat } from "@/lib/currency";
import { fmtMoneyIn, num } from "@/lib/format";
import { flag, useShareInputs } from "@/lib/share-inputs";
import {
  COMPULSORY_HEALTH_THRESHOLD,
  RATES,
  STATE_LABELS,
  TAX_YEAR,
  TRANSITION_BAND_MONTHLY,
  churchRate,
  germanyNet,
  germanyProblem,
  type State,
} from "@/formulas/germany-net-salary";

// German tax and social insurance only apply in euros, so this page uses a
// fixed euro symbol instead of the site-wide currency picker.
const EUR = "€";

const STATES: Option[] = (Object.keys(STATE_LABELS) as State[])
  .map((s) => ({ value: s, label: STATE_LABELS[s] }))
  .sort((a, b) => a.label.localeCompare(b.label));
const CHILDREN: Option[] = [
  { value: "0", label: "No children" },
  { value: "1", label: "1 child" },
  { value: "2", label: "2 children" },
  { value: "3", label: "3 children" },
  { value: "4", label: "4 children" },
  { value: "5", label: "5 or more" },
];
const TOGGLE = { display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 14 } as const;
// Salaries shown in the comparison table below the result.
const TABLE_SALARIES = [30000, 40000, 50000, 60000, 75000, 100000, 150000];

export default function Calculator() {
  const [salary, setSalary] = useState("50000");
  const [state, setState] = useState<State>("be");
  const [church, setChurch] = useState(false);
  const [children, setChildren] = useState("0");
  const [extra, setExtra] = useState(String(RATES.averageHealthExtra));
  useShareInputs({
    salary: { value: salary, set: setSalary },
    state: { value: state, set: (v) => setState(v as State), options: STATES.map((o) => o.value) },
    church: flag(church, setChurch),
    children: { value: children, set: setChildren, options: CHILDREN.map((o) => o.value) },
    extra: { value: extra, set: setExtra },
  });

  const { locale, num: fnum } = useFormat();
  const money = (n: number, d = 2) => fmtMoneyIn(n, EUR, "EUR", d, locale);
  const pct = (n: number) => {
    const v = +n.toFixed(1);
    return `${fnum(v, v % 1 ? 1 : 0)}%`;
  };

  const gross = num(salary);
  const problem = germanyProblem(gross, num(extra), num(children));
  const settings = { state, church, children: num(children), healthExtra: num(extra) };
  const r = problem ? null : germanyNet({ gross, ...settings });
  const dash = "-";

  const lines: { key: string; label: string; value: number; show: boolean }[] = r
    ? [
        { key: "gross", label: "Gross salary", value: r.gross, show: true },
        { key: "tax", label: "Income tax", value: r.incomeTax, show: true },
        { key: "soli", label: "Solidarity surcharge", value: r.soli, show: true },
        { key: "church", label: `Church tax (${churchRate(state)}%)`, value: r.churchTax, show: church },
        { key: "pension", label: "Pension insurance (9.3%)", value: r.pension, show: true },
        { key: "unemployment", label: "Unemployment insurance (1.3%)", value: r.unemployment, show: true },
        { key: "health", label: `Health insurance (${fnum(7.3 + num(extra) / 2, 2)}%)`, value: r.health, show: true },
        { key: "care", label: `Long-term care insurance (${fnum(r.careRate, 2)}%)`, value: r.care, show: true },
        { key: "net", label: "Net salary", value: r.net, show: true },
      ]
    : [];

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <SliderField
            id="salary"
            label={
              <>
                Gross salary <span className="label-hint">per year, before tax</span>
              </>
            }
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
            <label className="form-label" htmlFor="state">
              State you live in
            </label>
            <Select id="state" value={state} onChange={(v) => setState(v as State)} options={STATES} ariaLabel="German state" searchable={false} />
            <div className="form-hint">Sets the church tax rate (8% or 9%) and the care insurance share in Saxony.</div>
          </div>

          <label style={TOGGLE}>
            <input type="checkbox" id="church" checked={church} onChange={(e) => setChurch(e.target.checked)} /> I am a church member (pay church tax)
          </label>

          <MoreOptions changed={children !== "0" || num(extra) !== RATES.averageHealthExtra}>
            <div className="form-group">
              <label className="form-label" htmlFor="children">
                Children
              </label>
              <Select id="children" value={children} onChange={setChildren} options={CHILDREN} ariaLabel="Number of children" searchable={false} />
              <div className="form-hint">
                Changes long-term care insurance only: no children adds a 0.6% surcharge, and from the second child under 25 each child takes 0.25% off.
              </div>
            </div>
            <SliderField
              id="extra"
              label={
                <>
                  Health insurer's additional rate <span className="label-hint">you pay half</span>
                </>
              }
              value={extra}
              onChange={setExtra}
              min={0}
              max={5}
              step={0.01}
              inputMax={10}
              suffix="%"
              bounds={["0%", "5%"]}
              hint={`Each insurer sets its own. ${fnum(RATES.averageHealthExtra, 1)}% is the official average for ${TAX_YEAR}.`}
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
            <div className="label">Net salary per month</div>
            <div className="value" id="net-month">
              {r ? money(r.net / 12) : dash}
            </div>
          </div>
          <Donut
            money={"€"}
            segments={[
              { value: r ? Math.max(r.net, 0) : 0, color: CHART_COLORS.returns, label: "Net salary" },
              { value: r ? r.taxes : 0, color: CHART_COLORS.invested, label: "Taxes" },
              { value: r ? r.social : 0, color: CHART_COLORS.third, label: "Social insurance" },
            ]}
          />
          <div className="result-breakdown">
            <div className="result-row interest">
              <div className="key">Net salary per year</div>
              <div className="value" id="net-year">
                {r ? money(r.net) : dash}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">Taxes per year</div>
              <div className="value" id="taxes-year">
                {r ? money(r.taxes) : dash}
              </div>
            </div>
            <div className="result-row tax">
              <div className="key">Social insurance per year</div>
              <div className="value" id="social-year">
                {r ? money(r.social) : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Effective rate (taxes + social)</div>
              <div className="value" id="effective-rate">
                {r ? pct(r.effectiveRate) : dash}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {r && (
        <section className="calc-extra">
          <h2>Your salary in {TAX_YEAR}</h2>
          <div className="table-scroll">
            <table className="data-table" id="breakdown">
              <thead>
                <tr>
                  <th></th>
                  <th className="num">Year</th>
                  <th className="num">Month</th>
                </tr>
              </thead>
              <tbody>
                {lines
                  .filter((l) => l.show)
                  .map((l) => (
                    <tr key={l.key} id={`row-${l.key}`}>
                      <td>{l.key === "net" ? <strong>{l.label}</strong> : l.label}</td>
                      <td className="num">{money(l.value)}</td>
                      <td className="num">{money(l.value / 12)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          <Facts
            items={[
              { label: "Taxable income", value: money(r.taxableIncome, 0), id: "taxable" },
              { label: "Employee lump sum", value: money(1230, 0) },
              { label: "Special expenses lump sum", value: money(36, 0) },
              { label: "Deductible insurance contributions", value: money(r.deductibleProvisions), id: "provisions" },
            ]}
          />
          <p className="form-hint">Taxable income is the gross salary minus the two lump sums and the deductible insurance contributions.</p>
          {gross > 0 && gross <= TRANSITION_BAND_MONTHLY * 12 && (
            <Notice tone="info" id="low-pay-note">
              On {money(TRANSITION_BAND_MONTHLY, 0)} a month or less, lower employee social contributions apply (the transition band, or
              Ubergangsbereich), and minijobs follow their own rules. This calculator uses the full rates, so it overstates your contributions.
            </Notice>
          )}
          {gross > COMPULSORY_HEALTH_THRESHOLD && (
            <Notice tone="info" id="private-note">
              Above {money(COMPULSORY_HEALTH_THRESHOLD, 0)} a year you may be able to choose private health insurance. The figures assume you stay
              in statutory health insurance.
            </Notice>
          )}

          <h2>Net salary at other salaries</h2>
          <div className="table-scroll">
            <table className="data-table" id="salary-table">
              <thead>
                <tr>
                  <th className="num">Gross per year</th>
                  <th className="num">Taxes</th>
                  <th className="num">Social insurance</th>
                  <th className="num">Net per year</th>
                  <th className="num">Net per month</th>
                </tr>
              </thead>
              <tbody>
                {TABLE_SALARIES.map((g) => {
                  const t = germanyNet({ gross: g, ...settings });
                  return (
                    <tr key={g}>
                      <td className="num">{money(g, 0)}</td>
                      <td className="num">{money(t.taxes, 0)}</td>
                      <td className="num">{money(t.social, 0)}</td>
                      <td className="num">{money(t.net, 0)}</td>
                      <td className="num">{money(t.net / 12, 0)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="form-hint">
            Estimate for {TAX_YEAR} for a single employee (tax class I), worked out as the income tax for the whole year. Monthly payroll wage tax
            (Lohnsteuer) is worked out differently, so your payslip can differ; a tax return settles the income tax for the year.
            Tax classes III, IV and V are not covered.
          </p>
        </section>
      )}
    </>
  );
}
