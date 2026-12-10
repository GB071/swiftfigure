"use client";

// Home affordability in dollars: PMI, property tax and debt-to-income limits
// are US lending terms, so the currency is fixed and there is no picker.

import { useState } from "react";
import { ModeTabs, MoreOptions, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { useFormat } from "@/lib/currency";
import { fmtMoneyIn, num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import { RATE_STEPS, affordProblem, affordability, type AffordInput } from "@/formulas/home-affordability";

type TaxMode = AffordInput["taxMode"];

export default function Calculator() {
  const [income, setIncome] = useState("90000");
  const [debts, setDebts] = useState("500");
  const [down, setDown] = useState("40000");
  const [rate, setRate] = useState("6.5");
  const [term, setTerm] = useState("30");
  const [taxMode, setTaxMode] = useState<TaxMode>("percent");
  const [tax, setTax] = useState("1");
  const [insurance, setInsurance] = useState("1500");
  const [hoa, setHoa] = useState("0");
  const [pmi, setPmi] = useState("0.5");
  const [front, setFront] = useState("28");
  const [back, setBack] = useState("36");
  useShareInputs({
    income: { value: income, set: setIncome },
    debts: { value: debts, set: setDebts },
    down: { value: down, set: setDown },
    rate: { value: rate, set: setRate },
    term: { value: term, set: setTerm },
    taxmode: { value: taxMode, set: (v) => setTaxMode(v as TaxMode), options: ["percent", "amount"] },
    tax: { value: tax, set: setTax },
    insurance: { value: insurance, set: setInsurance },
    hoa: { value: hoa, set: setHoa },
    pmi: { value: pmi, set: setPmi },
    front: { value: front, set: setFront },
    back: { value: back, set: setBack },
  });
  const f = useFormat();
  const usd = (n: number, d = 0) => fmtMoneyIn(n, "$", "USD", d, f.locale);
  const pct = (x: number) => `${f.num(x, 1)}%`;

  const input: AffordInput = {
    income: num(income),
    debts: num(debts),
    down: num(down),
    ratePct: num(rate),
    years: num(term),
    taxMode,
    taxValue: num(tax),
    insuranceAnnual: num(insurance),
    hoaMonthly: num(hoa),
    pmiPct: num(pmi),
    frontPct: num(front),
    backPct: num(back),
  };
  const problem = affordProblem(input);
  const r = affordability(input);
  const blank = !!problem || r.none;
  const c = r.cost;
  const dash = "-";
  const limitName = r.binding === "front" ? `housing limit (${f.num(input.frontPct, 1)}%)` : `total debt limit (${f.num(input.backPct, 1)}%)`;
  const moreChanged =
    num(term) !== 30 ||
    taxMode !== "percent" ||
    num(tax) !== 1 ||
    num(insurance) !== 1500 ||
    num(hoa) !== 0 ||
    num(pmi) !== 0.5 ||
    num(front) !== 28 ||
    num(back) !== 36;

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <SliderField
            id="income"
            label={
              <>
                Yearly income <span className="label-hint">before tax, all borrowers</span>
              </>
            }
            value={income}
            onChange={setIncome}
            min={0}
            max={400000}
            step={1000}
            inputMax={100000000}
            prefix="$"
            bounds={["$0", "$400K"]}
          />
          <SliderField
            id="debts"
            label={
              <>
                Monthly debt payments <span className="label-hint">car, student loan, card minimums</span>
              </>
            }
            value={debts}
            onChange={setDebts}
            min={0}
            max={5000}
            step={10}
            inputMax={10000000}
            prefix="$"
            bounds={["$0", "$5K"]}
          />
          <SliderField
            id="down"
            label={
              <>
                Down payment <span className="label-hint">cash you will put in</span>
              </>
            }
            value={down}
            onChange={setDown}
            min={0}
            max={300000}
            step={1000}
            inputMax={100000000}
            prefix="$"
            bounds={["$0", "$300K"]}
          />
          <SliderField
            id="rate"
            label={
              <>
                Mortgage rate <span className="label-hint">per year, example</span>
              </>
            }
            value={rate}
            onChange={setRate}
            min={0}
            max={12}
            step={0.05}
            inputMax={30}
            suffix="%"
            bounds={["0%", "12%"]}
          />

          <MoreOptions changed={moreChanged}>
            <SliderField id="term" label="Loan term" value={term} onChange={setTerm} min={5} max={40} step={1} inputMin={1} inputMax={50} suffix="yrs" bounds={["5", "40"]} />
            <ModeTabs
              ariaLabel="Property tax entered as"
              value={taxMode}
              onChange={setTaxMode}
              modes={[
                { value: "percent", label: "Tax as % of price" },
                { value: "amount", label: "Tax in $ per year" },
              ]}
            />
            {taxMode === "percent" ? (
              <SliderField
                id="tax"
                label={
                  <>
                    Property tax <span className="label-hint">% of the home price per year</span>
                  </>
                }
                value={tax}
                onChange={setTax}
                min={0}
                max={4}
                step={0.05}
                inputMax={20}
                suffix="%"
                bounds={["0%", "4%"]}
              />
            ) : (
              <SliderField
                id="tax"
                label={
                  <>
                    Property tax <span className="label-hint">$ per year</span>
                  </>
                }
                value={tax}
                onChange={setTax}
                min={0}
                max={20000}
                step={100}
                inputMax={10000000}
                prefix="$"
                bounds={["$0", "$20K"]}
              />
            )}
            <SliderField
              id="insurance"
              label={
                <>
                  Home insurance <span className="label-hint">$ per year</span>
                </>
              }
              value={insurance}
              onChange={setInsurance}
              min={0}
              max={10000}
              step={50}
              inputMax={1000000}
              prefix="$"
              bounds={["$0", "$10K"]}
            />
            <SliderField
              id="hoa"
              label={
                <>
                  HOA fees <span className="label-hint">$ per month</span>
                </>
              }
              value={hoa}
              onChange={setHoa}
              min={0}
              max={1000}
              step={5}
              inputMax={100000}
              prefix="$"
              bounds={["$0", "$1K"]}
            />
            <SliderField
              id="pmi"
              label={
                <>
                  PMI <span className="label-hint">% of the loan per year, when you put down less than 20%</span>
                </>
              }
              value={pmi}
              onChange={setPmi}
              min={0}
              max={2}
              step={0.05}
              inputMax={10}
              suffix="%"
              bounds={["0%", "2%"]}
            />
            <SliderField
              id="front"
              label={
                <>
                  Housing limit <span className="label-hint">housing cost as % of gross monthly income</span>
                </>
              }
              value={front}
              onChange={setFront}
              min={10}
              max={60}
              step={1}
              inputMin={1}
              inputMax={100}
              suffix="%"
              bounds={["10%", "60%"]}
            />
            <SliderField
              id="back"
              label={
                <>
                  Total debt limit <span className="label-hint">housing plus other debts, % of gross monthly income</span>
                </>
              }
              value={back}
              onChange={setBack}
              min={10}
              max={60}
              step={1}
              inputMin={1}
              inputMax={100}
              suffix="%"
              bounds={["10%", "60%"]}
            />
            <p className="form-hint">
              28% and 36% are a common rule of thumb, not a law. Lenders and loan types set their own limits, so ask your
              lender which ones apply to you.
            </p>
          </MoreOptions>

          {problem && (
            <Notice tone="warning" id="problem">
              {problem}
            </Notice>
          )}
          {!problem && r.none && (
            <Notice tone="warning" id="problem">
              Your other monthly debts and fixed costs already use all of your {limitName}, so no home price fits. Paying
              down debts or raising the limit in More options changes this.
            </Notice>
          )}
        </div>

        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">Home price you can afford</div>
            <div className="value" id="max-price">
              {blank ? dash : usd(r.maxPrice)}
            </div>
          </div>
          <div className="result-breakdown">
            <div className="result-row">
              <div className="key">Loan amount</div>
              <div className="value" id="loan-amount">
                {blank ? dash : usd(c.loan)}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Down payment</div>
              <div className="value" id="down-pct">
                {blank ? dash : `${usd(r.downUsed)} (${pct(r.downPct)})`}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">Principal &amp; interest</div>
              <div className="value" id="pi-monthly">
                {blank ? dash : usd(c.principalInterest, 2)}
              </div>
            </div>
            <div className="result-row tax">
              <div className="key">Property tax</div>
              <div className="value" id="tax-monthly">
                {blank ? dash : usd(c.tax, 2)}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Home insurance</div>
              <div className="value" id="insurance-monthly">
                {blank ? dash : usd(c.insurance, 2)}
              </div>
            </div>
            {!blank && c.hoa > 0 && (
              <div className="result-row">
                <div className="key">HOA fees</div>
                <div className="value" id="hoa-monthly">
                  {usd(c.hoa, 2)}
                </div>
              </div>
            )}
            {!blank && c.pmi > 0 && (
              <div className="result-row">
                <div className="key">PMI</div>
                <div className="value" id="pmi-monthly">
                  {usd(c.pmi, 2)}
                </div>
              </div>
            )}
            <div className="result-row total">
              <div className="key">Monthly housing payment</div>
              <div className="value" id="total-monthly">
                {blank ? dash : usd(c.total, 2)}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Housing ratio (front-end)</div>
              <div className="value" id="front-dti">
                {blank ? dash : pct(r.frontDti)}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Total debt ratio (back-end)</div>
              <div className="value" id="back-dti">
                {blank ? dash : pct(r.backDti)}
              </div>
            </div>
          </div>
          {!blank && (
            <p className="form-hint" id="binding">
              {r.pmiStep
                ? "This price is where your down payment is exactly 20%. Above it PMI would start and push the payment over your limit."
                : r.binding === "front"
                  ? `Set by the ${limitName}: your housing payment is ${usd(r.budget, 2)} of ${usd(r.monthlyIncome, 2)} monthly income.`
                  : `Set by the ${limitName}: housing plus your other debts reach ${usd(r.budget + input.debts, 2)} of ${usd(r.monthlyIncome, 2)} monthly income.`}
            </p>
          )}
        </aside>
      </div>

      {!blank && (
        <section className="calc-extra">
          <h2>Price you can afford at other rates</h2>
          <div className="table-scroll">
            <table className="data-table" id="rate-table">
              <thead>
                <tr>
                  <th className="num">Mortgage rate</th>
                  <th className="num">Home price</th>
                  <th className="num">Loan amount</th>
                  <th className="num">Monthly payment</th>
                </tr>
              </thead>
              <tbody>
                {RATE_STEPS.map((s) => {
                  const rowRate = input.ratePct + s;
                  if (rowRate < 0) return null;
                  const row = affordability({ ...input, ratePct: rowRate });
                  return (
                    <tr key={s}>
                      <td className="num">{f.num(rowRate, 2)}%</td>
                      <td className="num">{row.none ? dash : usd(row.maxPrice)}</td>
                      <td className="num">{row.none ? dash : usd(row.cost.loan)}</td>
                      <td className="num">{row.none ? dash : usd(row.cost.total, 2)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="form-hint">Same income, debts, down payment and costs; only the rate changes. Your rate is the {f.num(input.ratePct, 2)}% row.</p>
        </section>
      )}
    </>
  );
}
