"use client";

import { useState } from "react";
import { CurrencyPicker, Money, MoreOptions, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import { rentalProblem, rentalYield, type RentalInput } from "@/formulas/rental-yield";

// Rents shown in the table below the result, as a share of the entered rent.
const RENT_STEPS = [0.8, 0.9, 1, 1.1, 1.2];

export default function Calculator() {
  const [price, setPrice] = useState("250000");
  const [rent, setRent] = useState("1250");
  const [costs, setCosts] = useState("3000");
  const [empty, setEmpty] = useState("0");
  const [cash, setCash] = useState("0");
  const [mortgage, setMortgage] = useState("0");
  useShareInputs({
    price: { value: price, set: setPrice },
    rent: { value: rent, set: setRent },
    costs: { value: costs, set: setCosts },
    empty: { value: empty, set: setEmpty },
    cash: { value: cash, set: setCash },
    mortgage: { value: mortgage, set: setMortgage },
  });
  const f = useFormat();

  const input: RentalInput = {
    price: num(price),
    monthlyRent: num(rent),
    yearlyCosts: num(costs),
    emptyMonths: num(empty),
    cashInvested: num(cash),
    monthlyMortgage: num(mortgage),
  };
  const problem = rentalProblem(input);
  const r = rentalYield(input);
  const pct = (x: number) => `${f.num(x, 2)}%`;
  const dash = <>-</>;

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <CurrencyPicker />
          <SliderField
            id="price"
            label={
              <>
                Property price <span className="label-hint">or what it is worth now</span>
              </>
            }
            value={price}
            onChange={setPrice}
            min={0}
            max={1000000}
            step={1000}
            inputMax={1000000000}
            prefix="currency"
            bounds={["0", "1M"]}
          />
          <SliderField
            id="rent"
            label={
              <>
                Rent <span className="label-hint">per month</span>
              </>
            }
            value={rent}
            onChange={setRent}
            min={0}
            max={5000}
            step={10}
            inputMax={10000000}
            prefix="currency"
            bounds={["0", "5K"]}
          />
          <SliderField
            id="costs"
            label={
              <>
                Yearly costs{" "}
                <span className="label-hint">repairs, insurance, fees, tax</span>
              </>
            }
            value={costs}
            onChange={setCosts}
            min={0}
            max={20000}
            step={50}
            inputMax={100000000}
            prefix="currency"
            bounds={["0", "20K"]}
          />

          <MoreOptions changed={num(empty) !== 0 || num(cash) !== 0 || num(mortgage) !== 0}>
            <SliderField
              id="empty"
              label={
                <>
                  Months empty each year <span className="label-hint">no tenant, no rent</span>
                </>
              }
              value={empty}
              onChange={setEmpty}
              min={0}
              max={12}
              step={0.5}
              inputMax={12}
              bounds={["0", "12"]}
            />
            <SliderField
              id="cash"
              label={
                <>
                  Cash you put in <span className="label-hint">deposit plus buying costs, to see your cash return</span>
                </>
              }
              value={cash}
              onChange={setCash}
              min={0}
              max={300000}
              step={500}
              inputMax={1000000000}
              prefix="currency"
              bounds={["0", "300K"]}
            />
            <SliderField
              id="mortgage"
              label={
                <>
                  Mortgage payment <span className="label-hint">per month</span>
                </>
              }
              value={mortgage}
              onChange={setMortgage}
              min={0}
              max={5000}
              step={10}
              inputMax={10000000}
              prefix="currency"
              bounds={["0", "5K"]}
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
            <div className="label">Gross rental yield</div>
            <div className="value" id="gross-yield">
              {problem ? dash : pct(r.grossYield)}
            </div>
          </div>
          <div className="result-breakdown">
            <div className="result-row principal">
              <div className="key">Net rental yield</div>
              <div className="value" id="net-yield">
                {problem ? dash : pct(r.netYield)}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Yearly rent</div>
              <div className="value" id="yearly-rent">
                {problem ? dash : <Money value={r.yearlyRent} decimals={2} />}
              </div>
            </div>
            {!problem && r.rentLost > 0 && (
              <div className="result-row">
                <div className="key">Rent lost to empty months</div>
                <div className="value" id="rent-lost">
                  <Money value={0 - r.rentLost} decimals={2} />
                </div>
              </div>
            )}
            <div className="result-row">
              <div className="key">Yearly costs</div>
              <div className="value" id="yearly-costs">
                {problem ? dash : <Money value={0 - input.yearlyCosts} decimals={2} />}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Yearly net income</div>
              <div className="value" id="net-income">
                {problem ? dash : <Money value={r.netIncome} decimals={2} />}
              </div>
            </div>
            {!problem && r.yearlyMortgage > 0 && (
              <div className="result-row">
                <div className="key">After mortgage payments</div>
                <div className="value" id="cash-flow">
                  <Money value={r.cashFlow} decimals={2} />
                </div>
              </div>
            )}
            {!problem && r.cashOnCash !== null && (
              <div className="result-row">
                <div className="key">Cash-on-cash return</div>
                <div className="value" id="cash-on-cash">
                  {pct(r.cashOnCash)}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      {!problem && (
        <section className="calc-extra">
          <h2>Yields at other rents for this price</h2>
          <div className="table-scroll">
            <table className="data-table" id="rent-table">
              <thead>
                <tr>
                  <th className="num">Monthly rent</th>
                  <th className="num">Yearly rent</th>
                  <th className="num">Gross yield</th>
                  <th className="num">Net yield</th>
                </tr>
              </thead>
              <tbody>
                {RENT_STEPS.map((s) => {
                  const row = rentalYield({ ...input, monthlyRent: input.monthlyRent * s });
                  return (
                    <tr key={s}>
                      <td className="num">{f.money(input.monthlyRent * s, 2)}</td>
                      <td className="num">{f.money(row.yearlyRent, 2)}</td>
                      <td className="num">{pct(row.grossYield)}</td>
                      <td className="num">{pct(row.netYield)}</td>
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
