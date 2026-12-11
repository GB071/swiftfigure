"use client";

// US closing costs: dollars only, because the page is about a US home
// purchase (Loan Estimate, Closing Disclosure, US transfer and property tax).

import { useState } from "react";
import { Donut } from "@/components/charts";
import { MoreOptions, Select, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { useFormat } from "@/lib/currency";
import { fmtMoneyIn, num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import { closingCosts, closingProblem, type ClosingInput, type TaxMode } from "@/formulas/closing-costs";

const USD = "$";

// One color per cost, in the order of closingCosts().items (2026-12-11).
const ITEM_COLORS: Record<string, string> = {
  lender: "#5738F5",
  appraisal: "#00b386",
  title: "#f59e0b",
  recording: "#64748b",
  transfer: "#ef4444",
  tax: "#3b82f6",
  insurance: "#ec4899",
  interest: "#a855f7",
  other: "#84cc16",
};
// Shorter names where the full one is too wide for the middle of the donut.
const SHORT: Record<string, string> = { lender: "Lender fee", insurance: "Homeowners insurance" };
const TAX_MODES: { value: TaxMode; label: string }[] = [
  { value: "pct", label: "% of the home price" },
  { value: "usd", label: "Dollars per year" },
];

// Example amounts, not market figures; the visitor replaces them with quotes.
const D = {
  originationPct: "1",
  appraisal: "600",
  titleInsurance: "1500",
  recording: "150",
  transferPct: "0",
  taxMode: "pct" as TaxMode,
  taxValue: "1",
  taxMonths: "3",
  insuranceYearly: "1800",
  insuranceMonths: "12",
  interestDays: "15",
  other: "0",
};

export default function Calculator() {
  const [price, setPrice] = useState("400000");
  const [down, setDown] = useState("80000");
  const [rate, setRate] = useState("6.5");
  const [originationPct, setOriginationPct] = useState(D.originationPct);
  const [appraisal, setAppraisal] = useState(D.appraisal);
  const [titleInsurance, setTitleInsurance] = useState(D.titleInsurance);
  const [recording, setRecording] = useState(D.recording);
  const [transferPct, setTransferPct] = useState(D.transferPct);
  const [taxMode, setTaxMode] = useState<TaxMode>(D.taxMode);
  const [taxValue, setTaxValue] = useState(D.taxValue);
  const [taxMonths, setTaxMonths] = useState(D.taxMonths);
  const [insuranceYearly, setInsuranceYearly] = useState(D.insuranceYearly);
  const [insuranceMonths, setInsuranceMonths] = useState(D.insuranceMonths);
  const [interestDays, setInterestDays] = useState(D.interestDays);
  const [other, setOther] = useState(D.other);
  useShareInputs({
    price: { value: price, set: setPrice },
    down: { value: down, set: setDown },
    rate: { value: rate, set: setRate },
    fee: { value: originationPct, set: setOriginationPct },
    appraisal: { value: appraisal, set: setAppraisal },
    title: { value: titleInsurance, set: setTitleInsurance },
    recording: { value: recording, set: setRecording },
    transfer: { value: transferPct, set: setTransferPct },
    taxmode: { value: taxMode, set: (v) => setTaxMode(v as TaxMode), options: ["pct", "usd"] },
    tax: { value: taxValue, set: setTaxValue },
    taxmonths: { value: taxMonths, set: setTaxMonths },
    insurance: { value: insuranceYearly, set: setInsuranceYearly },
    insmonths: { value: insuranceMonths, set: setInsuranceMonths },
    days: { value: interestDays, set: setInterestDays },
    other: { value: other, set: setOther },
  });
  const f = useFormat();
  const money = (n: number, d = 2) => fmtMoneyIn(n, USD, "USD", d, f.locale);
  const pct = (x: number) => `${f.num(x, 2)}%`;
  const dash = <>-</>;

  const input: ClosingInput = {
    price: num(price),
    downPayment: num(down),
    rate: num(rate),
    originationPct: num(originationPct),
    appraisal: num(appraisal),
    titleInsurance: num(titleInsurance),
    recording: num(recording),
    transferPct: num(transferPct),
    taxMode,
    taxValue: num(taxValue),
    taxMonths: num(taxMonths),
    insuranceYearly: num(insuranceYearly),
    insuranceMonths: num(insuranceMonths),
    interestDays: num(interestDays),
    other: num(other),
  };
  const problem = closingProblem(input);
  const r = closingCosts(input);
  const changed =
    num(originationPct) !== num(D.originationPct) ||
    num(appraisal) !== num(D.appraisal) ||
    num(titleInsurance) !== num(D.titleInsurance) ||
    num(recording) !== num(D.recording) ||
    num(transferPct) !== num(D.transferPct) ||
    taxMode !== D.taxMode ||
    num(taxValue) !== num(D.taxValue) ||
    num(taxMonths) !== num(D.taxMonths) ||
    num(insuranceYearly) !== num(D.insuranceYearly) ||
    num(insuranceMonths) !== num(D.insuranceMonths) ||
    num(interestDays) !== num(D.interestDays) ||
    num(other) !== num(D.other);

  const how: Record<string, string> = {
    lender: `${f.num(input.originationPct, 2)}% of the ${money(r.loan, 0)} loan`,
    appraisal: "Your quote",
    title: "Your quote",
    recording: "Your quote",
    transfer: `${f.num(input.transferPct, 2)}% of the price`,
    tax: `${f.num(input.taxMonths, 1)} months of ${money(r.yearlyTax, 0)} a year`,
    insurance: `${f.num(input.insuranceMonths, 1)} months of ${money(input.insuranceYearly, 0)} a year`,
    interest: `${f.num(input.interestDays, 0)} days at ${money(r.dailyInterest)} a day`,
    other: "Your figure",
  };

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <SliderField
            id="price"
            label="Home price"
            value={price}
            onChange={setPrice}
            min={0}
            max={1500000}
            step={1000}
            inputMax={1000000000}
            prefix={USD}
            bounds={["$0", "$1.5M"]}
          />
          <SliderField
            id="down"
            label="Down payment"
            value={down}
            onChange={setDown}
            min={0}
            max={500000}
            step={1000}
            inputMax={1000000000}
            prefix={USD}
            bounds={["$0", "$500K"]}
            hint={!problem ? <>Loan amount: <span id="loan-amount">{money(r.loan, 0)}</span></> : undefined}
          />
          <SliderField
            id="rate"
            label={
              <>
                Mortgage interest rate <span className="label-hint">% a year, for the prepaid interest</span>
              </>
            }
            value={rate}
            onChange={setRate}
            min={0}
            max={12}
            step={0.125}
            inputMax={30}
            suffix="%"
            bounds={["0%", "12%"]}
          />

          <MoreOptions changed={changed}>
            <p className="form-hint">
              The starting amounts are examples only. Replace them with the figures on your Loan Estimate or your own quotes.
            </p>
            <SliderField
              id="fee"
              label={
                <>
                  Lender origination fee <span className="label-hint">% of the loan</span>
                </>
              }
              value={originationPct}
              onChange={setOriginationPct}
              min={0}
              max={5}
              step={0.05}
              inputMax={10}
              suffix="%"
              bounds={["0%", "5%"]}
            />
            <SliderField id="appraisal" label="Appraisal" value={appraisal} onChange={setAppraisal} min={0} max={3000} step={25} inputMax={1000000} prefix={USD} bounds={["$0", "$3K"]} />
            <SliderField
              id="title"
              label={
                <>
                  Title insurance <span className="label-hint">and title search or settlement fees</span>
                </>
              }
              value={titleInsurance}
              onChange={setTitleInsurance}
              min={0}
              max={10000}
              step={50}
              inputMax={10000000}
              prefix={USD}
              bounds={["$0", "$10K"]}
            />
            <SliderField id="recording" label="Recording fees" value={recording} onChange={setRecording} min={0} max={1000} step={10} inputMax={1000000} prefix={USD} bounds={["$0", "$1K"]} />
            <SliderField
              id="transfer"
              label={
                <>
                  Transfer tax <span className="label-hint">% of the price; set by your state and county, 0 if none</span>
                </>
              }
              value={transferPct}
              onChange={setTransferPct}
              min={0}
              max={4}
              step={0.01}
              inputMax={10}
              suffix="%"
              bounds={["0%", "4%"]}
            />
            <div className="form-group">
              <label className="form-label" htmlFor="taxmode">
                Yearly property tax entered as
              </label>
              <Select id="taxmode" value={taxMode} onChange={(v) => setTaxMode(v as TaxMode)} options={TAX_MODES} ariaLabel="Property tax entered as" searchable={false} />
            </div>
            {taxMode === "pct" ? (
              <SliderField
                id="tax"
                label={
                  <>
                    Yearly property tax <span className="label-hint">% of the home price</span>
                  </>
                }
                value={taxValue}
                onChange={setTaxValue}
                min={0}
                max={4}
                step={0.01}
                inputMax={10}
                suffix="%"
                bounds={["0%", "4%"]}
              />
            ) : (
              <SliderField
                id="tax"
                label={
                  <>
                    Yearly property tax <span className="label-hint">dollars a year</span>
                  </>
                }
                value={taxValue}
                onChange={setTaxValue}
                min={0}
                max={30000}
                step={100}
                inputMax={10000000}
                prefix={USD}
                bounds={["$0", "$30K"]}
              />
            )}
            <SliderField
              id="taxmonths"
              label={
                <>
                  Months of property tax paid at closing <span className="label-hint">prepaid or into escrow</span>
                </>
              }
              value={taxMonths}
              onChange={setTaxMonths}
              min={0}
              max={12}
              step={1}
              inputMax={24}
              bounds={["0", "12"]}
            />
            <SliderField
              id="insurance"
              label={
                <>
                  Homeowners insurance <span className="label-hint">dollars a year</span>
                </>
              }
              value={insuranceYearly}
              onChange={setInsuranceYearly}
              min={0}
              max={10000}
              step={50}
              inputMax={10000000}
              prefix={USD}
              bounds={["$0", "$10K"]}
            />
            <SliderField
              id="insmonths"
              label="Months of insurance paid at closing"
              value={insuranceMonths}
              onChange={setInsuranceMonths}
              min={0}
              max={24}
              step={1}
              inputMax={24}
              bounds={["0", "24"]}
            />
            <SliderField
              id="days"
              label={
                <>
                  Days of prepaid interest <span className="label-hint">from closing to the end of that month</span>
                </>
              }
              value={interestDays}
              onChange={setInterestDays}
              min={0}
              max={31}
              step={1}
              inputMax={31}
              bounds={["0", "31"]}
            />
            <SliderField
              id="other"
              label={
                <>
                  Other costs <span className="label-hint">inspection, attorney, survey, HOA fees</span>
                </>
              }
              value={other}
              onChange={setOther}
              min={0}
              max={10000}
              step={50}
              inputMax={10000000}
              prefix={USD}
              bounds={["$0", "$10K"]}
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
            <div className="label">Total closing costs</div>
            <div className="value" id="total-costs">
              {problem ? dash : money(r.total)}
            </div>
          </div>
          {!problem && r.total > 0 && (
            <Donut
              id="cost-chart"
              format={(n) => money(n, 0)}
              segments={r.items.map((x) => ({ value: x.amount, color: ITEM_COLORS[x.key], label: SHORT[x.key] ?? x.label }))}
              legend={
                <ul className="donut-legend">
                  {r.items
                    .filter((x) => x.amount > 0)
                    .map((x) => (
                      <li key={x.key}>
                        <span className="chart-swatch" style={{ background: ITEM_COLORS[x.key] }} aria-hidden="true" />
                        {SHORT[x.key] ?? x.label}
                      </li>
                    ))}
                </ul>
              }
            />
          )}
          <div className="result-breakdown">
            <div className="result-row">
              <div className="key">As a share of the price</div>
              <div className="value" id="pct-of-price">
                {problem ? dash : pct(r.pctOfPrice)}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Down payment</div>
              <div className="value" id="down-payment">
                {problem ? dash : money(input.downPayment)}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Loan amount</div>
              <div className="value" id="loan">
                {problem ? dash : money(r.loan)}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Cash needed at closing</div>
              <div className="value" id="cash-to-close">
                {problem ? dash : money(r.cashToClose)}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {!problem && (
        <section className="calc-extra">
          <h2>Closing cost breakdown</h2>
          <div className="table-scroll">
            <table className="data-table" id="cost-table">
              <thead>
                <tr>
                  <th>Cost</th>
                  <th>Worked out as</th>
                  <th className="num">Amount</th>
                  <th className="num">Share of total</th>
                </tr>
              </thead>
              <tbody>
                {r.items.map((x) => (
                  <tr key={x.key}>
                    <td>{x.label}</td>
                    <td>{how[x.key]}</td>
                    <td className="num">{money(x.amount)}</td>
                    <td className="num">{r.total > 0 ? pct((x.amount / r.total) * 100) : "-"}</td>
                  </tr>
                ))}
                <tr>
                  <td>
                    <strong>Total closing costs</strong>
                  </td>
                  <td>{pct(r.pctOfPrice)} of the price</td>
                  <td className="num">
                    <strong>{money(r.total)}</strong>
                  </td>
                  <td className="num">{r.total > 0 ? pct(100) : "-"}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Cash needed at closing</strong>
                  </td>
                  <td>Down payment plus closing costs</td>
                  <td className="num">
                    <strong>{money(r.cashToClose)}</strong>
                  </td>
                  <td className="num">-</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}
    </>
  );
}
