"use client";

import { useState } from "react";
import { ModeTabs, SliderField, MoreOptions } from "@/components/controls";
import { Donut } from "@/components/charts";
import { Facts } from "@/components/facts";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useFormat } from "@/lib/currency";
import { fmtMoneyIn, num } from "@/lib/format";
import { flag, useShareInputs } from "@/lib/share-inputs";
import { franceNetSalary, netSalaryProblem, PAY_YEAR, type NetSalaryInput, type Status } from "@/formulas/france-tax";

// French tax rules only apply in euros, so this page uses a fixed euro symbol
// instead of the site-wide currency picker.
const EUR = "€";
const TOGGLE = { display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 14 } as const;
const TABLE_SALARIES = [20000, 25000, 30000, 35000, 40000, 50000, 60000, 80000, 100000];

export default function Calculator() {
  const [salary, setSalary] = useState("35000");
  const [status, setStatus] = useState<Status>("single");
  const [children, setChildren] = useState("0");
  const [partner, setPartner] = useState("0");
  const [singleParent, setSingleParent] = useState(true);
  const [alsace, setAlsace] = useState(false);
  useShareInputs({
    salary: { value: salary, set: setSalary },
    status: { value: status, set: (v) => setStatus(v as Status), options: ["single", "couple"] },
    children: { value: children, set: setChildren },
    partner: { value: partner, set: setPartner },
    alone: flag(singleParent, setSingleParent),
    alsace: flag(alsace, setAlsace),
  });

  const { locale, num: fnum } = useFormat();
  const money = (n: number, d = 0) => fmtMoneyIn(n, EUR, "EUR", d, locale);
  const pct = (n: number) => `${fnum(+n.toFixed(1), 1)}%`;

  const gross = num(salary);
  const kids = num(children);
  const partnerGross = status === "couple" ? num(partner) : 0;
  const problem = netSalaryProblem(gross, kids, partnerGross);
  const input: NetSalaryInput = { gross, status, children: kids, singleParent, partnerGross, alsace };
  const r = problem ? null : franceNetSalary(input);
  const c = r?.contributions;
  const dash = "-";

  const lines: { key: string; label: string; value: number; show: boolean; strong?: boolean }[] =
    r && c
      ? [
          { key: "gross", label: "Gross salary (brut)", value: r.gross, show: true },
          { key: "oldage", label: "Old-age insurance (State pension)", value: c.oldAge, show: true },
          { key: "pension", label: "AGIRC-ARRCO workplace pension", value: c.pension, show: true },
          { key: "ceg", label: "Pension balancing contributions (CEG, CET)", value: c.ceg + c.cet, show: true },
          { key: "am", label: "Alsace-Moselle health contribution", value: c.alsaceMoselle, show: alsace },
          { key: "csg", label: "CSG", value: c.csgDeductible + c.csgNonDeductible, show: true },
          { key: "crds", label: "CRDS", value: c.crds, show: true },
          { key: "netbefore", label: "Net before income tax (net avant impôt)", value: r.netBeforeTax, show: true, strong: true },
          { key: "tax", label: "Income tax withheld", value: r.incomeTax, show: true },
          { key: "netafter", label: "Net after income tax", value: r.netAfterTax, show: true, strong: true },
        ]
      : [];

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <SliderField
            id="salary"
            label="Yearly gross salary (salaire brut annuel)"
            value={salary}
            onChange={setSalary}
            min={0}
            max={150000}
            step={500}
            inputMax={100000000}
            prefix={EUR}
            bounds={["€0", "€150K"]}
            hint={`${money(gross / 12, 2)} gross a month over 12 months.`}
          />
          <div className="form-group">
            <span className="form-label">Family status</span>
            <ModeTabs
              ariaLabel="Family status"
              value={status}
              onChange={setStatus}
              modes={[
                { value: "single", label: "Single" },
                { value: "couple", label: "Married or PACS" },
              ]}
            />
          </div>
          <SliderField
            id="children"
            label="Dependent children"
            value={children}
            onChange={setChildren}
            min={0}
            max={6}
            step={1}
            inputMax={20}
            bounds={["0", "6"]}
          />

          <MoreOptions changed={(status === "couple" && num(partner) > 0) || !singleParent || alsace}>
            {status === "couple" && (
              <SliderField
                id="partner"
                label="Partner's yearly gross salary"
                value={partner}
                onChange={setPartner}
                min={0}
                max={150000}
                step={500}
                inputMax={100000000}
                prefix={EUR}
                bounds={["€0", "€150K"]}
                hint="Couples are taxed together, so a partner's pay changes the household tax rate."
              />
            )}
            {status === "single" && (
              <>
                <label style={TOGGLE}>
                  <input type="checkbox" id="alone" checked={singleParent} onChange={(e) => setSingleParent(e.target.checked)} /> I raise my children
                  alone (single parent)
                </label>
                <div className="form-hint" style={{ marginTop: -8, marginBottom: 14 }}>
                  Adds half a share for the first child. Untick if you live with a partner you are not married to or in a PACS with.
                </div>
              </>
            )}
            <label style={TOGGLE}>
              <input type="checkbox" id="alsace" checked={alsace} onChange={(e) => setAlsace(e.target.checked)} /> I work in Alsace-Moselle
              (Bas-Rhin, Haut-Rhin, Moselle)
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
            <div className="label">Net pay per month after income tax</div>
            <div className="value" id="net-after-month">
              {r ? money(r.netAfterTax / 12, 2) : dash}
            </div>
          </div>
          <Donut
            money={"€"}
            segments={[
              { value: r ? Math.max(r.netAfterTax, 0) : 0, color: CHART_COLORS.returns, label: "Net after tax" },
              { value: c ? c.total : 0, color: CHART_COLORS.invested, label: "Social contributions" },
              { value: r ? r.incomeTax : 0, color: CHART_COLORS.third, label: "Income tax" },
            ]}
          />
          <div className="result-breakdown">
            <div className="result-row interest">
              <div className="key">Net before income tax per month</div>
              <div className="value" id="net-before-month">
                {r ? money(r.netBeforeTax / 12, 2) : dash}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">Social contributions per year</div>
              <div className="value" id="contributions-year">
                {c ? money(c.total, 2) : dash}
              </div>
            </div>
            <div className="result-row tax">
              <div className="key">Income tax per year</div>
              <div className="value" id="tax-year">
                {r ? money(r.incomeTax, 2) : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Net after tax per year</div>
              <div className="value" id="net-after-year">
                {r ? money(r.netAfterTax, 2) : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Effective rate (contributions + tax)</div>
              <div className="value" id="effective-rate">
                {r ? pct(r.effectiveRate) : dash}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {r && c && (
        <section className="calc-extra">
          <h2>Your pay for {PAY_YEAR}</h2>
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
                      <td>{l.strong ? <strong>{l.label}</strong> : l.label}</td>
                      <td className="num">{money(l.value, 2)}</td>
                      <td className="num">{money(l.value / 12, 2)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          <Facts
            items={[
              { label: "Net taxable pay (net imposable)", value: money(r.netTaxable, 2), id: "net-taxable" },
              { label: "Household taxable income after the 10% deduction", value: money(r.householdTaxable, 2), id: "household-taxable" },
              { label: "Shares (parts)", value: fnum(r.householdTax.shares, r.householdTax.shares % 1 ? 1 : 0), id: "shares" },
              { label: "Décote (low-income reduction)", value: `-${money(r.householdTax.decote, 2)}`, id: "decote", show: r.householdTax.decote > 0 },
              { label: "Household income tax", value: money(r.householdTax.tax, 2), id: "household-tax" },
              { label: "Withholding rate", value: pct(r.withholdingRate), id: "withholding-rate" },
              { label: "Top band", value: `${r.householdTax.bandRate}%`, id: "top-band" },
            ]}
          />
          {r.householdTax.capped && (
            <Notice tone="info" id="cap-note">
              The tax saving from your children&apos;s shares is capped, so your tax is {money(r.householdTax.taxBaseShares, 2)} with no children
              minus the maximum saving of {money(r.householdTax.capAdvantage, 2)}.
            </Notice>
          )}

          <h2>Net pay at other salaries</h2>
          <div className="table-scroll">
            <table className="data-table" id="salary-table">
              <thead>
                <tr>
                  <th className="num">Gross per year</th>
                  <th className="num">Net before tax (month)</th>
                  <th className="num">Income tax (year)</th>
                  <th className="num">Net after tax (month)</th>
                </tr>
              </thead>
              <tbody>
                {TABLE_SALARIES.map((g) => {
                  const t = franceNetSalary({ ...input, gross: g });
                  return (
                    <tr key={g}>
                      <td className="num">{money(g)}</td>
                      <td className="num">{money(t.netBeforeTax / 12)}</td>
                      <td className="num">{money(t.incomeTax)}</td>
                      <td className="num">{money(t.netAfterTax / 12)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="form-hint">
            Estimate for a full-year, non-cadre private-sector employee using 2026 contribution rates and the income tax scale for 2025 income. It
            leaves out the company health plan (mutuelle), cadre-only contributions, overtime and bonuses, so a payslip can differ.
          </p>
        </section>
      )}
    </>
  );
}
