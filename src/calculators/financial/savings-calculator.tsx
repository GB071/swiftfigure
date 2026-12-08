"use client";

import { useState } from "react";
import { Donut } from "@/components/charts";
import { CurrencyPicker, CurrencySymbol, Money, SliderField } from "@/components/controls";
import { CHART_COLORS } from "@/lib/charts";
import { num } from "@/lib/format";
import { regularSavings } from "@/formulas/savings";

export default function Calculator() {
  const [amount, setAmount] = useState("200");
  const [rate, setRate] = useState("7");
  const [years, setYears] = useState("5");

  const { maturity, deposited, interest } = regularSavings(num(amount), num(rate), num(years));

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <CurrencyPicker />
        <SliderField
          id="amount"
          label={
            <>
              Monthly deposit <span className="label-hint"><CurrencySymbol /></span>
            </>
          }
          value={amount}
          onChange={setAmount}
          min={10}
          max={10000}
          step={10}
          prefix="currency"
          bounds={["10", "10K"]}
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
          min={1}
          max={15}
          step={0.1}
          suffix="%"
          bounds={["1%", "15%"]}
        />
        <SliderField
          id="years"
          label={
            <>
              Time period <span className="label-hint">years</span>
            </>
          }
          value={years}
          onChange={setYears}
          min={1}
          max={10}
          suffix="Yr"
          bounds={["1 Yr", "10 Yr"]}
        />
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Final balance</div>
          <div className="value" id="fv">
            <Money value={maturity} decimals={2} />
          </div>
        </div>
        <Donut
          segments={[
            { value: deposited, color: CHART_COLORS.invested },
            { value: Math.max(interest, 0), color: CHART_COLORS.returns },
          ]}
        />
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Total deposited</div>
            <div className="value" id="invested">
              <Money value={deposited} decimals={2} />
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Interest earned</div>
            <div className="value" id="returns">
              <Money value={interest} decimals={2} />
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Total balance</div>
            <div className="value" id="total">
              <Money value={maturity} decimals={2} />
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
