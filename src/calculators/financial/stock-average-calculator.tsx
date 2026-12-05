"use client";

import { useState } from "react";
import { CurrencyPicker, CurrencySymbol, MoreOptions, Money } from "@/components/controls";
import { Notice } from "@/components/notice";
import { useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import {
  PURCHASES_PATTERN,
  decodePurchases,
  encodePurchases,
  stockAverage,
  stockAverageProblem,
} from "@/formulas/stock-average";

type Row = { shares: string; price: string };
const MAX_ROWS = 20;

/** Shares with up to 4 decimals, without trailing zeros for whole numbers. */
const shareDecimals = (x: number) => (Number.isInteger(x) ? 0 : Math.min(4, (String(x).split(".")[1] ?? "").length));

export default function Calculator() {
  const [rows, setRows] = useState<Row[]>([
    { shares: "100", price: "50" },
    { shares: "50", price: "40" },
  ]);
  const [current, setCurrent] = useState("0");
  useShareInputs({
    buys: {
      value: encodePurchases(rows),
      set: (v) => {
        const r = decodePurchases(v);
        if (r) setRows(r);
      },
      pattern: PURCHASES_PATTERN,
    },
    now: { value: current, set: setCurrent },
  });
  const f = useFormat();

  const input = {
    purchases: rows.map((r) => ({ shares: num(r.shares), price: num(r.price) })),
    currentPrice: num(current),
  };
  const problem = stockAverageProblem(input);
  const r = stockAverage(input);
  const hasCurrent = num(current) > 0;
  const dash = <>-</>;

  const setField = (i: number, key: keyof Row, v: string) => setRows((all) => all.map((row, k) => (k === i ? { ...row, [key]: v } : row)));

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <CurrencyPicker />

        {rows.map((row, i) => {
          const cost = num(row.shares) * num(row.price);
          return (
            <fieldset className="sqft-row" key={i}>
              <div className="sqft-row-head">
                <legend className="form-label">Purchase {i + 1}</legend>
                {rows.length > 1 && (
                  <button type="button" className="sqft-remove" onClick={() => setRows((all) => all.filter((_, k) => k !== i))} aria-label={`Remove purchase ${i + 1}`}>
                    Remove
                  </button>
                )}
              </div>
              <div className="sqft-dims">
                <label className="sqft-dim">
                  <span className="sqft-dim-label">Shares</span>
                  <span className="input-wrap">
                    <input type="number" id={`shares-${i}`} min={0} step="any" value={row.shares} onChange={(e) => setField(i, "shares", e.target.value)} />
                  </span>
                </label>
                <label className="sqft-dim">
                  <span className="sqft-dim-label">Price per share</span>
                  <span className="input-wrap">
                    <span className="prefix">
                      <CurrencySymbol />
                    </span>
                    <input type="number" id={`price-${i}`} min={0} step="any" value={row.price} onChange={(e) => setField(i, "price", e.target.value)} />
                  </span>
                </label>
              </div>
              <div className="sqft-row-area" id={`cost-${i}`}>
                {cost > 0 ? `Cost ${f.money(cost, 2)}` : ""}
              </div>
            </fieldset>
          );
        })}

        {rows.length < MAX_ROWS && (
          <button type="button" className="btn btn-secondary btn-sm sqft-add" id="add-purchase" onClick={() => setRows((all) => [...all, { shares: "", price: "" }])}>
            + Add another purchase
          </button>
        )}

        <MoreOptions changed={hasCurrent}>
          <div className="form-group">
            <label className="form-label" htmlFor="current">
              Current price per share <span className="label-hint">optional, to see your gain or loss</span>
            </label>
            <div className="input-wrap">
              <span className="prefix">
                <CurrencySymbol />
              </span>
              <input type="number" id="current" min={0} step="any" value={current} onChange={(e) => setCurrent(e.target.value)} />
            </div>
          </div>
        </MoreOptions>

        {problem && (
          <Notice tone="warning" id="problem">
            {problem}
          </Notice>
        )}
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Average price per share</div>
          <div className="value" id="average">
            {problem ? dash : <Money value={r.average} decimals={2} />}
          </div>
        </div>
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Total shares</div>
            <div className="value" id="total-shares">
              {problem ? dash : f.num(r.totalShares, shareDecimals(r.totalShares))}
            </div>
          </div>
          <div className="result-row">
            <div className="key">Total cost</div>
            <div className="value" id="total-cost">
              {problem ? dash : <Money value={r.totalCost} decimals={2} />}
            </div>
          </div>
          {hasCurrent && (
            <>
              <div className="result-row interest">
                <div className="key">Current value</div>
                <div className="value" id="current-value">
                  {problem ? dash : <Money value={r.currentValue} decimals={2} />}
                </div>
              </div>
              <div className="result-row total">
                <div className="key">Gain or loss</div>
                <div className="value" id="gain">
                  {problem ? (
                    dash
                  ) : (
                    <>
                      <Money value={r.gain} decimals={2} /> ({r.gainPct > 0 ? "+" : ""}
                      {f.num(r.gainPct, 2)}%)
                    </>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
