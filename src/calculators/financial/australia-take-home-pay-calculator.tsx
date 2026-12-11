"use client";

import { useState } from "react";
import { Donut } from "@/components/charts";
import { Facts } from "@/components/facts";
import { MoreOptions, Select, SliderField, type Option } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useFormat } from "@/lib/currency";
import { fmtMoneyIn, num } from "@/lib/format";
import { AU_INCOME_YEAR, MAX_CONTRIBUTION_BASE, SUPER_GUARANTEE, auTakeHome, auTakeHomeProblem, mlsRate } from "@/formulas/au-tax";
import { flag, useShareInputs } from "@/lib/share-inputs";

// Australian tax rules only apply in Australian dollars, so this page uses a
// fixed amount (shown with the local "$" sign) instead of the site-wide currency picker.
const AUD = "$";

const SUPER_OPTIONS: Option[] = [
  { value: "excludes", label: "Salary excludes super (super paid on top)" },
  { value: "includes", label: "Salary includes super (total package)" },
];
const TOGGLE = { display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 14 } as const;

export default function Calculator() {
  const [salary, setSalary] = useState("80000");
  const [superMode, setSuperMode] = useState("excludes");
  const [noCover, setNoCover] = useState(false);
  useShareInputs({
    salary: { value: salary, set: setSalary },
    super: { value: superMode, set: setSuperMode, options: SUPER_OPTIONS.map((o) => o.value) },
    mls: flag(noCover, setNoCover),
  });

  const { locale, num: fnum } = useFormat();
  const money = (n: number, d = 0) => fmtMoneyIn(n, AUD, "AUD", d, locale);
  const pct = (n: number) => {
    const v = +n.toFixed(1);
    return `${fnum(v, v % 1 ? 1 : 0)}%`;
  };

  const amount = num(salary);
  const problem = auTakeHomeProblem(amount);
  const r = problem ? null : auTakeHome({ amount, includesSuper: superMode === "includes", surcharge: noCover });
  const dash = "-";

  const lines: { key: string; label: string; value: number; show: boolean }[] = r
    ? [
        { key: "salary", label: "Salary before tax", value: r.salary, show: true },
        { key: "tax", label: "Income tax (after offset)", value: r.incomeTax, show: true },
        { key: "medicare", label: "Medicare levy", value: r.medicare, show: true },
        { key: "mls", label: "Medicare levy surcharge", value: r.surcharge, show: noCover },
        { key: "net", label: "Take-home pay", value: r.takeHome, show: true },
        { key: "super", label: "Super paid by your employer", value: r.super, show: true },
      ]
    : [];

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <SliderField
            id="salary"
            label="Yearly salary (before tax)"
            value={salary}
            onChange={setSalary}
            min={0}
            max={300000}
            step={500}
            inputMax={100000000}
            prefix={AUD}
            bounds={["$0", "$300K"]}
          />

          <MoreOptions changed={superMode !== "excludes" || noCover}>
            <div className="form-group">
              <label className="form-label" htmlFor="super-mode">
                Does the salary include super?
              </label>
              <Select id="super-mode" value={superMode} onChange={setSuperMode} options={SUPER_OPTIONS} ariaLabel="Salary and super" searchable={false} />
              <div className="form-hint">
                Most job ads and contracts quote salary plus {SUPER_GUARANTEE}% super. Choose &quot;includes super&quot; if your figure is a total
                package.
              </div>
            </div>
            <label style={TOGGLE}>
              <input type="checkbox" id="mls" checked={noCover} onChange={(e) => setNoCover(e.target.checked)} /> I do not have private hospital
              cover (Medicare levy surcharge)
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
            money={"$"}
            segments={[
              { value: r ? Math.max(r.takeHome, 0) : 0, color: CHART_COLORS.returns, label: "Take-home pay" },
              { value: r ? r.totalTax : 0, color: CHART_COLORS.invested, label: "Income tax and Medicare" },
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
              <div className="key">Take-home per fortnight</div>
              <div className="value" id="net-fortnight">
                {r ? money(r.takeHome / 26, 2) : dash}
              </div>
            </div>
            <div className="result-row interest">
              <div className="key">Take-home per week</div>
              <div className="value" id="net-week">
                {r ? money(r.takeHome / 52, 2) : dash}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">Income tax and Medicare per year</div>
              <div className="value" id="tax-year">
                {r ? money(r.totalTax, 2) : dash}
              </div>
            </div>
            <div className="result-row tax">
              <div className="key">Super paid by employer</div>
              <div className="value" id="super-year">
                {r ? money(r.super, 2) : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Effective rate</div>
              <div className="value" id="effective-rate">
                {r ? pct(r.effectiveRate) : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Marginal rate (tax + Medicare)</div>
              <div className="value" id="marginal-rate">
                {r ? pct(r.marginalRate) : dash}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {r && (
        <section className="calc-extra">
          <h2>Your pay for {AU_INCOME_YEAR}</h2>
          <div className="table-scroll">
            <table className="data-table" id="breakdown">
              <thead>
                <tr>
                  <th></th>
                  <th className="num">Year</th>
                  <th className="num">Month</th>
                  <th className="num">Fortnight</th>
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
                      <td className="num">{money(l.value / 26, 2)}</td>
                      <td className="num">{money(l.value / 52, 2)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          <Facts
            items={[
              { label: "Income tax before offsets", value: money(r.taxBeforeOffsets, 2), id: "tax-before-offsets" },
              { label: "Low income tax offset used", value: money(r.offset, 2), id: "offset" },
              { label: "Salary plus super", value: money(r.pkg, 2), id: "package" },
              { label: "Medicare levy surcharge rate (on your whole income)", value: pct(mlsRate(r.salary)), id: "mls-rate", show: noCover },
            ]}
          />
          {r.salary > MAX_CONTRIBUTION_BASE && (
            <Notice tone="info" id="cap-note">
              Your salary is above the {AU_INCOME_YEAR} maximum contribution base of {money(MAX_CONTRIBUTION_BASE)}. Employers only have to pay the{" "}
              {SUPER_GUARANTEE}% super guarantee on salary up to that amount, so super is shown as {money(r.super, 2)}.
            </Notice>
          )}
          <p className="form-hint">
            Estimate for an Australian resident who claims the tax-free threshold from one job, worked out over the whole {AU_INCOME_YEAR} income
            year. Pay-as-you-go withholding on payslips uses the ATO tax tables, so each pay can differ by a few dollars; your tax return settles
            the difference. Study loan (HELP) repayments are not included.
          </p>
        </section>
      )}
    </>
  );
}
