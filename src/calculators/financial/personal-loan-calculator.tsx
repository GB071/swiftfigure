"use client";

import { useState } from "react";
import { Donut, OverTimeChart } from "@/components/charts";
import { CurrencyPicker, ModeTabs, Money, MoreOptions, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useCurrency, useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import { businessLoan, type FeePaid, type FeeType } from "@/formulas/business-loan";
import { loanYearByYear } from "@/formulas/loan";

export default function Calculator() {
  const [amount, setAmount] = useState("10000");
  const [rate, setRate] = useState("12");
  const [term, setTerm] = useState("3");
  // Added 2026-12-10: origination fee, taken from the loan (you receive less,
  // the usual US practice) or added to it, and the APR it produces.
  const [fee, setFee] = useState("0");
  const [feeType, setFeeType] = useState<FeeType>("percent");
  const [feePaid, setFeePaid] = useState<FeePaid>("upfront");

  // Same maths as the Business Loan Calculator, monthly payments.
  const r = businessLoan({ amount: num(amount), ratePct: num(rate), years: num(term), frequency: "monthly", fee: num(fee), feeType, feePaid });
  const hasFee = r.fee > 0;
  /** What the payments repay: the amount, plus the fee if it is added to the loan. */
  const P = r.principal;
  const { payment, totalPaid: total, interest } = r;
  const feeProblem =
    !(num(fee) >= 0) || (feeType === "percent" && num(fee) > 100)
      ? "Enter a fee between 0 and 100%."
      : feePaid === "upfront" && r.fee >= num(amount) && num(amount) > 0
        ? "The fee must be less than the loan amount."
        : null;
  // No amount or no term: nothing to repay, so show dashes and a notice
  // rather than a $0 payment or a negative interest figure.
  const valid = num(amount) > 0 && num(term) > 0 && !feeProblem;
  const dash = <>-</>;
  const f = useFormat();
  const { symbol } = useCurrency();
  // Same loan maths as the result; empty for a term that is not whole months.
  const yearly = valid ? loanYearByYear(P, num(rate), num(term)) : [];
  const sumPrincipal = yearly.reduce((s, y) => s + y.principalPaid, 0);
  const sumInterest = yearly.reduce((s, y) => s + y.interestPaid, 0);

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
          min={1000}
          max={100000}
          step={500}
          prefix="currency"
          bounds={["1K", "100K"]}
        />
        <SliderField
          id="rate"
          label="Interest rate"
          value={rate}
          onChange={setRate}
          min={1}
          max={30}
          step={0.05}
          suffix="%"
          bounds={["1%", "30%"]}
        />
        <SliderField
          id="tenure"
          label="Loan term"
          value={term}
          onChange={setTerm}
          min={1}
          max={7}
          suffix="Yr"
          bounds={["1 Yr", "7 Yr"]}
        />
        <MoreOptions changed={num(fee) !== 0}>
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
                Origination fee <span className="label-hint">also called an arrangement or processing fee</span>
              </>
            }
            value={fee}
            onChange={setFee}
            min={0}
            max={feeType === "percent" ? 12 : 5000}
            step={feeType === "percent" ? 0.05 : 25}
            inputMax={feeType === "percent" ? 100 : 100000000}
            prefix={feeType === "amount" ? "currency" : undefined}
            suffix={feeType === "percent" ? "%" : undefined}
            bounds={feeType === "percent" ? ["0%", "12%"] : ["0", "5K"]}
          />
          <ModeTabs
            ariaLabel="How the fee is paid"
            value={feePaid}
            onChange={setFeePaid}
            modes={[
              { value: "upfront", label: "Taken from the loan" },
              { value: "financed", label: "Added to the loan" },
            ]}
          />
        </MoreOptions>
        {!valid && (
          <Notice tone="warning" id="problem">
            {feeProblem ?? "Enter a loan amount and a loan term above zero."}
          </Notice>
        )}
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Monthly payment</div>
          <div className="value" id="emi">
            {valid ? <Money value={payment} decimals={2} /> : dash}
          </div>
        </div>
        <Donut
          money={true}
          segments={[
            { value: valid ? P : 0, color: CHART_COLORS.invested, label: "Amount borrowed" },
            { value: valid ? Math.max(interest, 0) : 0, color: CHART_COLORS.returns, label: "Total interest" },
          ]}
        />
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">{hasFee && feePaid === "financed" ? "Amount repaid (loan plus fee)" : "Principal"}</div>
            <div className="value" id="principal">
              <Money value={P} decimals={2} />
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Total interest</div>
            <div className="value" id="interest">
              {valid ? <Money value={interest} decimals={2} /> : dash}
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Total amount</div>
            <div className="value" id="total">
              {valid ? <Money value={total} decimals={2} /> : dash}
            </div>
          </div>
          {valid && hasFee && (
            <>
              <div className="result-row">
                <div className="key">{feePaid === "upfront" ? "Fee taken from the loan" : "Fee added to the loan"}</div>
                <div className="value" id="fee-amount">
                  <Money value={r.fee} decimals={2} />
                </div>
              </div>
              <div className="result-row">
                <div className="key">Money you receive</div>
                <div className="value" id="received">
                  <Money value={r.received} decimals={2} />
                </div>
              </div>
              <div className="result-row">
                <div className="key">APR with the fee (US method)</div>
                <div className="value" id="apr">
                  {f.num(r.effectiveRatePct, 2)}%
                </div>
              </div>
              <div className="result-row">
                <div className="key">APR with the fee (UK and EU method)</div>
                <div className="value" id="apr-uk">
                  {f.num(r.effectiveAnnualPct, 2)}%
                </div>
              </div>
            </>
          )}
        </div>
      </aside>
    </div>

    {yearly.length > 0 && (
      <section className="calc-extra">
        <h2>Year-by-year repayments</h2>
        <OverTimeChart
          title="Principal and interest paid each year, and the balance owed"
          labels={yearly.map((y) => String(y.year))}
          bars={[
            { label: "Principal paid", color: CHART_COLORS.invested, values: yearly.map((y) => y.principalPaid) },
            { label: "Interest paid", color: CHART_COLORS.returns, values: yearly.map((y) => y.interestPaid) },
          ]}
          line={{ label: "Balance", color: CHART_COLORS.third, values: yearly.map((y) => y.balance) }}
          start={{ line: P }}
          period="Year"
          prefix={symbol}
        />
        <div className="table-scroll">
          <table className="data-table" id="schedule">
            <thead>
              <tr>
                <th>Year</th>
                <th className="num">Principal paid</th>
                <th className="num">Interest paid</th>
                <th className="num">Balance</th>
              </tr>
            </thead>
            <tbody>
              {yearly.map((row) => (
                <tr key={row.year}>
                  <td>{row.year}</td>
                  <td className="num">{f.money(row.principalPaid, 2)}</td>
                  <td className="num">{f.money(row.interestPaid, 2)}</td>
                  <td className="num">{f.money(Math.max(0, row.balance), 2)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">Total</th>
                <td className="num" id="schedule-principal">{f.money(sumPrincipal, 2)}</td>
                <td className="num" id="schedule-interest">{f.money(sumInterest, 2)}</td>
                <td className="num"></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    )}
    </>
  );
}
