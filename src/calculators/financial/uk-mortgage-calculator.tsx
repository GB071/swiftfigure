"use client";

import { useState } from "react";
import { OverTimeChart } from "@/components/charts";
import { ModeTabs, MoreOptions, Select, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useFormat } from "@/lib/currency";
import { fmtMoneyIn, num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import {
  depositAmount,
  ukMortgage,
  ukMortgageProblem,
  type DepositMode,
  type FeeMode,
  type UkMortgageInput,
  type UkMortgageType,
} from "@/formulas/uk-mortgage";

// A UK page: pounds fixed, no currency picker.
const GBP = "£";

const DEALS = [
  { value: "0", label: "No deal: one rate for the whole term" },
  { value: "2", label: "2-year fixed rate" },
  { value: "5", label: "5-year fixed rate" },
];

/** Short string for a derived input value (no float noise). */
const str = (x: number, dp = 2) => String(+Math.max(0, x).toFixed(dp));

export default function Calculator() {
  const [price, setPrice] = useState("300000");
  const [depMode, setDepModeState] = useState<DepositMode>("percent");
  const [deposit, setDeposit] = useState("10");
  const [rate, setRate] = useState("4.5");
  const [term, setTerm] = useState("25");
  const [type, setType] = useState<UkMortgageType>("repayment");
  const [deal, setDeal] = useState("5");
  const [revert, setRevert] = useState("7.5");
  const [fee, setFee] = useState("0");
  const [feeMode, setFeeMode] = useState<FeeMode>("add");
  useShareInputs({
    price: { value: price, set: setPrice },
    deptype: { value: depMode, set: (v) => setDepModeState(v as DepositMode), options: ["percent", "amount"] },
    deposit: { value: deposit, set: setDeposit },
    rate: { value: rate, set: setRate },
    years: { value: term, set: setTerm },
    type: { value: type, set: (v) => setType(v as UkMortgageType), options: ["repayment", "interest-only"] },
    deal: { value: deal, set: setDeal, options: DEALS.map((d) => d.value) },
    revert: { value: revert, set: setRevert },
    fee: { value: fee, set: setFee },
    feetype: { value: feeMode, set: (v) => setFeeMode(v as FeeMode), options: ["add", "upfront"] },
  });

  const { locale, num: fnum } = useFormat();
  const money = (n: number, d = 2) => fmtMoneyIn(n, GBP, "GBP", d, locale);
  const pct = (n: number) => `${fnum(n, +n.toFixed(2) % 1 ? 2 : 0)}%`;

  const P = num(price);
  const depositGBP = depositAmount(depMode, num(deposit), P);
  const setDepMode = (m: DepositMode) => {
    if (m === depMode) return;
    setDeposit(m === "amount" ? str(depositGBP) : str(P > 0 ? (depositGBP / P) * 100 : 0));
    setDepModeState(m);
  };

  const dealYears = num(deal);
  const input: UkMortgageInput = {
    price: P,
    deposit: depositGBP,
    ratePct: num(rate),
    revertRatePct: num(revert),
    dealYears,
    years: num(term),
    type,
    fee: num(fee),
    feeMode,
  };
  const problem = ukMortgageProblem(input);
  const r = ukMortgage(input);
  const io = type === "interest-only";
  const dash = "-";
  const yearsLabel = r.yearly.map((y) => String(y.year));

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <SliderField
            id="price"
            label="Property price"
            value={price}
            onChange={setPrice}
            min={50000}
            max={2000000}
            step={5000}
            inputMin={0}
            inputMax={1000000000}
            prefix={GBP}
            bounds={["£50K", "£2M"]}
          />
          <div className="form-group" style={{ marginBottom: 0 }}>
            <ModeTabs
              ariaLabel="Deposit as"
              value={depMode}
              onChange={setDepMode}
              modes={[
                { value: "percent", label: "Deposit %" },
                { value: "amount", label: "Deposit £" },
              ]}
            />
          </div>
          {depMode === "percent" ? (
            <SliderField
              id="deposit"
              label={
                <>
                  Deposit <span className="label-hint">% of the price ({money(depositGBP, 0)})</span>
                </>
              }
              value={deposit}
              onChange={setDeposit}
              min={0}
              max={50}
              step={0.5}
              inputMax={100}
              suffix="%"
              bounds={["0%", "50%"]}
            />
          ) : (
            <SliderField
              id="deposit"
              label={
                <>
                  Deposit <span className="label-hint">{P > 0 ? `${+((depositGBP / P) * 100).toFixed(2)}% of the price` : ""}</span>
                </>
              }
              value={deposit}
              onChange={setDeposit}
              min={0}
              max={500000}
              step={1000}
              inputMax={1000000000}
              prefix={GBP}
              bounds={["£0", "£500K"]}
            />
          )}
          <SliderField
            id="rate"
            label={
              <>
                Interest rate <span className="label-hint">{dealYears > 0 ? `fixed for ${dealYears} years` : "for the whole term"}</span>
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
          <SliderField
            id="term"
            label="Mortgage term"
            value={term}
            onChange={setTerm}
            min={1}
            max={40}
            inputMax={40}
            suffix="Yr"
            bounds={["1 Yr", "40 Yr"]}
          />
          <Notice tone="info" id="rate-note">
            The rates are examples, not offers. Enter the rates from a lender&apos;s quote or a comparison site.
          </Notice>

          <MoreOptions changed={type !== "repayment" || deal !== "5" || revert !== "7.5" || num(fee) !== 0}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <ModeTabs
                ariaLabel="Mortgage type"
                value={type}
                onChange={setType}
                modes={[
                  { value: "repayment", label: "Repayment" },
                  { value: "interest-only", label: "Interest-only" },
                ]}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="deal">
                Introductory deal
              </label>
              <Select id="deal" value={deal} onChange={setDeal} options={DEALS} ariaLabel="Introductory deal" searchable={false} />
            </div>
            {dealYears > 0 && (
              <SliderField
                id="revert"
                label={
                  <>
                    Rate after the deal ends <span className="label-hint">the lender&apos;s revert rate (standard variable rate)</span>
                  </>
                }
                value={revert}
                onChange={setRevert}
                min={0}
                max={12}
                step={0.05}
                inputMax={30}
                suffix="%"
                bounds={["0%", "12%"]}
              />
            )}
            <SliderField
              id="fee"
              label={
                <>
                  Arrangement fee <span className="label-hint">product fee charged by the lender</span>
                </>
              }
              value={fee}
              onChange={setFee}
              min={0}
              max={3000}
              step={50}
              inputMax={1000000}
              prefix={GBP}
              bounds={["£0", "£3K"]}
            />
            {num(fee) > 0 && (
              <div className="form-group" style={{ marginBottom: 0 }}>
                <ModeTabs
                  ariaLabel="Arrangement fee"
                  value={feeMode}
                  onChange={setFeeMode}
                  modes={[
                    { value: "add", label: "Add fee to the loan" },
                    { value: "upfront", label: "Pay fee upfront" },
                  ]}
                />
              </div>
            )}
          </MoreOptions>

          {problem && (
            <Notice tone="warning" id="problem">
              {problem}
            </Notice>
          )}
        </div>

        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">{r.hasRevert ? `Monthly payment for the first ${dealYears} years` : "Monthly payment"}</div>
            <div className="value" id="monthly-payment">
              {problem ? dash : money(r.paymentDeal)}
            </div>
            {!problem && r.hasRevert && (
              <div className="form-hint" id="after-note">
                Then {money(r.paymentAfter)} a month at {pct(input.revertRatePct)} for the remaining {fnum((r.months - r.dealMonths) / 12, 0)} years.
              </div>
            )}
          </div>
          <div className="result-breakdown">
            {r.hasRevert && (
              <>
                <div className="result-row">
                  <div className="key">During the deal ({pct(input.ratePct)})</div>
                  <div className="value" id="payment-deal">
                    {problem ? dash : money(r.paymentDeal)}
                  </div>
                </div>
                <div className="result-row">
                  <div className="key">After the deal ({pct(input.revertRatePct)})</div>
                  <div className="value" id="payment-after">
                    {problem ? dash : money(r.paymentAfter)}
                  </div>
                </div>
                {!io && (
                  <div className="result-row">
                    <div className="key">Still owed when the deal ends</div>
                    <div className="value" id="deal-end-balance">
                      {problem ? dash : money(r.balanceAtDealEnd)}
                    </div>
                  </div>
                )}
              </>
            )}
            <div className="result-row principal">
              <div className="key">Loan amount</div>
              <div className="value" id="loan-amount">
                {problem ? dash : money(r.loan)}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Loan-to-value (LTV)</div>
              <div className="value" id="ltv">
                {problem ? dash : pct(r.ltvPct)}
              </div>
            </div>
            {!problem && r.feeAdded + r.feeUpfront > 0 && (
              <div className="result-row">
                <div className="key">Arrangement fee {r.feeAdded > 0 ? "(added to the loan)" : "(paid upfront)"}</div>
                <div className="value" id="fee-value">
                  {money(r.feeAdded + r.feeUpfront)}
                </div>
              </div>
            )}
            <div className="result-row interest">
              <div className="key">Total interest</div>
              <div className="value" id="total-interest">
                {problem ? dash : money(r.interest)}
              </div>
            </div>
            {io && (
              <div className="result-row">
                <div className="key">Loan still owed at the end</div>
                <div className="value" id="owed-at-end">
                  {problem ? dash : money(r.owedAtEnd)}
                </div>
              </div>
            )}
            <div className="result-row total">
              <div className="key">Total repaid{io ? " (including the loan at the end)" : ""}</div>
              <div className="value" id="total-paid">
                {problem ? dash : money(r.totalPaid)}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {!problem && (
        <section className="calc-extra embed-hide">
          <h2>Year-by-year repayments</h2>
          {io && (
            <p id="io-note">
              On interest-only, the monthly payments cover the interest and the balance stays the same. The {money(r.owedAtEnd)} loan
              must be repaid at the end of the term, from savings, an investment, a sale or another plan.
            </p>
          )}
          <OverTimeChart
            title="Mortgage repayments and balance by year"
            labels={yearsLabel}
            bars={[
              { label: "Principal repaid", color: CHART_COLORS.invested, values: r.yearly.map((y) => y.principalPaid) },
              { label: "Interest", color: CHART_COLORS.returns, values: r.yearly.map((y) => y.interestPaid) },
            ]}
            line={{ label: "Balance owed", color: CHART_COLORS.third, values: r.yearly.map((y) => y.balance) }}
            start={r.yearly.length ? { line: r.yearly[0].balance + r.yearly[0].principalPaid } : undefined}
            period="Year"
            prefix={GBP}
          />
          <div className="table-scroll">
            <table className="data-table" id="schedule">
              <thead>
                <tr>
                  <th>Year</th>
                  <th className="num">Paid in the year</th>
                  <th className="num">Principal repaid</th>
                  <th className="num">Interest</th>
                  <th className="num">Balance owed</th>
                </tr>
              </thead>
              <tbody>
                {r.yearly.map((row) => (
                  <tr key={row.year}>
                    <td>{row.year}</td>
                    <td className="num">{money(row.payments)}</td>
                    <td className="num">{money(row.principalPaid)}</td>
                    <td className="num">{money(row.interestPaid)}</td>
                    <td className="num">{money(Math.max(0, row.balance))}</td>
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
