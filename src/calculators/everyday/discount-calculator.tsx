"use client";

import { useState } from "react";
import { Donut } from "@/components/charts";
import { CurrencyPicker, CurrencySymbol, Money, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { num } from "@/lib/format";
import { applyDiscounts, discountProblem } from "@/formulas/discount";

const TOGGLE = { display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 14 } as const;

export default function Calculator() {
  const [price, setPrice] = useState("80");
  const [discount, setDiscount] = useState("25");
  const [useExtra, setUseExtra] = useState(false);
  const [extra, setExtra] = useState("10");
  const [useTax, setUseTax] = useState(false);
  const [tax, setTax] = useState("8");

  const P = num(price);
  const d1 = num(discount);
  const d2 = useExtra ? num(extra) : 0;
  const t = useTax ? num(tax) : 0;
  const problem = discountProblem(P, d1, d2, t);
  const r = problem ? null : applyDiscounts(P, d1, d2, t);
  const dash = <>-</>;

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <CurrencyPicker />
        <SliderField
          id="price"
          label={
            <>
              Original price <span className="label-hint"><CurrencySymbol /></span>
            </>
          }
          value={price}
          onChange={setPrice}
          min={0}
          max={2000}
          step={0.01}
          inputMax={100000000}
          prefix="currency"
          bounds={["0", "2K"]}
        />
        <SliderField
          id="discount"
          label={
            <>
              Discount <span className="label-hint">% off</span>
            </>
          }
          value={discount}
          onChange={setDiscount}
          min={0}
          max={100}
          step={1}
          inputMax={100}
          suffix="%"
          bounds={["0%", "100%"]}
        />

        <label style={TOGGLE}>
          <input type="checkbox" id="use-extra" checked={useExtra} onChange={(e) => setUseExtra(e.target.checked)} /> Add an extra discount (applied after the first)
        </label>
        {useExtra && (
          <SliderField
            id="extra"
            label={
              <>
                Extra discount <span className="label-hint">% off the reduced price</span>
              </>
            }
            value={extra}
            onChange={setExtra}
            min={0}
            max={100}
            step={1}
            inputMax={100}
            suffix="%"
            bounds={["0%", "100%"]}
          />
        )}

        <div>
          <label style={TOGGLE}>
            <input type="checkbox" id="use-tax" checked={useTax} onChange={(e) => setUseTax(e.target.checked)} /> Add sales tax or VAT
          </label>
        </div>
        {useTax && (
          <SliderField
            id="tax"
            label={
              <>
                Sales tax / VAT <span className="label-hint">% on the sale price</span>
              </>
            }
            value={tax}
            onChange={setTax}
            min={0}
            max={30}
            step={0.25}
            inputMax={100}
            suffix="%"
            bounds={["0%", "30%"]}
          />
        )}

        {problem && (
          <Notice tone="warning" id="problem">
            {problem}
          </Notice>
        )}
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">{useTax ? "Final price (incl. tax)" : "Final price"}</div>
          <div className="value" id="final-value">
            {r ? <Money value={r.finalPrice} decimals={2} /> : dash}
          </div>
        </div>
        <Donut
          money={true}
          segments={[
            { value: r ? r.beforeTax : 0, color: CHART_COLORS.invested, label: "Price before tax" },
            { value: r ? Math.max(r.saved, 0) : 0, color: CHART_COLORS.returns, label: "Total saved" },
          ]}
        />
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Price before tax</div>
            <div className="value" id="pretax-value">
              {r ? <Money value={r.beforeTax} decimals={2} /> : dash}
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Total saved</div>
            <div className="value" id="saved-value">
              {r ? <Money value={r.saved} decimals={2} /> : dash}
            </div>
          </div>
          {useTax && (
            <div className="result-row tax">
              <div className="key">Tax</div>
              <div className="value" id="tax-value">
                {r ? <Money value={r.tax} decimals={2} /> : dash}
              </div>
            </div>
          )}
          <div className="result-row total">
            <div className="key">Effective discount</div>
            <div className="value" id="effective-value">
              {r ? `${+r.effectivePct.toFixed(2)}%` : "-"}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
