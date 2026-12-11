"use client";

import { useState } from "react";
import { OverTimeChart } from "@/components/charts";
import { CurrencyPicker, ModeTabs, Money, MoreOptions, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useCurrency, useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import { estimateGeneration, SOLAR_YEARS, solarPayback, solarProblem, type SolarInput } from "@/formulas/solar";

type Mode = "estimate" | "known";

export default function Calculator() {
  const [cost, setCost] = useState("12000");
  const [mode, setMode] = useState<Mode>("estimate");
  const [size, setSize] = useState("6");
  const [sun, setSun] = useState("4");
  const [ratio, setRatio] = useState("80");
  const [kwh, setKwh] = useState("7000");
  const [price, setPrice] = useState("0.25");
  const [use, setUse] = useState("50");
  const [exportPrice, setExportPrice] = useState("0.08");
  const [rise, setRise] = useState("3");
  const [loss, setLoss] = useState("0.5");
  const [battery, setBattery] = useState("0");
  const [batteryUse, setBatteryUse] = useState("0");
  const [grants, setGrants] = useState("0");
  useShareInputs({
    cost: { value: cost, set: setCost },
    mode: { value: mode, set: (v) => setMode(v as Mode), options: ["estimate", "known"] },
    size: { value: size, set: setSize },
    sun: { value: sun, set: setSun },
    ratio: { value: ratio, set: setRatio },
    kwh: { value: kwh, set: setKwh },
    price: { value: price, set: setPrice },
    use: { value: use, set: setUse },
    export: { value: exportPrice, set: setExportPrice },
    rise: { value: rise, set: setRise },
    loss: { value: loss, set: setLoss },
    battery: { value: battery, set: setBattery },
    batteryuse: { value: batteryUse, set: setBatteryUse },
    grants: { value: grants, set: setGrants },
  });
  const f = useFormat();
  const { symbol } = useCurrency();

  const estimated = estimateGeneration(num(size), num(sun), num(ratio));
  const input: SolarInput = {
    systemCost: num(cost),
    yearlyKwh: mode === "estimate" ? estimated : num(kwh),
    price: num(price),
    selfUsePct: num(use),
    exportPrice: num(exportPrice),
    priceRisePct: num(rise),
    lossPct: num(loss),
    batteryCost: num(battery),
    batteryExtraPct: num(batteryUse),
    grants: num(grants),
  };
  const problem = solarProblem(input);
  const r = solarPayback(input);
  const pct = (x: number, d = 1) => `${f.num(x, d)}%`;
  const dash = <>-</>;
  const years = r.rows.map((row) => String(row.year));

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <CurrencyPicker />
          <SliderField
            id="cost"
            label={
              <>
                System cost <span className="label-hint">installed price of the panels</span>
              </>
            }
            value={cost}
            onChange={setCost}
            min={0}
            max={50000}
            step={100}
            inputMax={10000000}
            prefix="currency"
            bounds={["0", "50K"]}
          />
          <ModeTabs
            ariaLabel="Yearly generation"
            value={mode}
            onChange={setMode}
            modes={[
              { value: "estimate", label: "Estimate my generation" },
              { value: "known", label: "I know my kWh a year" },
            ]}
          />
          {mode === "estimate" ? (
            <>
              <SliderField
                id="size"
                label={
                  <>
                    System size <span className="label-hint">kW, on your quote</span>
                  </>
                }
                value={size}
                onChange={setSize}
                min={0}
                max={20}
                step={0.1}
                inputMax={1000}
                suffix="kW"
                bounds={["0", "20 kW"]}
              />
              <SliderField
                id="sun"
                label={
                  <>
                    Peak sun hours a day <span className="label-hint">yearly average for your area; 4 is an example</span>
                  </>
                }
                value={sun}
                onChange={setSun}
                min={0}
                max={8}
                step={0.1}
                inputMax={24}
                suffix="hours"
                bounds={["0", "8"]}
                hint={!problem ? <>About {f.num(estimated, 0)} kWh a year</> : undefined}
              />
            </>
          ) : (
            <SliderField
              id="kwh"
              label={
                <>
                  Yearly generation <span className="label-hint">kWh in the first year, from your quote</span>
                </>
              }
              value={kwh}
              onChange={setKwh}
              min={0}
              max={20000}
              step={50}
              inputMax={10000000}
              suffix="kWh"
              bounds={["0", "20K"]}
            />
          )}
          <SliderField
            id="price"
            label={
              <>
                Electricity price <span className="label-hint">per kWh on your bill; 0.25 is an example</span>
              </>
            }
            value={price}
            onChange={setPrice}
            min={0}
            max={1}
            step={0.01}
            inputMax={100}
            prefix="currency"
            bounds={["0", "1"]}
          />

          <MoreOptions
            changed={
              num(use) !== 50 ||
              num(exportPrice) !== 0.08 ||
              num(rise) !== 3 ||
              num(loss) !== 0.5 ||
              num(ratio) !== 80 ||
              num(battery) !== 0 ||
              num(batteryUse) !== 0 ||
              num(grants) !== 0
            }
          >
            <SliderField
              id="use"
              label={
                <>
                  Share used at home <span className="label-hint">the rest goes to the grid</span>
                </>
              }
              value={use}
              onChange={setUse}
              min={0}
              max={100}
              step={1}
              suffix="%"
              bounds={["0%", "100%"]}
            />
            <SliderField
              id="export"
              label={
                <>
                  Export price <span className="label-hint">paid per kWh sent to the grid; 0.08 is an example</span>
                </>
              }
              value={exportPrice}
              onChange={setExportPrice}
              min={0}
              max={0.5}
              step={0.01}
              inputMax={100}
              prefix="currency"
              bounds={["0", "0.5"]}
            />
            <SliderField
              id="rise"
              label={
                <>
                  Electricity price rise <span className="label-hint">% a year, your assumption</span>
                </>
              }
              value={rise}
              onChange={setRise}
              min={0}
              max={10}
              step={0.1}
              inputMin={-50}
              inputMax={50}
              suffix="%"
              bounds={["0%", "10%"]}
            />
            <SliderField
              id="loss"
              label={
                <>
                  Panel output loss <span className="label-hint">% a year, see your panel warranty</span>
                </>
              }
              value={loss}
              onChange={setLoss}
              min={0}
              max={2}
              step={0.05}
              inputMax={99}
              suffix="%"
              bounds={["0%", "2%"]}
            />
            {mode === "estimate" && (
              <SliderField
                id="ratio"
                label={
                  <>
                    Performance ratio <span className="label-hint">share left after heat, wiring and inverter losses</span>
                  </>
                }
                value={ratio}
                onChange={setRatio}
                min={50}
                max={100}
                step={1}
                inputMin={0}
                suffix="%"
                bounds={["50%", "100%"]}
              />
            )}
            <SliderField
              id="battery"
              label={
                <>
                  Battery cost <span className="label-hint">leave at 0 for no battery</span>
                </>
              }
              value={battery}
              onChange={setBattery}
              min={0}
              max={20000}
              step={100}
              inputMax={10000000}
              prefix="currency"
              bounds={["0", "20K"]}
            />
            <SliderField
              id="batteryuse"
              label={
                <>
                  Extra share used at home with the battery <span className="label-hint">percentage points</span>
                </>
              }
              value={batteryUse}
              onChange={setBatteryUse}
              min={0}
              max={60}
              step={1}
              inputMax={100}
              suffix="%"
              bounds={["0", "60"]}
            />
            <SliderField
              id="grants"
              label={
                <>
                  Grants or credits <span className="label-hint">upfront money off you qualify for</span>
                </>
              }
              value={grants}
              onChange={setGrants}
              min={0}
              max={20000}
              step={100}
              inputMax={10000000}
              prefix="currency"
              bounds={["0", "20K"]}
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
            <div className="label">Payback time</div>
            <div className="value" id="payback">
              {problem ? dash : r.payback === null ? `Over ${SOLAR_YEARS} years` : `${f.num(r.payback, 1)} years`}
            </div>
          </div>
          <div className="result-breakdown">
            <div className="result-row">
              <div className="key">Breaks even in</div>
              <div className="value" id="payback-year">
                {problem ? dash : r.paybackYear === null ? `Not within ${SOLAR_YEARS} years` : `Year ${r.paybackYear}`}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">First-year saving</div>
              <div className="value" id="first-year">
                {problem ? dash : <Money value={r.firstYearSaving} decimals={2} />}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Cost after grants</div>
              <div className="value" id="net-cost">
                {problem ? dash : <Money value={r.netCost} decimals={2} />}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Savings over {SOLAR_YEARS} years</div>
              <div className="value" id="total-savings">
                {problem ? dash : <Money value={r.totalSavings} decimals={2} />}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Gain after paying for the system</div>
              <div className="value" id="profit">
                {problem ? dash : <Money value={r.profit} decimals={2} />}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Simple return over {SOLAR_YEARS} years</div>
              <div className="value" id="simple-return">
                {problem || r.simpleReturn === null ? dash : pct(r.simpleReturn)}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {!problem && (
        <section className="calc-extra">
          <h2>Savings against cost, year by year</h2>
          <OverTimeChart
            title={`Cumulative solar savings by year against the cost of ${f.money(r.netCost)}`}
            labels={years}
            bars={[
              { label: "Saved on bills (cumulative)", color: CHART_COLORS.invested, values: r.rows.map((row) => row.cumulativeHome) },
              { label: "Export income (cumulative)", color: CHART_COLORS.returns, values: r.rows.map((row) => row.cumulativeExport) },
            ]}
            line={{ label: "Cost after grants", color: CHART_COLORS.third, values: r.rows.map(() => r.netCost) }}
            period="Year"
            prefix={symbol}
          />
          <div className="table-scroll">
            <table className="data-table" id="year-table">
              <thead>
                <tr>
                  <th className="num">Year</th>
                  <th className="num">Generation</th>
                  <th className="num">Price per kWh</th>
                  <th className="num">Saving</th>
                  <th className="num">Total saved</th>
                  <th className="num">Gain or loss</th>
                </tr>
              </thead>
              <tbody>
                {r.rows.map((row) => (
                  <tr key={row.year}>
                    <td className="num">{row.year}</td>
                    <td className="num">{f.num(row.kwh, 0)} kWh</td>
                    <td className="num">{f.money(row.price, 3)}</td>
                    <td className="num">{f.money(row.saving, 2)}</td>
                    <td className="num">{f.money(row.cumulative, 2)}</td>
                    <td className="num">{f.money(row.net, 2)}</td>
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
