"use client";

import { useState } from "react";
import { Donut } from "@/components/charts";
import { MoreOptions, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useFormat } from "@/lib/currency";
import { fmtMoneyIn, num } from "@/lib/format";
import { NL_HOLIDAY_PCT, NL_RULING, NL_TAX_YEAR, nlNetSalary, nlProblem } from "@/formulas/nl-tax";
import { flag, useShareInputs } from "@/lib/share-inputs";

// Dutch tax rules only apply in euros, so this page uses a fixed euro symbol
// instead of the site-wide currency picker.
const EUR = "€";
const TOGGLE = { display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 14 } as const;
const TABLE_SALARIES = [30000, 40000, 50000, 60000, 75000, 100000, 150000];

export default function Calculator() {
  const [salary, setSalary] = useState("50000");
  const [includesHoliday, setIncludesHoliday] = useState(true);
  const [ruling, setRuling] = useState(false);
  useShareInputs({
    salary: { value: salary, set: setSalary },
    holiday: flag(includesHoliday, setIncludesHoliday),
    ruling: flag(ruling, setRuling),
  });

  const { locale, num: fnum } = useFormat();
  const money = (n: number, d = 0) => fmtMoneyIn(n, EUR, "EUR", d, locale);
  const pct = (n: number) => {
    const v = +n.toFixed(1);
    return `${fnum(v, v % 1 ? 1 : 0)}%`;
  };

  const problem = nlProblem(num(salary));
  const r = problem ? null : nlNetSalary({ salary: num(salary), includesHoliday, ruling });
  const dash = "-";

  const lines: { key: string; label: string; value: number; show: boolean }[] = r
    ? [
        { key: "gross", label: "Gross pay (with holiday allowance)", value: r.gross, show: true },
        { key: "holiday", label: `of which holiday allowance (${NL_HOLIDAY_PCT}%)`, value: r.holiday, show: true },
        { key: "ruling", label: "30% ruling allowance (untaxed)", value: r.rulingAllowance, show: ruling },
        { key: "taxable", label: "Taxable pay", value: r.taxable, show: ruling },
        { key: "it", label: "Income tax before credits", value: r.incomeTax, show: true },
        { key: "ni", label: "National insurance", value: r.nationalInsurance, show: true },
        { key: "gc", label: "General tax credit", value: -r.generalCredit, show: true },
        { key: "lc", label: "Labour tax credit", value: -r.labourCredit, show: true },
        { key: "cap", label: "Credits above the tax due (not used)", value: r.generalCredit + r.labourCredit - r.creditsUsed, show: r.creditsCapped },
        { key: "tax", label: "Tax and national insurance after credits", value: r.taxAfterCredits, show: true },
        { key: "net", label: "Net pay", value: r.net, show: true },
      ]
    : [];

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <SliderField
            id="salary"
            label="Yearly gross salary"
            value={salary}
            onChange={setSalary}
            min={0}
            max={200000}
            step={500}
            inputMax={100000000}
            prefix={EUR}
            bounds={["€0", "€200K"]}
          />
          <label style={TOGGLE}>
            <input type="checkbox" id="holiday" checked={includesHoliday} onChange={(e) => setIncludesHoliday(e.target.checked)} /> This salary
            already includes my {NL_HOLIDAY_PCT}% holiday allowance
          </label>
          <div className="form-hint" style={{ marginTop: -8, marginBottom: 14 }}>
            Untick if you entered 12 times your monthly salary; {NL_HOLIDAY_PCT}% is then added on top.
          </div>

          <MoreOptions changed={ruling}>
            <label style={TOGGLE}>
              <input type="checkbox" id="ruling" checked={ruling} onChange={(e) => setRuling(e.target.checked)} /> I have the 30% ruling (expat
              scheme)
            </label>
            <div className="form-hint">
              {NL_RULING.pct}% of your pay is paid tax-free, up to {money(NL_RULING.maxAllowance)} a year. You need approval from the Belastingdienst
              and, in {NL_TAX_YEAR}, a taxable salary above {money(NL_RULING.threshold)} ({money(NL_RULING.thresholdUnder30)} if you are under 30
              with a master&apos;s degree).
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
            <div className="label">Net pay per month (average)</div>
            <div className="value" id="net-month">
              {r ? money(r.net / 12, 2) : dash}
            </div>
          </div>
          <Donut
            money={"€"}
            segments={[
              { value: r ? Math.max(r.net, 0) : 0, color: CHART_COLORS.returns, label: "Net pay" },
              { value: r ? r.taxAfterCredits : 0, color: CHART_COLORS.invested, label: "Tax and national insurance" },
            ]}
          />
          <div className="result-breakdown">
            <div className="result-row interest">
              <div className="key">Net pay per year</div>
              <div className="value" id="net-year">
                {r ? money(r.net, 2) : dash}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">Tax and national insurance</div>
              <div className="value" id="tax-year">
                {r ? money(r.taxAfterCredits, 2) : dash}
              </div>
            </div>
            <div className="result-row tax">
              <div className="key">Tax credits applied</div>
              <div className="value" id="credits-year">
                {r ? money(r.creditsUsed, 2) : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Effective rate</div>
              <div className="value" id="effective-rate">
                {r ? pct(r.effectiveRate) : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Marginal rate (next €1)</div>
              <div className="value" id="marginal-rate">
                {r ? pct(r.marginalRate) : dash}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {r && (
        <section className="calc-extra">
          <h2>Your pay for {NL_TAX_YEAR}</h2>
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
                      <td className="num">{money(l.value, 2)}</td>
                      <td className="num">{money(l.value / 12, 2)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          {r.belowRulingThreshold && (
            <Notice tone="warning" id="ruling-note">
              Your taxable salary after the 30% allowance is {money(r.taxable)}, below the {NL_TAX_YEAR} minimum of {money(NL_RULING.thresholdUnder30)}{" "}
              (or {money(NL_RULING.threshold)} if you are 30 or over or have no master&apos;s degree), so the ruling would probably not apply in full.
            </Notice>
          )}
          {r.creditsCapped && (
            <Notice tone="info" id="cap-note">
              Your tax credits are larger than the tax and national insurance due, so the calculator uses only part of them. In some cases the
              Belastingdienst pays out unused credit; that is not included here.
            </Notice>
          )}

          <h2>Net pay at other salaries</h2>
          <div className="table-scroll">
            <table className="data-table" id="salary-table">
              <thead>
                <tr>
                  <th className="num">Salary</th>
                  <th className="num">Tax and NI after credits</th>
                  <th className="num">Net per year</th>
                  <th className="num">Net per month</th>
                  <th className="num">Effective rate</th>
                </tr>
              </thead>
              <tbody>
                {TABLE_SALARIES.map((s) => {
                  const t = nlNetSalary({ salary: s, includesHoliday, ruling });
                  return (
                    <tr key={s}>
                      <td className="num">{money(s)}</td>
                      <td className="num">{money(t.taxAfterCredits)}</td>
                      <td className="num">{money(t.net)}</td>
                      <td className="num">{money(t.net / 12)}</td>
                      <td className="num">{pct(t.effectiveRate)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="form-hint">
            Estimate for {NL_TAX_YEAR} for an employee below the Dutch state pension age, with salary as the only income, worked out over the whole
            year. Payroll works month by month and the holiday allowance is usually paid in one go, so single payslips differ from the average.
          </p>
        </section>
      )}
    </>
  );
}
