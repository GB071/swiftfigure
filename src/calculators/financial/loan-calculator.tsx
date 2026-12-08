"use client";

import { useState } from "react";
import { Donut } from "@/components/charts";
import { CurrencyPicker, CurrencySymbol, Money, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { num } from "@/lib/format";
import { amortizingLoan } from "@/formulas/loan";
import { useShareInputs } from "@/lib/share-inputs";

export default function Calculator() {
  const [amount, setAmount] = useState("25000");
  const [rate, setRate] = useState("7.5");
  const [term, setTerm] = useState("5");
  useShareInputs({
    amount: { value: amount, set: setAmount },
    rate: { value: rate, set: setRate },
    years: { value: term, set: setTerm },
  });

  const P = num(amount);
  const { payment, total, interest } = amortizingLoan(P, num(rate), num(term));
  // No amount or no term: nothing to repay, so show dashes and a notice
  // rather than a $0 payment or a negative interest figure.
  const valid = P > 0 && num(term) > 0;
  const dash = <>-</>;

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <CurrencyPicker />
        <SliderField
          id="amount"
          label={
            <>
              Loan amount <span className="label-hint"><CurrencySymbol /></span>
            </>
          }
          value={amount}
          onChange={setAmount}
          min={1000}
          max={1000000}
          step={500}
          inputMin={100}
          inputMax={100000000}
          prefix="currency"
          bounds={["1K", "1M"]}
        />
        <SliderField
          id="rate"
          label={
            <>
              Interest rate <span className="label-hint">% per year</span>
            </>
          }
          value={rate}
          onChange={setRate}
          min={0}
          max={30}
          step={0.1}
          inputMax={100}
          suffix="%"
          bounds={["0%", "30%"]}
        />
        <SliderField
          id="tenure"
          label={
            <>
              Loan term <span className="label-hint">years</span>
            </>
          }
          value={term}
          onChange={setTerm}
          min={1}
          max={30}
          inputMax={50}
          suffix="Yr"
          bounds={["1 Yr", "30 Yr"]}
        />
        {!valid && (
          <Notice tone="warning" id="problem">
            Enter a loan amount and a loan term above zero.
          </Notice>
        )}
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Monthly payment</div>
          <div className="value" id="emi-value">
            {valid ? <Money value={payment} decimals={2} /> : dash}
          </div>
        </div>
        <Donut
          segments={[
            { value: valid ? P : 0, color: CHART_COLORS.invested },
            { value: valid ? Math.max(interest, 0) : 0, color: CHART_COLORS.returns },
          ]}
        />
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Amount borrowed</div>
            <div className="value" id="principal-value">
              <Money value={P} decimals={2} />
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Total interest</div>
            <div className="value" id="interest-value">
              {valid ? <Money value={interest} decimals={2} /> : dash}
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Total repaid</div>
            <div className="value" id="total-value">
              {valid ? <Money value={total} decimals={2} /> : dash}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
