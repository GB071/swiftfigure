"use client";

import { useState, type ReactNode } from "react";
import { Donut } from "@/components/charts";
import { CurrencyPicker, CurrencySymbol, Money } from "@/components/controls";
import { num } from "@/lib/format";
import { profitMargin } from "@/formulas/business";

/** A money input (no slider), as on the static page. */
function MoneyField({ id, label, value, onChange }: { id: string; label: ReactNode; value: string; onChange: (v: string) => void }) {
  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>
        {label}
      </label>
      <div className="input-wrap">
        <span className="prefix">
          <CurrencySymbol />
        </span>
        <input type="number" id={id} value={value} min={0} step={0.01} onChange={(e) => onChange(e.target.value)} />
      </div>
    </div>
  );
}

export default function Calculator() {
  const [cost, setCost] = useState("100");
  const [price, setPrice] = useState("150");

  const c = num(cost);
  const { profit, margin, markup } = profitMargin(c, num(price));

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <CurrencyPicker />
        <MoneyField id="cost" label="Cost" value={cost} onChange={setCost} />
        <MoneyField id="price" label="Selling price" value={price} onChange={setPrice} />
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Profit margin</div>
          <div className="value" id="marginV">
            {margin.toFixed(2) + "%"}
          </div>
        </div>
        <Donut
          money={true}
          segments={[
            // Colors match the legend: profit purple, cost green.
            { value: Math.max(profit, 0), color: "#5738F5", label: "Gross profit" },
            { value: c, color: "#00B386", label: "Cost" },
          ]}
        />
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Gross profit</div>
            <div className="value" id="profit">
              <Money value={profit} decimals={2} />
            </div>
          </div>
          <div className="result-row">
            <div className="key">Markup</div>
            <div className="value" id="markup">
              {markup.toFixed(2) + "%"}
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Cost</div>
            <div className="value" id="costR">
              <Money value={c} decimals={2} />
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
