"use client";

import { useState } from "react";
import { Donut } from "@/components/charts";
import { CurrencyPicker, CurrencySymbol, ModeTabs, Money, SliderField } from "@/components/controls";
import { CHART_COLORS } from "@/lib/charts";
import { num } from "@/lib/format";
import { mutualFundLumpSum, mutualFundMonthly } from "@/formulas/savings";

type Mode = "monthly" | "lumpsum";

export default function Calculator() {
  const [mode, setMode] = useState<Mode>("monthly");
  const [amount, setAmount] = useState("500");
  const [lump, setLump] = useState("10000");
  const [rate, setRate] = useState("7");
  const [years, setYears] = useState("10");

  const { fv, invested } =
    mode === "monthly" ? mutualFundMonthly(num(amount), num(rate), num(years)) : mutualFundLumpSum(num(lump), num(rate), num(years));
  const returns = fv - invested;

  const sym = (
    <span className="label-hint">
      <CurrencySymbol />
    </span>
  );

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <CurrencyPicker />
        <ModeTabs
          ariaLabel="Investment mode"
          value={mode}
          onChange={setMode}
          modes={[
            { value: "monthly", label: "Monthly" },
            { value: "lumpsum", label: "Lump sum" },
          ]}
        />
        {mode === "monthly" && (
          <SliderField
            id="amount"
            label={<>Monthly investment {sym}</>}
            value={amount}
            onChange={setAmount}
            min={0}
            max={10000}
            step={50}
            prefix="currency"
            bounds={["0", "10K"]}
          />
        )}
        {mode === "lumpsum" && (
          <SliderField
            id="lump"
            label={<>Total investment {sym}</>}
            value={lump}
            onChange={setLump}
            min={0}
            max={1000000}
            step={1000}
            prefix="currency"
            bounds={["0", "1M"]}
          />
        )}
        <SliderField
          id="rate"
          label={
            <>
              Expected return <span className="label-hint">% per year</span>
            </>
          }
          value={rate}
          onChange={setRate}
          min={1}
          max={30}
          step={0.1}
          suffix="%"
          bounds={["1%", "30%"]}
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
          max={40}
          suffix="Yr"
          bounds={["1 Yr", "40 Yr"]}
        />
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Future value</div>
          <div className="value" id="fv">
            <Money value={Math.round(fv)} />
          </div>
        </div>
        <Donut
          segments={[
            { value: invested, color: CHART_COLORS.invested },
            { value: Math.max(returns, 0), color: CHART_COLORS.returns },
          ]}
        />
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Invested amount</div>
            <div className="value" id="invested">
              <Money value={Math.round(invested)} />
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Estimated returns</div>
            <div className="value" id="returns">
              <Money value={Math.round(returns)} />
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Total value</div>
            <div className="value" id="total">
              <Money value={Math.round(fv)} />
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
