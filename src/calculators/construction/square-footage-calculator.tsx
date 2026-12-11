"use client";

import { useState } from "react";
import { CurrencyPicker, CurrencySymbol, MoreOptions, Money, Select } from "@/components/controls";
import { Notice } from "@/components/notice";
import { useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import {
  AREA_UNITS,
  LENGTH_UNITS,
  ROWS_PATTERN,
  SHAPES,
  decodeRows,
  encodeRows,
  squareFootage,
  squareFootageProblem,
  type AreaUnit,
  type LengthUnit,
  type Shape,
} from "@/formulas/square-footage";

type Row = { shape: Shape; dims: string[] };

const UNIT_OPTIONS = (Object.keys(LENGTH_UNITS) as LengthUnit[]).map((u) => ({ value: u, label: LENGTH_UNITS[u].label }));
const SHAPE_OPTIONS = (Object.keys(SHAPES) as Shape[]).map((s) => ({ value: s, label: SHAPES[s].label }));
const PRICE_UNIT_OPTIONS = (Object.keys(AREA_UNITS) as AreaUnit[]).map((u) => ({ value: u, label: `per ${AREA_UNITS[u].label}` }));
const MAX_ROWS = 20;

export default function Calculator() {
  const [unit, setUnit] = useState<LengthUnit>("ft");
  const [rows, setRows] = useState<Row[]>([{ shape: "rect", dims: ["12", "14"] }]);
  const [waste, setWaste] = useState("0");
  const [price, setPrice] = useState("0");
  const [priceUnit, setPriceUnit] = useState<AreaUnit>("sqft");
  useShareInputs({
    unit: { value: unit, set: (v) => setUnit(v as LengthUnit), options: Object.keys(LENGTH_UNITS) },
    areas: {
      value: encodeRows(rows),
      set: (v) => {
        const r = decodeRows(v);
        if (r) setRows(r);
      },
      pattern: ROWS_PATTERN,
    },
    waste: { value: waste, set: setWaste },
    price: { value: price, set: setPrice },
    per: { value: priceUnit, set: (v) => setPriceUnit(v as AreaUnit), options: Object.keys(AREA_UNITS) },
  });
  const f = useFormat();

  const input = {
    rows: rows.map((r) => ({ shape: r.shape, dims: r.dims.map(num) })),
    unit,
    wastePct: num(waste),
    price: num(price),
    priceUnit,
  };
  const problem = squareFootageProblem(input);
  const r = squareFootage(input);
  const u = LENGTH_UNITS[unit].short;
  const area = (x: number) => f.num(x, 2);
  const dash = <>-</>;

  const update = (i: number, next: Partial<Row>) => setRows((all) => all.map((row, k) => (k === i ? { ...row, ...next } : row)));
  const setDim = (i: number, d: number, v: string) =>
    setRows((all) => all.map((row, k) => (k === i ? { ...row, dims: row.dims.map((x, j) => (j === d ? v : x)) } : row)));
  const setShape = (i: number, shape: Shape) => {
    const n = SHAPES[shape].dims.length;
    const old = rows[i].dims;
    update(i, { shape, dims: Array.from({ length: n }, (_, j) => old[j] ?? "") });
  };

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <div className="form-group">
          <label className="form-label" htmlFor="unit">
            Measure in
          </label>
          <Select id="unit" value={unit} onChange={(v) => setUnit(v as LengthUnit)} options={UNIT_OPTIONS} ariaLabel="Measure in" searchable={false} />
        </div>

        {rows.map((row, i) => (
          <fieldset className="sqft-row" key={i}>
            <div className="sqft-row-head">
              <legend className="form-label">Area {i + 1}</legend>
              {rows.length > 1 && (
                <button type="button" className="sqft-remove" onClick={() => setRows((all) => all.filter((_, k) => k !== i))} aria-label={`Remove area ${i + 1}`}>
                  Remove
                </button>
              )}
            </div>
            <Select id={`shape-${i}`} value={row.shape} onChange={(v) => setShape(i, v as Shape)} options={SHAPE_OPTIONS} ariaLabel={`Area ${i + 1} shape`} searchable={false} />
            <div className="sqft-dims">
              {SHAPES[row.shape].dims.map((label, d) => (
                <label className="sqft-dim" key={label}>
                  <span className="sqft-dim-label">{label}</span>
                  <span className="input-wrap">
                    <input type="number" id={`dim-${i}-${d}`} min={0} step="any" value={row.dims[d] ?? ""} onChange={(e) => setDim(i, d, e.target.value)} />
                    <span className="suffix">{u}</span>
                  </span>
                </label>
              ))}
            </div>
            <div className="sqft-row-area" id={`area-${i}`}>
              {r.rowSqFt[i] > 0 ? `${area(r.rowSqFt[i])} sq ft` : ""}
            </div>
          </fieldset>
        ))}

        {rows.length < MAX_ROWS && (
          <button type="button" className="btn btn-secondary btn-sm sqft-add" id="add-area" onClick={() => setRows((all) => [...all, { shape: "rect", dims: ["", ""] }])}>
            + Add another area
          </button>
        )}

        <MoreOptions changed={num(waste) !== 0 || num(price) !== 0}>
          <div className="form-group">
            <label className="form-label" htmlFor="waste">
              Waste allowance <span className="label-hint">% extra for cuts, for flooring or tile</span>
            </label>
            <div className="input-wrap">
              <input type="number" id="waste" min={0} max={100} step="any" value={waste} onChange={(e) => setWaste(e.target.value)} />
              <span className="suffix">%</span>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="price">
              Price <span className="label-hint">optional, for a cost estimate</span>
            </label>
            <div className="sqft-price">
              <span className="input-wrap">
                <span className="prefix">
                  <CurrencySymbol />
                </span>
                <input type="number" id="price" min={0} step="any" value={price} onChange={(e) => setPrice(e.target.value)} />
              </span>
              <Select id="price-unit" value={priceUnit} onChange={(v) => setPriceUnit(v as AreaUnit)} options={PRICE_UNIT_OPTIONS} ariaLabel="Price per" searchable={false} />
            </div>
          </div>
          <CurrencyPicker />
        </MoreOptions>

        {problem && (
          <Notice tone="warning" id="problem">
            {problem}
          </Notice>
        )}
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Total area</div>
          <div className="value" id="total-sqft">
            {problem ? dash : `${area(r.sqft)} sq ft`}
          </div>
        </div>
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Square meters</div>
            <div className="value" id="total-sqm">
              {problem ? dash : `${area(r.sqm)} m²`}
            </div>
          </div>
          <div className="result-row">
            <div className="key">Square yards</div>
            <div className="value" id="total-sqyd">
              {problem ? dash : `${area(r.sqyd)} sq yd`}
            </div>
          </div>
          {num(waste) > 0 && (
            <div className="result-row interest">
              <div className="key">To buy, with {f.num(num(waste), num(waste) % 1 ? 1 : 0)}% extra</div>
              <div className="value" id="buy-sqft">
                {problem ? dash : `${area(r.withWasteSqFt)} sq ft (${area(r.withWasteSqm)} m²)`}
              </div>
            </div>
          )}
          {num(price) > 0 && (
            <div className="result-row total">
              <div className="key">Estimated cost</div>
              <div className="value" id="cost">
                {problem ? dash : <Money value={r.cost} decimals={2} />}
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
