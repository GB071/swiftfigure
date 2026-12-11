"use client";

import { useState } from "react";
import { Donut } from "@/components/charts";
import { CurrencyPicker, CurrencySymbol, ModeTabs, Money, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { num } from "@/lib/format";
import { UK_VAT_PRESETS, addVat, removeVat, vatProblem } from "@/formulas/vat";

type Mode = "add" | "remove";

export default function Calculator() {
  const [mode, setMode] = useState<Mode>("add");
  const [amount, setAmount] = useState("100");
  const [rate, setRate] = useState("20");

  const A = num(amount);
  const R = num(rate);
  const problem = vatProblem(A, R);
  const r = problem ? null : mode === "add" ? addVat(A, R) : removeVat(A, R);
  const dash = <>-</>;

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <CurrencyPicker />
        <ModeTabs
          ariaLabel="Calculation"
          value={mode}
          onChange={setMode}
          modes={[
            { value: "add", label: "Add VAT" },
            { value: "remove", label: "Remove VAT" },
          ]}
        />
        <SliderField
          id="amount"
          label={
            <>
              {mode === "add" ? "Net price" : "Gross price"}{" "}
              <span className="label-hint">
                {mode === "add" ? "excluding VAT" : "including VAT"}, <CurrencySymbol />
              </span>
            </>
          }
          value={amount}
          onChange={setAmount}
          min={0}
          max={5000}
          step={0.01}
          inputMax={1000000000}
          prefix="currency"
          bounds={["0", "5K"]}
        />
        <SliderField
          id="rate"
          label={
            <>
              VAT rate <span className="label-hint">%</span>
            </>
          }
          value={rate}
          onChange={setRate}
          min={0}
          max={30}
          step={0.1}
          inputMax={100}
          suffix="%"
          bounds={["0%", "30%"]}
          hint="UK rates below; for another country, type its rate."
        />
        <div className="tool-actions" style={{ marginTop: -4, marginBottom: 14 }} aria-label="UK VAT rates">
          {UK_VAT_PRESETS.map((p) => (
            <button
              key={p.rate}
              type="button"
              className={"tool-action-btn" + (R === p.rate && rate !== "" ? " active" : "")}
              data-rate={p.rate}
              onClick={() => setRate(String(p.rate))}
            >
              UK {p.label}
            </button>
          ))}
        </div>

        {problem && (
          <Notice tone="warning" id="problem">
            {problem}
          </Notice>
        )}
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">{mode === "add" ? "Price including VAT" : "Price excluding VAT"}</div>
          <div className="value" id="headline">
            {r ? <Money value={mode === "add" ? r.gross : r.net} decimals={2} /> : dash}
          </div>
        </div>
        <Donut
          money={true}
          segments={[
            { value: r ? r.net : 0, color: CHART_COLORS.invested, label: "Net (excl. VAT)" },
            { value: r ? r.vat : 0, color: CHART_COLORS.returns, label: "VAT" },
          ]}
        />
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Net (excl. VAT)</div>
            <div className="value" id="net-value">
              {r ? <Money value={r.net} decimals={2} /> : dash}
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">VAT at {problem ? "-" : `${+R.toFixed(2)}%`}</div>
            <div className="value" id="vat-value">
              {r ? <Money value={r.vat} decimals={2} /> : dash}
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Gross (incl. VAT)</div>
            <div className="value" id="gross-value">
              {r ? <Money value={r.gross} decimals={2} /> : dash}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
