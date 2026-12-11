"use client";

import { Facts } from "@/components/facts";
import { useState } from "react";
import { Donut } from "@/components/charts";
import { MoreOptions, Select, SliderField, type Option } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useFormat } from "@/lib/currency";
import { fmtMoneyIn, num } from "@/lib/format";
import { PROVINCE_LABELS, TAX_YEAR, canadaProblem, canadaTakeHome, type Province } from "@/formulas/canada-tax";
import { useShareInputs } from "@/lib/share-inputs";

// Canadian tax rules only apply in Canadian dollars, so this page uses a
// fixed CAD amount (shown with the local "$" sign) instead of the site-wide
// currency picker.
const CAD = "$";

const PROVINCES = Object.keys(PROVINCE_LABELS) as Province[];
const PROVINCE_OPTIONS: Option[] = PROVINCES.map((p) => ({ value: p, label: PROVINCE_LABELS[p] }));

export default function Calculator() {
  const [salary, setSalary] = useState("60000");
  const [province, setProvince] = useState<Province>("on");
  const [rrsp, setRrsp] = useState("0");
  useShareInputs({
    salary: { value: salary, set: setSalary },
    province: { value: province, set: (v) => setProvince(v as Province), options: PROVINCES },
    rrsp: { value: rrsp, set: setRrsp },
  });

  const { locale, num: fnum } = useFormat();
  const money = (n: number, d = 0) => fmtMoneyIn(n, CAD, "CAD", d, locale);
  const pct = (n: number) => {
    const v = +n.toFixed(1);
    return `${fnum(v, v % 1 ? 1 : 0)}%`;
  };

  const gross = num(salary);
  const rrspAmount = num(rrsp);
  const problem = canadaProblem(gross, rrspAmount);
  const r = problem ? null : canadaTakeHome({ gross, province, rrsp: rrspAmount });
  const dash = "-";

  const lines: { key: string; label: string; value: number; show: boolean }[] = r
    ? [
        { key: "gross", label: "Gross pay", value: r.gross, show: true },
        { key: "rrsp", label: "RRSP contribution", value: r.rrsp, show: r.rrsp > 0 },
        { key: "federal", label: "Federal income tax", value: r.federalTax, show: true },
        { key: "provincial", label: `${PROVINCE_LABELS[province]} income tax`, value: r.provincialTax, show: true },
        { key: "cpp", label: "CPP contributions", value: r.cpp, show: true },
        { key: "cpp2", label: "CPP2 contributions", value: r.cpp2, show: r.cpp2 > 0 },
        { key: "ei", label: "EI premiums", value: r.ei, show: true },
        { key: "net", label: "Take-home pay", value: r.takeHome, show: true },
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
            max={250000}
            step={500}
            inputMax={100000000}
            prefix={CAD}
            bounds={["$0", "$250K"]}
          />

          <div className="form-group">
            <label className="form-label" htmlFor="province">
              Province or territory you live in
            </label>
            <Select
              id="province"
              value={province}
              onChange={(v) => setProvince(v as Province)}
              options={PROVINCE_OPTIONS}
              ariaLabel="Province or territory"
            />
            <div className="form-hint">Quebec is not covered yet.</div>
          </div>

          <MoreOptions changed={rrspAmount !== 0}>
            <SliderField
              id="rrsp"
              label={
                <>
                  RRSP contribution <span className="label-hint">per year, through payroll</span>
                </>
              }
              value={rrsp}
              onChange={setRrsp}
              min={0}
              max={35000}
              step={100}
              inputMax={100000000}
              prefix={CAD}
              bounds={["$0", "$35K"]}
              hint="Lowers your taxable income. Stay within the RRSP room on your latest notice of assessment."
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
            <div className="label">Take-home pay per month</div>
            <div className="value" id="net-month">
              {r ? money(r.takeHome / 12, 2) : dash}
            </div>
          </div>
          <Donut
            money={"$"}
            segments={[
              { value: r ? Math.max(r.takeHome, 0) : 0, color: CHART_COLORS.returns, label: "Take-home pay" },
              { value: r ? r.incomeTax : 0, color: CHART_COLORS.invested, label: "Income tax" },
              { value: r ? r.payrollDeductions : 0, color: CHART_COLORS.third, label: "Payroll deductions" },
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
              <div className="key">Take-home every two weeks</div>
              <div className="value" id="net-biweekly">
                {r ? money(r.takeHome / 26, 2) : dash}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">Federal tax per year</div>
              <div className="value" id="federal-tax">
                {r ? money(r.federalTax, 2) : dash}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">Provincial tax per year</div>
              <div className="value" id="provincial-tax">
                {r ? money(r.provincialTax, 2) : dash}
              </div>
            </div>
            <div className="result-row tax">
              <div className="key">CPP per year</div>
              <div className="value" id="cpp">
                {r ? money(r.cpp + r.cpp2, 2) : dash}
              </div>
            </div>
            <div className="result-row tax">
              <div className="key">EI per year</div>
              <div className="value" id="ei">
                {r ? money(r.ei, 2) : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Effective rate (tax, CPP and EI)</div>
              <div className="value" id="effective-rate">
                {r ? pct(r.effectiveRate) : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Marginal rate (tax, CPP and EI)</div>
              <div className="value" id="marginal-rate">
                {r ? pct(r.marginalTotal) : dash}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {r && (
        <section className="calc-extra">
          <h2>Your pay for {TAX_YEAR}</h2>
          <div className="table-scroll">
            <table className="data-table" id="breakdown">
              <thead>
                <tr>
                  <th></th>
                  <th className="num">Year</th>
                  <th className="num">Month</th>
                  <th className="num">Two weeks</th>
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
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          <Facts
            items={[
              { label: "Taxable income", value: money(r.taxableIncome, 2), id: "taxable" },
              { label: "Income tax on your next $1", value: pct(r.marginalTax), id: "marginal-tax" },
              { label: "Ontario basic tax", value: money(r.provincial.basic, 2), show: province === "on" },
              { label: "Ontario surtax", value: money(r.provincial.surtax, 2), show: province === "on" && r.provincial.surtax > 0 },
              { label: "Ontario Health Premium", value: money(r.provincial.healthPremium, 2), id: "ontario-health-premium", show: province === "on" && r.provincial.healthPremium > 0 },
              {
                label: "Ontario tax reduction",
                value: `-${money(r.provincial.reduction, 2)}`,
                id: "ontario-reduction",
                show: province === "on" && r.provincial.reduction > 0,
              },
              { label: "BC tax reduction", value: `-${money(r.provincial.reduction, 2)}`, id: "bc-reduction", show: province === "bc" && r.provincial.reduction > 0 },
            ]}
          />

          <h2>The same salary in each province</h2>
          <div className="table-scroll">
            <table className="data-table" id="compare">
              <thead>
                <tr>
                  <th>Province</th>
                  <th className="num">Income tax</th>
                  <th className="num">Take-home (year)</th>
                  <th className="num">Take-home (month)</th>
                </tr>
              </thead>
              <tbody>
                {PROVINCES.map((p) => {
                  const c = canadaTakeHome({ gross, province: p, rrsp: rrspAmount });
                  return (
                    <tr key={p} id={`compare-${p}`}>
                      <td>{p === province ? <strong>{PROVINCE_LABELS[p]}</strong> : PROVINCE_LABELS[p]}</td>
                      <td className="num">{money(c.incomeTax, 2)}</td>
                      <td className="num">{money(c.takeHome, 2)}</td>
                      <td className="num">{money(c.takeHome / 12, 2)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="form-hint">
            Estimate for the {TAX_YEAR} tax year for an employee with only salary income, claiming the basic personal amount, worked out over the
            whole year. All amounts in Canadian dollars. Payroll works per pay period, so pay stubs can differ by a few dollars, and tax credits
            you claim on your return (such as tuition or medical expenses) can lower the tax.
          </p>
        </section>
      )}
    </>
  );
}
