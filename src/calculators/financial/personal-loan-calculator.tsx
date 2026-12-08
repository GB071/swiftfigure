"use client";

import { useState } from "react";
import { Donut } from "@/components/charts";
import { CurrencyPicker, Money, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { num } from "@/lib/format";
import { amortizingLoan } from "@/formulas/loan";

export default function Calculator() {
  const [amount, setAmount] = useState("10000");
  const [rate, setRate] = useState("12");
  const [term, setTerm] = useState("3");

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
        {!valid && (
          <Notice tone="warning" id="problem">
            Enter a loan amount and a loan term above zero.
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
          segments={[
            { value: valid ? P : 0, color: CHART_COLORS.invested },
            { value: valid ? Math.max(interest, 0) : 0, color: CHART_COLORS.returns },
          ]}
        />
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Principal</div>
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
        </div>
      </aside>
    </div>
  );
}
