"use client";

import { useState } from "react";
import { MoreOptions, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { useFormat } from "@/lib/currency";
import { fmtMoneyIn, num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import {
  ANNUAL_EXEMPT_AMOUNT,
  CGT_HIGHER_RATE,
  CGT_LOWER_RATE,
  CGT_TAX_YEAR,
  cgtOnGain,
  cgtProblem,
  ukCgt,
  type CgtInput,
} from "@/formulas/uk-cgt";

// UK tax only applies in pounds: fixed GBP symbol, no currency picker.
const GBP = "£";

// Gains shown in the table below the result (the user's own gain is added).
const GAIN_STEPS = [3000, 10000, 25000, 50000, 100000, 250000];

export default function Calculator() {
  const [cost, setCost] = useState("20000");
  const [proceeds, setProceeds] = useState("45000");
  const [income, setIncome] = useState("40000");
  const [costs, setCosts] = useState("0");
  const [losses, setLosses] = useState("0");
  useShareInputs({
    paid: { value: cost, set: setCost },
    sold: { value: proceeds, set: setProceeds },
    income: { value: income, set: setIncome },
    costs: { value: costs, set: setCosts },
    losses: { value: losses, set: setLosses },
  });

  const { locale, num: fnum } = useFormat();
  const money = (n: number, d = 2) => fmtMoneyIn(n, GBP, "GBP", d, locale);
  const pct = (n: number) => `${fnum(n, 2)}%`;

  const input: CgtInput = {
    cost: num(cost),
    proceeds: num(proceeds),
    income: num(income),
    costs: num(costs),
    lossesBroughtForward: num(losses),
  };
  const problem = cgtProblem(input);
  const r = ukCgt(input);
  const dash = "-";
  const show = (n: number) => (problem ? dash : money(n));

  const gains = [...GAIN_STEPS];
  const own = Math.round(r.gain * 100) / 100;
  if (!problem && own > 0 && !gains.includes(own)) gains.push(own);
  gains.sort((a, b) => a - b);

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <SliderField
            id="paid"
            label={
              <>
                What you paid <span className="label-hint">for the shares, property or other asset</span>
              </>
            }
            value={cost}
            onChange={setCost}
            min={0}
            max={1000000}
            step={500}
            inputMax={1000000000}
            prefix={GBP}
            bounds={["£0", "£1M"]}
          />
          <SliderField
            id="sold"
            label={
              <>
                What you sold it for <span className="label-hint">or its value if you gave it away</span>
              </>
            }
            value={proceeds}
            onChange={setProceeds}
            min={0}
            max={1000000}
            step={500}
            inputMax={1000000000}
            prefix={GBP}
            bounds={["£0", "£1M"]}
          />
          <SliderField
            id="income"
            label={
              <>
                Your yearly income <span className="label-hint">before tax, for the {CGT_TAX_YEAR} tax year</span>
              </>
            }
            value={income}
            onChange={setIncome}
            min={0}
            max={200000}
            step={500}
            inputMax={100000000}
            prefix={GBP}
            bounds={["£0", "£200K"]}
          />

          <MoreOptions changed={num(costs) !== 0 || num(losses) !== 0}>
            <SliderField
              id="costs"
              label={
                <>
                  Costs you can deduct <span className="label-hint">fees, Stamp Duty, improvements (not repairs)</span>
                </>
              }
              value={costs}
              onChange={setCosts}
              min={0}
              max={50000}
              step={100}
              inputMax={100000000}
              prefix={GBP}
              bounds={["£0", "£50K"]}
            />
            <SliderField
              id="losses"
              label={
                <>
                  Unused losses from earlier years <span className="label-hint">reported to HMRC</span>
                </>
              }
              value={losses}
              onChange={setLosses}
              min={0}
              max={100000}
              step={100}
              inputMax={100000000}
              prefix={GBP}
              bounds={["£0", "£100K"]}
            />
          </MoreOptions>

          {problem && (
            <Notice tone="warning" id="problem">
              {problem}
            </Notice>
          )}
          {!problem && r.gain <= 0 && (
            <Notice tone="info" id="loss-note">
              {r.gain < 0
                ? `This is a loss of ${money(-r.gain)}, so there is no Capital Gains Tax to pay. Report the loss to HMRC to use it against future gains.`
                : "There is no gain, so there is no Capital Gains Tax to pay."}
            </Notice>
          )}
          {!problem && r.lossesLeft > 0 && (
            <Notice tone="info" id="losses-note">
              {money(r.lossesUsed)} of your earlier losses is used this year and {money(r.lossesLeft)} carries forward. Earlier losses only
              bring your gain down to the {money(ANNUAL_EXEMPT_AMOUNT, 0)} tax-free allowance.
            </Notice>
          )}
        </div>

        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">Capital Gains Tax to pay</div>
            <div className="value" id="cgt-tax">
              {show(r.tax)}
            </div>
          </div>
          <div className="result-breakdown">
            <div className="result-row">
              <div className="key">Your gain</div>
              <div className="value" id="cgt-gain">
                {show(r.gain)}
              </div>
            </div>
            {!problem && r.lossesUsed > 0 && (
              <div className="result-row">
                <div className="key">Earlier losses used</div>
                <div className="value" id="cgt-losses-used">
                  {money(0 - r.lossesUsed)}
                </div>
              </div>
            )}
            <div className="result-row">
              <div className="key">Tax-free allowance</div>
              <div className="value" id="cgt-allowance">
                {problem ? dash : money(Math.min(ANNUAL_EXEMPT_AMOUNT, Math.max(0, r.gain - r.lossesUsed)) * -1 || 0)}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">Taxable gain</div>
              <div className="value" id="cgt-taxable">
                {show(r.taxableGain)}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Your taxable income</div>
              <div className="value" id="cgt-taxable-income">
                {show(r.taxableIncome)}
              </div>
            </div>
            <div className="result-row">
              <div className="key">
                Taxed at {CGT_LOWER_RATE}% {problem ? "" : `(${money(r.atLower)})`}
              </div>
              <div className="value" id="cgt-lower">
                {show(r.taxAtLower)}
              </div>
            </div>
            <div className="result-row">
              <div className="key">
                Taxed at {CGT_HIGHER_RATE}% {problem ? "" : `(${money(r.atHigher)})`}
              </div>
              <div className="value" id="cgt-higher">
                {show(r.taxAtHigher)}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Effective rate on your gain</div>
              <div className="value" id="cgt-rate">
                {problem ? dash : pct(r.effectiveRate)}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Left after costs and tax</div>
              <div className="value" id="cgt-net">
                {show(r.netProceeds)}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {!problem && (
        <section className="calc-extra">
          <h2>Tax on other gains at your income</h2>
          <p>
            The same income and earlier losses, {CGT_TAX_YEAR} rates. Your own gain is in bold.
          </p>
          <div className="table-scroll">
            <table className="data-table" id="gain-table">
              <thead>
                <tr>
                  <th className="num">Gain</th>
                  <th className="num">Taxable gain</th>
                  <th className="num">At {CGT_LOWER_RATE}%</th>
                  <th className="num">At {CGT_HIGHER_RATE}%</th>
                  <th className="num">Tax</th>
                  <th className="num">Effective rate</th>
                </tr>
              </thead>
              <tbody>
                {gains.map((g) => {
                  const row = cgtOnGain(g, input.income, input.lossesBroughtForward);
                  const mine = g === own;
                  const cell = (s: string) => (mine ? <strong>{s}</strong> : s);
                  return (
                    <tr key={g}>
                      <td className="num">{cell(money(g))}</td>
                      <td className="num">{cell(money(row.taxableGain))}</td>
                      <td className="num">{cell(money(row.atLower))}</td>
                      <td className="num">{cell(money(row.atHigher))}</td>
                      <td className="num">{cell(money(row.tax))}</td>
                      <td className="num">{cell(pct(row.effectiveRate))}</td>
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
