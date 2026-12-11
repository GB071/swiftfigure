"use client";

import { useState } from "react";
import { CurrencyPicker, Money, MoreOptions, SliderField } from "@/components/controls";
import { OverTimeChart } from "@/components/charts";
import { Notice } from "@/components/notice";
import { useCurrency, useFormat } from "@/lib/currency";
import { CHART_COLORS } from "@/lib/charts";
import { num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import { breakEven, breakEvenProblem, profitAt, salesSteps, type BreakEvenInput } from "@/formulas/break-even";

export default function Calculator() {
  const [fixed, setFixed] = useState("3000");
  const [price, setPrice] = useState("25");
  const [variable, setVariable] = useState("11");
  const [target, setTarget] = useState("0");
  const [expected, setExpected] = useState("0");
  useShareInputs({
    fixed: { value: fixed, set: setFixed },
    price: { value: price, set: setPrice },
    variable: { value: variable, set: setVariable },
    target: { value: target, set: setTarget },
    expected: { value: expected, set: setExpected },
  });
  const f = useFormat();
  const { symbol } = useCurrency();

  const input: BreakEvenInput = {
    fixedCosts: num(fixed),
    price: num(price),
    variableCost: num(variable),
    targetProfit: num(target),
    expectedUnits: num(expected),
  };
  const problem = breakEvenProblem(input);
  const r = breakEven(input);
  const dash = <>-</>;
  const units = (n: number, d = 0) => `${f.num(n, d)} ${n === 1 && d === 0 ? "unit" : "units"}`;

  // Chart and table: sales volumes in round steps, plus the break-even and
  // expected volumes as their own table rows.
  const steps = problem ? [] : salesSteps(r.exactUnits, Math.max(input.expectedUnits, r.target?.units ?? 0));
  const marks = new Map<number, string>();
  if (!problem) {
    marks.set(r.units, "break-even");
    if (r.expected) marks.set(r.expected.units, marks.has(r.expected.units) ? "break-even, expected" : "expected");
  }
  const rows = [...new Set([...steps, ...marks.keys()])].sort((a, b) => a - b);

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <CurrencyPicker />
          <SliderField
            id="fixed"
            label={
              <>
                Fixed costs per month <span className="label-hint">rent, wages, insurance, software</span>
              </>
            }
            value={fixed}
            onChange={setFixed}
            min={0}
            max={50000}
            step={50}
            inputMax={1000000000}
            prefix="currency"
            bounds={["0", "50K"]}
          />
          <SliderField
            id="price"
            label={
              <>
                Price per unit <span className="label-hint">what a customer pays for one item or job</span>
              </>
            }
            value={price}
            onChange={setPrice}
            min={0}
            max={500}
            step={0.5}
            inputMax={100000000}
            prefix="currency"
            bounds={["0", "500"]}
          />
          <SliderField
            id="variable"
            label={
              <>
                Cost per unit <span className="label-hint">materials, packaging, shipping, fees for each sale</span>
              </>
            }
            value={variable}
            onChange={setVariable}
            min={0}
            max={500}
            step={0.5}
            inputMax={100000000}
            prefix="currency"
            bounds={["0", "500"]}
          />

          <MoreOptions changed={num(target) !== 0 || num(expected) !== 0}>
            <SliderField
              id="target"
              label={
                <>
                  Profit you want per month <span className="label-hint">to see the sales needed for it</span>
                </>
              }
              value={target}
              onChange={setTarget}
              min={0}
              max={20000}
              step={50}
              inputMax={1000000000}
              prefix="currency"
              bounds={["0", "20K"]}
            />
            <SliderField
              id="expected"
              label={
                <>
                  Units you expect to sell per month <span className="label-hint">to see your profit and safety margin</span>
                </>
              }
              value={expected}
              onChange={setExpected}
              min={0}
              max={2000}
              step={1}
              inputMax={1000000000}
              bounds={["0", "2K"]}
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
            <div className="label">Break-even point per month</div>
            <div className="value" id="break-even-units">
              {problem ? dash : units(r.units)}
            </div>
          </div>
          <div className="result-breakdown">
            <div className="result-row">
              <div className="key">Exact break-even point</div>
              <div className="value" id="exact-units">
                {problem ? dash : units(r.exactUnits, 2)}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">Break-even sales</div>
              <div className="value" id="break-even-revenue">
                {problem ? dash : <Money value={r.revenue} decimals={2} />}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Contribution margin per unit</div>
              <div className="value" id="margin">
                {problem ? dash : <Money value={r.margin} decimals={2} />}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Contribution margin ratio</div>
              <div className="value" id="margin-ratio">
                {problem ? dash : `${f.num(r.marginRatio, 2)}%`}
              </div>
            </div>
            {!problem && r.target && (
              <>
                <div className="result-row total">
                  <div className="key">Units for {f.money(input.targetProfit, 2)} profit</div>
                  <div className="value" id="target-units">
                    {units(r.target.units)}
                  </div>
                </div>
                <div className="result-row">
                  <div className="key">Sales needed for that profit</div>
                  <div className="value" id="target-revenue">
                    <Money value={r.target.revenue} decimals={2} />
                  </div>
                </div>
              </>
            )}
            {!problem && r.expected && (
              <>
                <div className="result-row total">
                  <div className="key">{r.expected.profit < 0 ? "Loss" : "Profit"} at {units(r.expected.units)}</div>
                  <div className="value" id="expected-profit">
                    <Money value={r.expected.profit} decimals={2} />
                  </div>
                </div>
                <div className="result-row">
                  <div className="key">Margin of safety</div>
                  <div className="value" id="safety">
                    {r.expected.safetyUnits >= 0
                      ? `${units(r.expected.safetyUnits, 2)} (${f.num(r.expected.safetyPercent, 1)}%)`
                      : `${units(-r.expected.safetyUnits, 2)} short`}
                  </div>
                </div>
              </>
            )}
          </div>
        </aside>
      </div>

      {!problem && (
        <section className="calc-extra">
          <h2>Costs and sales at different volumes</h2>
          <p>
            The bars are your monthly costs; the line is your sales. You break even where the line crosses the top of the
            bars.
          </p>
          <OverTimeChart
            title="Monthly costs and sales by units sold"
            labels={steps.map((u) => f.num(u))}
            bars={[
              { label: "Fixed costs", color: CHART_COLORS.invested, values: steps.map(() => input.fixedCosts) },
              { label: "Variable costs", color: CHART_COLORS.third, values: steps.map((u) => u * input.variableCost) },
            ]}
            line={{ label: "Sales", color: CHART_COLORS.returns, values: steps.map((u) => u * input.price) }}
            period="Units sold:"
            prefix={symbol}
          />
          <h2>Profit at different sales volumes</h2>
          <div className="table-scroll">
            <table className="data-table" id="profit-table">
              <thead>
                <tr>
                  <th className="num">Units sold</th>
                  <th className="num">Sales</th>
                  <th className="num">Total costs</th>
                  <th className="num">Profit or loss</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((u) => (
                  <tr key={u}>
                    <td className="num">
                      {f.num(u)}
                      {marks.has(u) && ` (${marks.get(u)})`}
                    </td>
                    <td className="num">{f.money(u * input.price, 2)}</td>
                    <td className="num">{f.money(input.fixedCosts + u * input.variableCost, 2)}</td>
                    <td className="num">{f.money(profitAt(input, u), 2)}</td>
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
