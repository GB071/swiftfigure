"use client";

import { useState } from "react";
import { Donut } from "@/components/charts";
import { CurrencyPicker, CurrencySymbol, Money, Select, SliderField } from "@/components/controls";
import { CHART_COLORS } from "@/lib/charts";
import { num } from "@/lib/format";
import { cdMaturity } from "@/formulas/savings";

const FREQUENCIES = [
  { value: "4", label: "Quarterly" },
  { value: "12", label: "Monthly" },
  { value: "2", label: "Half-yearly" },
  { value: "1", label: "Yearly" },
];

export default function Calculator() {
  const [amount, setAmount] = useState("10000");
  const [rate, setRate] = useState("7");
  const [years, setYears] = useState("5");
  const [freq, setFreq] = useState("4");

  const P = num(amount);
  const { maturity, interest } = cdMaturity(P, num(rate), num(years), num(freq));

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <CurrencyPicker />
        <SliderField
          id="amount"
          label={
            <>
              Deposit amount <span className="label-hint"><CurrencySymbol /></span>
            </>
          }
          value={amount}
          onChange={setAmount}
          min={1000}
          max={1000000}
          step={1000}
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
          min={0.5}
          max={10}
          step={0.5}
          suffix="Yr"
          bounds={["0.5 Yr", "10 Yr"]}
        />
        <div className="form-group">
          <label className="form-label" htmlFor="freq">
            Compounding frequency
          </label>
          <Select id="freq" value={freq} onChange={setFreq} options={FREQUENCIES} ariaLabel="Compounding frequency" searchable={false} />
        </div>
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Maturity amount</div>
          <div className="value" id="fv">
            <Money value={maturity} decimals={2} />
          </div>
        </div>
        <Donut
          segments={[
            { value: P, color: CHART_COLORS.invested },
            { value: Math.max(interest, 0), color: CHART_COLORS.returns },
          ]}
        />
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Principal</div>
            <div className="value" id="invested">
              <Money value={P} decimals={2} />
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Interest earned</div>
            <div className="value" id="returns">
              <Money value={interest} decimals={2} />
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Total at maturity</div>
            <div className="value" id="total">
              <Money value={maturity} decimals={2} />
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
