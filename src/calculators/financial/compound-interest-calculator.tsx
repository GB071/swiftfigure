"use client";

import { useState } from "react";
import { Donut } from "@/components/charts";
import { CurrencyPicker, ModeTabs, Money, Select, SliderField } from "@/components/controls";
import { CHART_COLORS } from "@/lib/charts";
import { num } from "@/lib/format";
import { compoundInterest, type CompoundMode } from "@/formulas/savings";
import { useShareInputs } from "@/lib/share-inputs";

const FREQUENCIES = [
  { value: "1", label: "Yearly" },
  { value: "2", label: "Half-yearly" },
  { value: "4", label: "Quarterly" },
  { value: "12", label: "Monthly" },
  { value: "365", label: "Daily" },
];

export default function Calculator() {
  const [mode, setMode] = useState<CompoundMode>("lumpsum");
  const [amount, setAmount] = useState("10000");
  const [monthly, setMonthly] = useState("200");
  const [rate, setRate] = useState("8");
  const [years, setYears] = useState("10");
  const [freq, setFreq] = useState("4");
  useShareInputs({
    mode: { value: mode, set: (v) => setMode(v as CompoundMode), options: ["lumpsum", "both"] },
    amount: { value: amount, set: setAmount },
    monthly: { value: monthly, set: setMonthly },
    rate: { value: rate, set: setRate },
    years: { value: years, set: setYears },
    freq: { value: freq, set: setFreq, options: FREQUENCIES.map((o) => o.value) },
  });

  const { total, deposited, interest } = compoundInterest(mode, num(amount), num(monthly), num(rate), num(years), num(freq));

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <CurrencyPicker />
        <ModeTabs
          ariaLabel="Deposit type"
          value={mode}
          onChange={setMode}
          modes={[
            { value: "lumpsum", label: "Lump sum only" },
            { value: "both", label: "Lump sum + monthly" },
          ]}
        />
        <SliderField
          id="amount"
          label={mode === "both" ? "Starting principal" : "Principal amount"}
          value={amount}
          onChange={setAmount}
          min={0}
          max={1000000}
          step={100}
          prefix="currency"
          bounds={["0", "1M"]}
        />
        {mode === "both" && (
          <SliderField
            id="monthly"
            label={
              <>
                Monthly contribution <span className="label-hint">added at the start of each month</span>
              </>
            }
            value={monthly}
            onChange={setMonthly}
            min={0}
            max={10000}
            step={50}
            prefix="currency"
            bounds={["0", "10K"]}
          />
        )}
        <SliderField
          id="rate"
          label="Interest rate"
          value={rate}
          onChange={setRate}
          min={0.1}
          max={30}
          step={0.1}
          suffix="%"
          bounds={["0.1%", "30%"]}
        />
        <SliderField
          id="years"
          label="Time period"
          value={years}
          onChange={setYears}
          min={1}
          max={50}
          suffix="Yr"
          bounds={["1 Yr", "50 Yr"]}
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
          <div className="label">Final amount</div>
          <div className="value" id="fv">
            <Money value={total} decimals={2} />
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
            <div className="key" id="depLabel">
              {mode === "both" ? "Total deposited" : "Principal"}
            </div>
            <div className="value" id="invested">
              <Money value={deposited} decimals={2} />
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Compound interest</div>
            <div className="value" id="returns">
              <Money value={interest} decimals={2} />
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Total</div>
            <div className="value" id="total">
              <Money value={total} decimals={2} />
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
