"use client";

import { useState } from "react";
import { OverTimeChart } from "@/components/charts";
import { CurrencyPicker, ModeTabs, Money, MoreOptions, Select, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useCurrency, useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import {
  FREQUENCIES,
  businessLoan,
  businessLoanProblem,
  businessLoanSchedule,
  type BusinessLoanInput,
  type FeePaid,
  type FeeType,
  type Frequency,
} from "@/formulas/business-loan";

type TermUnit = "years" | "months";
const FREQUENCY_OPTIONS = (Object.keys(FREQUENCIES) as Frequency[]).map((k) => ({ value: k, label: FREQUENCIES[k].label }));

export default function Calculator() {
  const [amount, setAmount] = useState("100000");
  const [rate, setRate] = useState("9");
  const [termUnit, setTermUnit] = useState<TermUnit>("years");
  const [term, setTerm] = useState("5");
  const [frequency, setFrequency] = useState<Frequency>("monthly");
  const [fee, setFee] = useState("0");
  const [feeType, setFeeType] = useState<FeeType>("percent");
  const [feePaid, setFeePaid] = useState<FeePaid>("upfront");
  useShareInputs({
    amount: { value: amount, set: setAmount },
    rate: { value: rate, set: setRate },
    unit: { value: termUnit, set: (v) => setTermUnit(v as TermUnit), options: ["years", "months"] },
    term: { value: term, set: setTerm },
    freq: { value: frequency, set: (v) => setFrequency(v as Frequency), options: Object.keys(FREQUENCIES) },
    fee: { value: fee, set: setFee },
    feetype: { value: feeType, set: (v) => setFeeType(v as FeeType), options: ["percent", "amount"] },
    feepaid: { value: feePaid, set: (v) => setFeePaid(v as FeePaid), options: ["upfront", "financed"] },
  });
  const f = useFormat();
  const { symbol } = useCurrency();

  const changeTermUnit = (u: TermUnit) => {
    if (u === termUnit) return;
    const t = num(term);
    setTerm(String(u === "months" ? Math.round(t * 12) : Math.round((t / 12) * 100) / 100));
    setTermUnit(u);
  };

  const input: BusinessLoanInput = {
    amount: num(amount),
    ratePct: num(rate),
    years: termUnit === "years" ? num(term) : num(term) / 12,
    frequency,
    fee: num(fee),
    feeType,
    feePaid,
  };
  const problem = businessLoanProblem(input);
  const r = businessLoan(input);
  const rows = problem ? [] : businessLoanSchedule(input);
  const hasFee = r.fee > 0;
  const dash = <>-</>;
  const per = FREQUENCIES[frequency].noun;

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <CurrencyPicker />
          <SliderField
            id="amount"
            label="Loan amount"
            value={amount}
            onChange={setAmount}
            min={0}
            max={1000000}
            step={1000}
            inputMax={1000000000}
            prefix="currency"
            bounds={["0", "1M"]}
          />
          <SliderField
            id="rate"
            label={
              <>
                Interest rate <span className="label-hint">per year</span>
              </>
            }
            value={rate}
            onChange={setRate}
            min={0}
            max={40}
            step={0.05}
            inputMax={100}
            suffix="%"
            bounds={["0%", "40%"]}
          />
          <ModeTabs
            ariaLabel="Loan term in"
            value={termUnit}
            onChange={changeTermUnit}
            modes={[
              { value: "years", label: "Term in years" },
              { value: "months", label: "Term in months" },
            ]}
          />
          <SliderField
            id="term"
            label={
              <>
                Loan term <span className="label-hint">{termUnit}</span>
              </>
            }
            value={term}
            onChange={setTerm}
            min={0}
            max={termUnit === "years" ? 25 : 120}
            step={termUnit === "years" ? 0.5 : 1}
            inputMax={termUnit === "years" ? 40 : 480}
            bounds={termUnit === "years" ? ["0", "25"] : ["0", "120"]}
          />

          <MoreOptions changed={num(fee) !== 0 || frequency !== "monthly"}>
            <div className="form-group">
              <label className="form-label" htmlFor="freq">
                How often you pay
              </label>
              <Select
                id="freq"
                value={frequency}
                onChange={(v) => setFrequency(v as Frequency)}
                options={FREQUENCY_OPTIONS}
                ariaLabel="Payment frequency"
                searchable={false}
              />
            </div>
            <ModeTabs
              ariaLabel="Fee given as"
              value={feeType}
              onChange={setFeeType}
              modes={[
                { value: "percent", label: "Fee as %" },
                { value: "amount", label: "Fee as amount" },
              ]}
            />
            <SliderField
              id="fee"
              label={
                <>
                  Upfront fee <span className="label-hint">origination, arrangement or guarantee fee</span>
                </>
              }
              value={fee}
              onChange={setFee}
              min={0}
              max={feeType === "percent" ? 10 : 10000}
              step={feeType === "percent" ? 0.05 : 50}
              inputMax={feeType === "percent" ? 100 : 100000000}
              prefix={feeType === "amount" ? "currency" : undefined}
              suffix={feeType === "percent" ? "%" : undefined}
              bounds={feeType === "percent" ? ["0%", "10%"] : ["0", "10K"]}
            />
            <ModeTabs
              ariaLabel="How the fee is paid"
              value={feePaid}
              onChange={setFeePaid}
              modes={[
                { value: "upfront", label: "Fee paid upfront" },
                { value: "financed", label: "Fee added to loan" },
              ]}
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
            <div className="label">Payment every {per}</div>
            <div className="value" id="payment">
              {problem ? dash : <Money value={r.payment} decimals={2} />}
            </div>
          </div>
          <div className="result-breakdown">
            <div className="result-row">
              <div className="key">Number of payments</div>
              <div className="value" id="payments">
                {problem ? dash : f.num(r.n)}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">{hasFee && feePaid === "financed" ? "Amount repaid (loan plus fee)" : "Loan amount"}</div>
              <div className="value" id="principal">
                {problem ? dash : <Money value={r.principal} decimals={2} />}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Total interest</div>
              <div className="value" id="interest">
                {problem ? dash : <Money value={r.interest} decimals={2} />}
              </div>
            </div>
            {!problem && hasFee && (
              <div className="result-row">
                <div className="key">{feePaid === "upfront" ? "Fee paid upfront" : "Fee added to the loan"}</div>
                <div className="value" id="fee-amount">
                  <Money value={r.fee} decimals={2} />
                </div>
              </div>
            )}
            <div className="result-row total">
              <div className="key">Total cost {hasFee ? "including fees" : "of the loan"}</div>
              <div className="value" id="total-cost">
                {problem ? dash : <Money value={r.totalCost} decimals={2} />}
              </div>
            </div>
            {!problem && hasFee && (
              <>
                <div className="result-row">
                  <div className="key">Money you receive</div>
                  <div className="value" id="received">
                    <Money value={r.received} decimals={2} />
                  </div>
                </div>
                <div className="result-row">
                  <div className="key">Effective yearly rate with the fee (US APR method)</div>
                  <div className="value" id="effective-rate">
                    {f.num(r.effectiveRatePct, 2)}%
                  </div>
                </div>
                <div className="result-row">
                  <div className="key">Effective yearly rate with the fee (UK and EU APR method)</div>
                  <div className="value" id="effective-rate-uk">
                    {f.num(r.effectiveAnnualPct, 2)}%
                  </div>
                </div>
              </>
            )}
          </div>
        </aside>
      </div>

      {!problem && rows.length > 0 && (
        <section className="calc-extra">
          <h2>Year-by-year repayment</h2>
          <OverTimeChart
            title="Principal and interest paid each year, with the balance left"
            labels={rows.map((row) => String(row.year))}
            bars={[
              { label: "Principal", color: CHART_COLORS.invested, values: rows.map((row) => row.principalPaid) },
              { label: "Interest", color: CHART_COLORS.returns, values: rows.map((row) => row.interestPaid) },
            ]}
            line={{ label: "Balance", color: CHART_COLORS.third, values: rows.map((row) => row.balance) }}
            start={rows.length ? { line: rows[0].balance + rows[0].principalPaid } : undefined}
            period="Year"
            prefix={symbol}
          />
          <div className="table-scroll">
            <table className="data-table" id="schedule-table">
              <thead>
                <tr>
                  <th className="num">Year</th>
                  <th className="num">Principal paid</th>
                  <th className="num">Interest paid</th>
                  <th className="num">Balance at year end</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.year}>
                    <td className="num">{row.year}</td>
                    <td className="num">{f.money(row.principalPaid, 2)}</td>
                    <td className="num">{f.money(row.interestPaid, 2)}</td>
                    <td className="num">{f.money(Math.max(0, row.balance), 2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </>
  );
}
