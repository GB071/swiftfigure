"use client";

import { useState } from "react";
import { Donut } from "@/components/charts";
import { CurrencyPicker, CurrencySymbol, ModeTabs, Money, SliderField } from "@/components/controls";
import { CHART_COLORS } from "@/lib/charts";
import { useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import { fundCostOf, fundWithFees, type FundInput } from "@/formulas/savings";

type Mode = "monthly" | "lumpsum";

export default function Calculator() {
  const [mode, setMode] = useState<Mode>("monthly");
  const [amount, setAmount] = useState("500");
  const [lump, setLump] = useState("10000");
  const [rate, setRate] = useState("7");
  const [years, setYears] = useState("10");
  const [fee, setFee] = useState("0.5");
  useShareInputs({
    mode: { value: mode, set: (v) => setMode(v as Mode), options: ["monthly", "lumpsum"] },
    amount: { value: amount, set: setAmount },
    lump: { value: lump, set: setLump },
    rate: { value: rate, set: setRate },
    years: { value: years, set: setYears },
    fee: { value: fee, set: setFee },
  });
  const f = useFormat();

  const input: FundInput = {
    mode,
    monthly: num(amount),
    lump: num(lump),
    ratePct: num(rate),
    years: num(years),
    feePct: num(fee),
  };
  const { fv, invested } = fundWithFees(input);
  const returns = fv - invested;
  const cost = fundCostOf(input);
  const hasCosts = input.feePct !== 0;

  // Year by year: value after costs against the same fund with no costs.
  const rows: { year: number; after: number; noCost: number }[] = [];
  if (hasCosts && input.years > 0) {
    const whole = Math.min(Math.floor(input.years), 40);
    const marks = Array.from({ length: whole }, (_, k) => k + 1);
    if (input.years !== whole && input.years <= 40) marks.push(input.years);
    for (const y of marks) {
      const at = { ...input, years: y };
      rows.push({ year: y, after: fundWithFees(at).fv, noCost: fundWithFees({ ...at, feePct: 0 }).fv });
    }
  }

  const sym = (
    <span className="label-hint">
      <CurrencySymbol />
    </span>
  );

  return (
    <>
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
                Expected return <span className="label-hint">% per year, before fees</span>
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
          <SliderField
            id="fee"
            label={
              <>
                Fund fee <span className="label-hint">% per year: expense ratio or ongoing charge</span>
              </>
            }
            value={fee}
            onChange={setFee}
            min={0}
            max={3}
            step={0.01}
            inputMax={10}
            suffix="%"
            bounds={["0%", "3%"]}
          />
        </div>

        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">Future value after fees</div>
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
            <div className="result-row">
              <div className="key">Fees and charges cost you</div>
              <div className="value" id="fee-cost">
                <Money value={Math.round(cost)} />
              </div>
            </div>
          </div>
        </aside>
      </div>

      {rows.length > 0 && (
        <section className="calc-extra">
          <h2>What fees cost, year by year</h2>
          <div className="table-scroll">
            <table className="data-table" id="fee-table">
              <thead>
                <tr>
                  <th className="num">Year</th>
                  <th className="num">Value after fees</th>
                  <th className="num">Value with no fees</th>
                  <th className="num">Fees have cost</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.year}>
                    <td className="num">{f.num(r.year, r.year % 1 ? 1 : 0)}</td>
                    <td className="num">{f.money(Math.round(r.after))}</td>
                    <td className="num">{f.money(Math.round(r.noCost))}</td>
                    <td className="num">{f.money(Math.round(r.noCost - r.after))}</td>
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
