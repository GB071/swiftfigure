"use client";

import { useState, type ReactNode } from "react";
import { CurrencyPicker, Money, MoreOptions, SliderField } from "@/components/controls";
import { OverTimeChart } from "@/components/charts";
import { Notice } from "@/components/notice";
import { useCurrency, useFormat } from "@/lib/currency";
import { CHART_COLORS } from "@/lib/charts";
import { num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import { rentBuyProblem, rentVsBuy, type RentBuyInput } from "@/formulas/rent-vs-buy";

// Example assumptions in More options, not forecasts.
const ASSUME = { term: "30", growth: "3", rentUp: "3", ret: "5", buyCost: "3", sellCost: "6", owner: "1.5" };

export default function Calculator() {
  const [price, setPrice] = useState("400000");
  const [deposit, setDeposit] = useState("80000");
  const [rate, setRate] = useState("6");
  const [rent, setRent] = useState("1800");
  const [years, setYears] = useState("7");
  const [term, setTerm] = useState(ASSUME.term);
  const [growth, setGrowth] = useState(ASSUME.growth);
  const [rentUp, setRentUp] = useState(ASSUME.rentUp);
  const [ret, setRet] = useState(ASSUME.ret);
  const [buyCost, setBuyCost] = useState(ASSUME.buyCost);
  const [sellCost, setSellCost] = useState(ASSUME.sellCost);
  const [owner, setOwner] = useState(ASSUME.owner);
  useShareInputs({
    price: { value: price, set: setPrice },
    deposit: { value: deposit, set: setDeposit },
    rate: { value: rate, set: setRate },
    rent: { value: rent, set: setRent },
    years: { value: years, set: setYears },
    term: { value: term, set: setTerm },
    growth: { value: growth, set: setGrowth },
    rentup: { value: rentUp, set: setRentUp },
    return: { value: ret, set: setRet },
    buycost: { value: buyCost, set: setBuyCost },
    sellcost: { value: sellCost, set: setSellCost },
    owner: { value: owner, set: setOwner },
  });
  const f = useFormat();
  const { symbol } = useCurrency();

  const input: RentBuyInput = {
    homePrice: num(price),
    deposit: num(deposit),
    ratePct: num(rate),
    monthlyRent: num(rent),
    years: num(years),
    termYears: num(term),
    homeGrowthPct: num(growth),
    rentIncreasePct: num(rentUp),
    investReturnPct: num(ret),
    buyingCostsPct: num(buyCost),
    sellingCostsPct: num(sellCost),
    ownerCostsPct: num(owner),
  };
  const problem = rentBuyProblem(input);
  const r = problem ? null : rentVsBuy(input);
  const fin = r?.final;
  const changed =
    term !== ASSUME.term ||
    growth !== ASSUME.growth ||
    rentUp !== ASSUME.rentUp ||
    ret !== ASSUME.ret ||
    buyCost !== ASSUME.buyCost ||
    sellCost !== ASSUME.sellCost ||
    owner !== ASSUME.owner;
  const dash = <>-</>;
  const stay = Math.floor(input.years);
  const yearsText = (n: number) => `${n} year${n === 1 ? "" : "s"}`;
  const pctField = (
    id: string,
    label: string,
    hint: string,
    value: string,
    set: (v: string) => void,
    min: number,
    max: number,
    step = 0.1,
  ) => (
    <SliderField
      id={id}
      label={
        <>
          {label} <span className="label-hint">{hint}</span>
        </>
      }
      value={value}
      onChange={set}
      min={min}
      max={max}
      step={step}
      inputMin={-50}
      inputMax={50}
      suffix="%"
      bounds={[`${min}%`, `${max}%`]}
    />
  );

  let verdict: ReactNode = dash;
  if (r && fin) {
    if (Math.abs(r.buyingSaves) < 0.5) verdict = "About the same";
    else verdict = r.buyingSaves > 0 ? "Buying" : "Renting";
  }

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <CurrencyPicker />
          <SliderField
            id="price"
            label="Home price"
            value={price}
            onChange={setPrice}
            min={0}
            max={1500000}
            step={1000}
            inputMax={1000000000}
            prefix="currency"
            bounds={["0", "1.5M"]}
          />
          <SliderField
            id="deposit"
            label={
              <>
                Deposit <span className="label-hint">down payment</span>
              </>
            }
            value={deposit}
            onChange={setDeposit}
            min={0}
            max={500000}
            step={1000}
            inputMax={1000000000}
            prefix="currency"
            bounds={["0", "500K"]}
          />
          <SliderField
            id="rate"
            label={
              <>
                Mortgage rate <span className="label-hint">% a year</span>
              </>
            }
            value={rate}
            onChange={setRate}
            min={0}
            max={15}
            step={0.05}
            inputMax={30}
            suffix="%"
            bounds={["0%", "15%"]}
          />
          <SliderField
            id="rent"
            label={
              <>
                Rent for a similar home <span className="label-hint">per month</span>
              </>
            }
            value={rent}
            onChange={setRent}
            min={0}
            max={6000}
            step={10}
            inputMax={10000000}
            prefix="currency"
            bounds={["0", "6K"]}
          />
          <SliderField
            id="years"
            label="Years you plan to stay"
            value={years}
            onChange={setYears}
            min={1}
            max={30}
            step={1}
            inputMax={40}
            bounds={["1", "30"]}
          />

          <MoreOptions changed={changed}>
            <Notice tone="info" id="assumptions-note">
              These are example assumptions, not forecasts. Nobody knows future prices, rents or returns, so try a few
              values and see how the answer changes.
            </Notice>
            <SliderField
              id="term"
              label={
                <>
                  Mortgage term <span className="label-hint">years</span>
                </>
              }
              value={term}
              onChange={setTerm}
              min={5}
              max={40}
              step={1}
              inputMin={1}
              inputMax={40}
              bounds={["5", "40"]}
            />
            {pctField("growth", "Home price growth", "% a year, assumed", growth, setGrowth, -5, 10)}
            {pctField("rentup", "Rent increase", "% a year, assumed", rentUp, setRentUp, -5, 10)}
            {pctField("return", "Return on invested savings", "% a year, assumed", ret, setRet, 0, 12)}
            {pctField("buycost", "Buying costs", "% of the price: taxes, fees, legal costs", buyCost, setBuyCost, 0, 10)}
            {pctField("sellcost", "Selling costs", "% of the sale price: agent, legal costs", sellCost, setSellCost, 0, 10)}
            {pctField("owner", "Yearly owner costs", "% of the home's value: upkeep, insurance, property tax", owner, setOwner, 0, 5)}
          </MoreOptions>

          {problem && (
            <Notice tone="warning" id="problem">
              {problem}
            </Notice>
          )}
        </div>

        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">Cheaper over {problem ? "your stay" : yearsText(stay)}</div>
            <div className="value" id="verdict">
              {verdict}
            </div>
          </div>
          <div className="result-breakdown">
            <div className="result-row principal">
              <div className="key">Saves you</div>
              <div className="value" id="saving">
                {r ? <Money value={Math.abs(r.buyingSaves)} /> : dash}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Buying is cheaper from</div>
              <div className="value" id="break-even">
                {r ? (r.breakEvenYear ? `Year ${r.breakEvenYear}` : `Not within ${yearsText(stay)}`) : dash}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Net cost of renting</div>
              <div className="value" id="rent-cost">
                {fin ? <Money value={fin.rentNetCost} /> : dash}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Net cost of buying</div>
              <div className="value" id="buy-cost">
                {fin ? <Money value={fin.buyNetCost} /> : dash}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Monthly mortgage payment</div>
              <div className="value" id="payment">
                {r ? <Money value={r.monthlyPayment} decimals={2} /> : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Your share of the home if sold</div>
              <div className="value" id="equity">
                {fin ? <Money value={fin.equity} /> : dash}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {r && fin && (
        <section className="calc-extra">
          <h2>Net cost of renting and buying by year</h2>
          <p>
            The bars are the net cost of renting so far; the line is the net cost of buying, as if you sold at the end
            of that year. Buying is cheaper wherever the line is below the top of the bar.
            {r.rows.some((y) => y.buyNetCost < 0 || y.rentNetCost < 0) &&
              " A net cost below zero (you came out ahead) is drawn at zero; the table shows the exact figure."}
          </p>
          <OverTimeChart
            title="Net cost of renting and buying by year"
            labels={r.rows.map((y) => String(y.year))}
            bars={[{ label: "Renting", color: CHART_COLORS.invested, values: r.rows.map((y) => y.rentNetCost) }]}
            line={{ label: "Buying", color: CHART_COLORS.third, values: r.rows.map((y) => y.buyNetCost) }}
            period="Year"
            prefix={symbol}
          />
          <h2>Year by year</h2>
          <div className="table-scroll">
            <table className="data-table" id="year-table">
              <thead>
                <tr>
                  <th className="num">Year</th>
                  <th className="num">Rent paid</th>
                  <th className="num">Mortgage and owner costs</th>
                  <th className="num">Your share if sold</th>
                  <th className="num">Net cost of renting</th>
                  <th className="num">Net cost of buying</th>
                  <th>Cheaper</th>
                </tr>
              </thead>
              <tbody>
                {r.rows.map((y) => (
                  <tr key={y.year}>
                    <td className="num">{y.year}</td>
                    <td className="num">{f.money(y.rent)}</td>
                    <td className="num">{f.money(y.mortgage + y.ownerCosts)}</td>
                    <td className="num">{f.money(y.equity)}</td>
                    <td className="num">{f.money(y.rentNetCost)}</td>
                    <td className="num">{f.money(y.buyNetCost)}</td>
                    <td>{y.buyNetCost < y.rentNetCost ? "Buying" : "Renting"}</td>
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
