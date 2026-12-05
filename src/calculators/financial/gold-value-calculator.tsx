"use client";

import { useState } from "react";
import { CurrencyPicker, CurrencySymbol, ModeTabs, Money, Select, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import {
  PURITIES,
  WEIGHT_UNITS,
  goldProblem,
  goldValue,
  type PriceUnit,
  type WeightUnit,
} from "@/formulas/gold";

const UNIT_OPTIONS = (Object.keys(WEIGHT_UNITS) as WeightUnit[]).map((u) => ({ value: u, label: WEIGHT_UNITS[u].label }));
const PURITY_OPTIONS = [...PURITIES.map((p) => ({ value: p.value, label: p.label })), { value: "custom", label: "Other purity (%)" }];
const PURITY_VALUES = PURITY_OPTIONS.map((o) => o.value);
// Slider ranges per weight unit (typed values may go higher).
const WEIGHT_MAX: Record<WeightUnit, number> = { g: 200, ozt: 10, dwt: 150, oz: 10, kg: 2 };

export default function Calculator() {
  const [price, setPrice] = useState("3800");
  const [priceUnit, setPriceUnit] = useState<PriceUnit>("ozt");
  const [weight, setWeight] = useState("10");
  const [unit, setUnit] = useState<WeightUnit>("g");
  const [purity, setPurity] = useState("585");
  const [custom, setCustom] = useState("50");
  useShareInputs({
    price: { value: price, set: setPrice },
    per: { value: priceUnit, set: (v) => setPriceUnit(v as PriceUnit), options: ["ozt", "g"] },
    weight: { value: weight, set: setWeight },
    unit: { value: unit, set: (v) => setUnit(v as WeightUnit), options: Object.keys(WEIGHT_UNITS) },
    purity: { value: purity, set: setPurity, options: PURITY_VALUES },
    custom: { value: custom, set: setCustom },
  });
  const f = useFormat();

  const fineness = purity === "custom" ? num(custom) * 10 : num(purity);
  const input = { weight: num(weight), weightUnit: unit, fineness, price: num(price), priceUnit };
  const problem = goldProblem(input);
  const r = goldValue(input);
  const dash = <>-</>;

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <CurrencyPicker />
          <ModeTabs
            ariaLabel="Gold price quoted"
            value={priceUnit}
            onChange={setPriceUnit}
            modes={[
              { value: "ozt", label: "Price per troy ounce" },
              { value: "g", label: "Price per gram" },
            ]}
          />
          <SliderField
            id="price"
            label={
              <>
                Gold price today <span className="label-hint">pure gold, <CurrencySymbol /> {priceUnit === "ozt" ? "per troy ounce" : "per gram"}</span>
              </>
            }
            value={price}
            onChange={setPrice}
            min={0}
            max={priceUnit === "ozt" ? 6000 : 200}
            step={priceUnit === "ozt" ? 1 : 0.01}
            inputMax={10000000}
            prefix="currency"
            bounds={priceUnit === "ozt" ? ["0", "6K"] : ["0", "200"]}
          />
          <Notice tone="info" id="price-note">
            The price above is an example. Enter today&apos;s gold price in your currency from a bullion dealer or financial
            news site.
          </Notice>
          <SliderField
            id="weight"
            label={
              <>
                Weight of the item <span className="label-hint">{WEIGHT_UNITS[unit].label.toLowerCase()}</span>
              </>
            }
            value={weight}
            onChange={setWeight}
            min={0}
            max={WEIGHT_MAX[unit]}
            step={0.01}
            inputMax={1000000}
            bounds={["0", String(WEIGHT_MAX[unit])]}
          />
          <div className="form-group">
            <label className="form-label" htmlFor="unit">
              Weight unit
            </label>
            <Select id="unit" value={unit} onChange={(v) => setUnit(v as WeightUnit)} options={UNIT_OPTIONS} ariaLabel="Weight unit" searchable={false} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="purity">
              Purity <span className="label-hint">karat and hallmark</span>
            </label>
            <Select id="purity" value={purity} onChange={setPurity} options={PURITY_OPTIONS} ariaLabel="Purity" searchable={false} />
          </div>
          {purity === "custom" && (
            <SliderField
              id="custom"
              label={
                <>
                  Gold content <span className="label-hint">% pure gold</span>
                </>
              }
              value={custom}
              onChange={setCustom}
              min={0}
              max={100}
              step={0.1}
              suffix="%"
              bounds={["0%", "100%"]}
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
            <div className="label">Gold value (melt value)</div>
            <div className="value" id="melt-value">
              {problem ? dash : <Money value={r.value} decimals={2} />}
            </div>
          </div>
          <div className="result-breakdown">
            <div className="result-row">
              <div className="key">Weight in grams</div>
              <div className="value" id="grams-value">
                {problem ? dash : `${f.num(r.grams, 2)} g`}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">Pure gold content</div>
              <div className="value" id="pure-value">
                {problem ? dash : `${f.num(r.pureGrams, 2)} g`}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Pure gold in troy ounces</div>
              <div className="value" id="pure-oz-value">
                {problem ? dash : `${f.num(r.pureTroyOunces, 4)} oz t`}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Pure gold price per gram</div>
              <div className="value" id="pure-gram-value">
                {problem ? dash : <Money value={r.perGramPure} decimals={2} />}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Value per gram of this item</div>
              <div className="value" id="item-gram-value">
                {problem ? dash : <Money value={r.perGramItem} decimals={2} />}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {!problem && (
        <section className="calc-extra">
          <h2>The same weight at other purities</h2>
          <div className="table-scroll">
            <table className="data-table" id="purity-table">
              <thead>
                <tr>
                  <th>Karat</th>
                  <th className="num">Hallmark</th>
                  <th className="num">Pure gold</th>
                  <th className="num">Melt value</th>
                </tr>
              </thead>
              <tbody>
                {PURITIES.map((p) => {
                  const row = goldValue({ ...input, fineness: num(p.value) });
                  return (
                    <tr key={p.value}>
                      <td>{p.karat}</td>
                      <td className="num">{p.value}</td>
                      <td className="num">{f.num(row.pureGrams, 2)} g</td>
                      <td className="num">{f.money(row.value, 2)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </>
  );
}
