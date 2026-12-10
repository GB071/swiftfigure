"use client";

import { useState } from "react";
import { ModeTabs, MoreOptions, Select, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { useFormat } from "@/lib/currency";
import { fmtMoneyIn, num } from "@/lib/format";
import { flag, useShareInputs } from "@/lib/share-inputs";
import { FILING_STATUS_LABELS } from "@/formulas/us-tax";
import { capitalGainsTax, cgtProblem, NIIT_RATE, STANDARD_DEDUCTION, TAX_YEAR, type CgtInput, type FilingStatus } from "@/formulas/capital-gains-us";

type Held = "long" | "short";

const STATUSES = (Object.keys(FILING_STATUS_LABELS) as FilingStatus[]).map((v) => ({ value: v, label: FILING_STATUS_LABELS[v] }));
// Gains shown in the table below the result, for the entered income and status.
const GAIN_STEPS = [5000, 10000, 25000, 50000, 100000, 250000, 500000, 1000000];
const TOGGLE = { display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 14 } as const;

export default function Calculator() {
  const [cost, setCost] = useState("20000");
  const [sale, setSale] = useState("50000");
  const [held, setHeld] = useState<Held>("long");
  const [status, setStatus] = useState<FilingStatus>("single");
  const [income, setIncome] = useState("60000");
  const [itemized, setItemized] = useState("0");
  const [niit, setNiit] = useState(false);
  useShareInputs({
    cost: { value: cost, set: setCost },
    sale: { value: sale, set: setSale },
    held: { value: held, set: (v) => setHeld(v as Held), options: ["long", "short"] },
    status: { value: status, set: (v) => setStatus(v as FilingStatus), options: STATUSES.map((o) => o.value) },
    income: { value: income, set: setIncome },
    itemized: { value: itemized, set: setItemized },
    niit: flag(niit, setNiit),
  });

  const f = useFormat();
  const usd = (n: number, d = 2) => fmtMoneyIn(n, "$", "USD", d, f.locale);
  const pct = (n: number, d = 2) => `${f.num(n, d)}%`;

  const input: CgtInput = {
    cost: num(cost),
    sale: num(sale),
    longTerm: held === "long",
    status,
    otherIncome: num(income),
    itemized: num(itemized),
    niit,
  };
  const problem = cgtProblem(input);
  const r = problem ? null : capitalGainsTax(input);
  const hasGain = !!r && r.gain > 0;
  const dash = "-";

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <SliderField
            id="cost"
            label={
              <>
                Purchase price <span className="label-hint">what you paid, plus buying costs (cost basis)</span>
              </>
            }
            value={cost}
            onChange={setCost}
            min={0}
            max={1000000}
            step={500}
            inputMax={1000000000}
            prefix="$"
            bounds={["$0", "$1M"]}
          />
          <SliderField
            id="sale"
            label={
              <>
                Sale price <span className="label-hint">what you received, after selling costs</span>
              </>
            }
            value={sale}
            onChange={setSale}
            min={0}
            max={1000000}
            step={500}
            inputMax={1000000000}
            prefix="$"
            bounds={["$0", "$1M"]}
          />

          <div className="form-group">
            <div className="form-label">How long did you own it?</div>
            <ModeTabs
              ariaLabel="How long you owned it"
              value={held}
              onChange={setHeld}
              modes={[
                { value: "long", label: "More than 1 year" },
                { value: "short", label: "1 year or less" },
              ]}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="status">
              Filing status
            </label>
            <Select id="status" value={status} onChange={(v) => setStatus(v as FilingStatus)} options={STATUSES} ariaLabel="Filing status" searchable={false} />
          </div>

          <SliderField
            id="income"
            label={
              <>
                Other income in {TAX_YEAR} <span className="label-hint">wages, pension, interest, before deductions</span>
              </>
            }
            value={income}
            onChange={setIncome}
            min={0}
            max={500000}
            step={1000}
            inputMax={1000000000}
            prefix="$"
            bounds={["$0", "$500K"]}
            hint={`The ${usd(STANDARD_DEDUCTION[status], 0)} standard deduction for your filing status is taken off for you.`}
          />

          <MoreOptions changed={num(itemized) !== 0 || niit}>
            <SliderField
              id="itemized"
              label={
                <>
                  Itemized deductions <span className="label-hint">only if more than the standard deduction</span>
                </>
              }
              value={itemized}
              onChange={setItemized}
              min={0}
              max={100000}
              step={500}
              inputMax={100000000}
              prefix="$"
              bounds={["$0", "$100K"]}
              hint="The larger of this and the standard deduction is used."
            />
            <label style={TOGGLE}>
              <input type="checkbox" id="niit" checked={niit} onChange={(e) => setNiit(e.target.checked)} /> Include the 3.8% Net Investment Income Tax
            </label>
            <p className="label-hint" style={{ marginTop: 0 }}>
              Applies when income plus the gain is over $200,000 (single, head of household) or $250,000 (married filing jointly).
            </p>
          </MoreOptions>

          {problem && (
            <Notice tone="warning" id="problem">
              {problem}
            </Notice>
          )}
          {r && r.gain < 0 && (
            <Notice tone="info" id="loss">
              This sale is a loss of {usd(-r.gain)}, so there is no tax on it. A capital loss first offsets your other capital gains; up to $3,000 of what is
              left can be deducted from other income each year, and the rest carries forward.
            </Notice>
          )}
        </div>

        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">Federal tax on the gain</div>
            <div className="value" id="tax">
              {r ? usd(r.tax) : dash}
            </div>
          </div>
          <div className="result-breakdown">
            <div className="result-row principal">
              <div className="key">{r && r.gain < 0 ? "Capital loss" : "Capital gain"}</div>
              <div className="value" id="gain">
                {r ? usd(r.gain) : dash}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Taxed as</div>
              <div className="value" id="taxed-as">
                {held === "long" ? "Long-term (0%, 15%, 20%)" : "Short-term (income tax rates)"}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Federal income tax</div>
              <div className="value" id="income-tax">
                {r ? usd(r.incomeTax) : dash}
              </div>
            </div>
            {niit && (
              <div className="result-row">
                <div className="key">Net Investment Income Tax</div>
                <div className="value" id="niit-tax">
                  {r ? usd(r.niit) : dash}
                </div>
              </div>
            )}
            <div className="result-row">
              <div className="key">Effective rate on the gain</div>
              <div className="value" id="effective-rate">
                {r && r.effectiveRate !== null ? pct(r.effectiveRate) : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">After-tax proceeds</div>
              <div className="value" id="after-tax">
                {r ? usd(r.afterTax) : dash}
              </div>
            </div>
          </div>
          <p className="label-hint">Federal only, tax year {TAX_YEAR}. Your state may tax the gain as well.</p>
        </aside>
      </div>

      {r && (
        <section className="calc-extra">
          {hasGain && (
            <>
              <h2>How your gain is taxed</h2>
              <p>
                Your other income, less the {usd(r.deduction, 0)} deduction, leaves {usd(r.ordinaryTaxable, 0)} of taxable income. The gain sits on top of it, from{" "}
                {usd(r.ordinaryTaxable, 0)} to {usd(r.totalTaxable, 0)}, and each slice is taxed at the rate for that band.
                {r.regularTaxCap && " Here the regular income tax rates give a lower figure, and the IRS lets you pay the lower one."}
              </p>
              <div className="table-scroll">
                <table className="data-table" id="slice-table">
                  <thead>
                    <tr>
                      <th className="num">Rate</th>
                      <th className="num">Taxable income band</th>
                      <th className="num">Part of your gain</th>
                      <th className="num">Tax</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.slices.map((s) => (
                      <tr key={s.from}>
                        <td className="num">{pct(s.rate * 100, 0)}</td>
                        <td className="num">
                          {usd(s.from, 0)} to {usd(s.to, 0)}
                        </td>
                        <td className="num">{usd(s.amount, 0)}</td>
                        <td className="num">{usd(s.tax)}</td>
                      </tr>
                    ))}
                    {niit && r.niit > 0 && (
                      <tr>
                        <td className="num">{pct(NIIT_RATE * 100, 1)}</td>
                        <td className="num">Net Investment Income Tax</td>
                        <td className="num">{usd(r.niit / NIIT_RATE, 0)}</td>
                        <td className="num">{usd(r.niit)}</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </>
          )}

          <h2>Tax on other gains at your income</h2>
          <div className="table-scroll">
            <table className="data-table" id="gain-table">
              <thead>
                <tr>
                  <th className="num">Gain</th>
                  <th className="num">Held over 1 year</th>
                  <th className="num">Held 1 year or less</th>
                  <th className="num">Saved by waiting</th>
                </tr>
              </thead>
              <tbody>
                {GAIN_STEPS.map((g) => {
                  const lt = capitalGainsTax({ ...input, cost: 0, sale: g, longTerm: true });
                  const st = capitalGainsTax({ ...input, cost: 0, sale: g, longTerm: false });
                  return (
                    <tr key={g}>
                      <td className="num">{usd(g, 0)}</td>
                      <td className="num">{usd(lt.tax)}</td>
                      <td className="num">{usd(st.tax)}</td>
                      <td className="num">{usd(st.tax - lt.tax)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </>
  );
}
