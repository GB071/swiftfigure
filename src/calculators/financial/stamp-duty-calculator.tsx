"use client";

import { useState } from "react";
import { Select, SliderField, type Option } from "@/components/controls";
import { Notice } from "@/components/notice";
import { useFormat } from "@/lib/currency";
import { fmtMoneyIn, num } from "@/lib/format";
import {
  BUYER_LABELS,
  NATION_LABELS,
  propertyTax,
  propertyTaxProblem,
  type BuyerType,
  type Nation,
} from "@/formulas/property-tax-uk";

// UK property taxes only apply in pounds: fixed GBP symbol, no currency picker.
const GBP = "£";

const NATIONS: Option[] = (Object.keys(NATION_LABELS) as Nation[]).map((n) => ({ value: n, label: NATION_LABELS[n] }));
const BUYERS: Option[] = (Object.keys(BUYER_LABELS) as BuyerType[]).map((b) => ({ value: b, label: BUYER_LABELS[b] }));
const TOGGLE = { display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 14 } as const;

export default function Calculator() {
  const [price, setPrice] = useState("295000");
  const [nation, setNation] = useState<Nation>("england");
  const [buyer, setBuyer] = useState<BuyerType>("standard");
  const [nonResident, setNonResident] = useState(false);

  const { locale, num: fnum } = useFormat();
  const money = (n: number, d = 0) => fmtMoneyIn(n, GBP, "GBP", d, locale);
  const pct = (n: number, d = 2) => `${fnum(+n.toFixed(d), +n.toFixed(d) % 1 ? d : 0)}%`;

  const P = num(price);
  const problem = propertyTaxProblem(P);
  const r = problem ? null : propertyTax(P, nation, buyer, nation === "england" && nonResident);
  const dash = "-";

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <SliderField
            id="price"
            label="Purchase price"
            value={price}
            onChange={setPrice}
            min={0}
            max={2000000}
            step={5000}
            inputMax={1000000000}
            prefix={GBP}
            bounds={["£0", "£2M"]}
          />
          <div className="form-group">
            <label className="form-label" htmlFor="nation">
              Where is the property?
            </label>
            <Select id="nation" value={nation} onChange={(v) => setNation(v as Nation)} options={NATIONS} ariaLabel="Where is the property" searchable={false} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="buyer">
              Buyer type
            </label>
            <Select id="buyer" value={buyer} onChange={(v) => setBuyer(v as BuyerType)} options={BUYERS} ariaLabel="Buyer type" searchable={false} />
          </div>
          {nation === "england" && (
            <label style={TOGGLE}>
              <input type="checkbox" id="non-resident" checked={nonResident} onChange={(e) => setNonResident(e.target.checked)} /> Buyer is not UK
              resident (2% surcharge)
            </label>
          )}

          {problem && (
            <Notice tone="warning" id="problem">
              {problem}
            </Notice>
          )}
          {r &&
            r.notes.map((n) => (
              <Notice tone="info" key={n}>
                {n}
              </Notice>
            ))}
        </div>

        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">{r ? r.taxName : "Tax"} to pay</div>
            <div className="value" id="total">
              {r ? money(r.total) : dash}
            </div>
          </div>
          <div className="result-breakdown">
            <div className="result-row principal">
              <div className="key">Purchase price</div>
              <div className="value" id="price-value">
                {r ? money(P) : dash}
              </div>
            </div>
            {r && r.supplement > 0 && (
              <div className="result-row tax">
                <div className="key">Additional Dwelling Supplement ({r.supplementRate}%)</div>
                <div className="value" id="supplement">
                  {money(r.supplement)}
                </div>
              </div>
            )}
            <div className="result-row interest">
              <div className="key">Price plus tax</div>
              <div className="value" id="price-plus-tax">
                {r ? money(P + r.total) : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Effective rate</div>
              <div className="value" id="effective-rate">
                {r ? pct(r.effectiveRate) : dash}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {r && (
        <section className="calc-extra">
          <h2>Band-by-band breakdown</h2>
          <div className="table-scroll">
            <table className="data-table" id="bands">
              <thead>
                <tr>
                  <th>Band</th>
                  <th className="num">Rate</th>
                  <th className="num">Price in band</th>
                  <th className="num">Tax</th>
                </tr>
              </thead>
              <tbody>
                {r.rows.map((row) => (
                  <tr key={row.from}>
                    <td>{row.to === null ? `Over ${money(row.from)}` : `${money(row.from === 0 ? 0 : row.from + 1)} to ${money(row.to)}`}</td>
                    <td className="num">{pct(row.rate, 1)}</td>
                    <td className="num">{money(row.amount)}</td>
                    <td className="num">{money(row.tax, 2)}</td>
                  </tr>
                ))}
                {r.supplement > 0 && (
                  <tr>
                    <td>Additional Dwelling Supplement (whole price)</td>
                    <td className="num">{pct(r.supplementRate, 1)}</td>
                    <td className="num">{money(P)}</td>
                    <td className="num">{money(r.supplement, 2)}</td>
                  </tr>
                )}
                <tr>
                  <td>
                    <strong>Total</strong>
                  </td>
                  <td className="num"></td>
                  <td className="num"></td>
                  <td className="num">
                    <strong>{money(r.total, 2)}</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="form-hint">
            Estimate for a residential purchase by an individual, using the rates in force on 30 November 2026. Reliefs for replacing a main home,
            refunds and special cases are not included; check with HMRC, Revenue Scotland or the Welsh Revenue Authority before you complete.
          </p>
        </section>
      )}
    </>
  );
}
