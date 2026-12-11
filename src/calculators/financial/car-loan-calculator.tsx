"use client";

import { useState } from "react";
import { Donut, OverTimeChart } from "@/components/charts";
import { CurrencyPicker, ModeTabs, Money, MoreOptions, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useCurrency, useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import { carLoan, carLoanProblem, type CarLoanInput } from "@/formulas/car-loan";
import { loanYearByYear } from "@/formulas/loan";

export default function Calculator() {
  const [amount, setAmount] = useState("25000");
  const [rate, setRate] = useState("7");
  const [term, setTerm] = useState("5");
  // Added 2026-12-10: down payment, trade-in, sales tax and fees. All start at
  // zero, so the price is the amount financed until one is set.
  const [down, setDown] = useState("0");
  const [tradeIn, setTradeIn] = useState("0");
  const [owed, setOwed] = useState("0");
  const [tax, setTax] = useState("0");
  const [taxAfterTradeIn, setTaxAfterTradeIn] = useState<"after" | "full">("after");
  const [fees, setFees] = useState("0");

  const input: CarLoanInput = {
    price: num(amount),
    down: num(down),
    tradeIn: num(tradeIn),
    owed: num(owed),
    taxPct: num(tax),
    taxAfterTradeIn: taxAfterTradeIn === "after",
    fees: num(fees),
    ratePct: num(rate),
    years: num(term),
  };
  const r = carLoan(input);
  const problem = carLoanProblem(input);
  const P = r.financed;
  const { payment, totalPaid: total, interest } = r;
  const extras = input.down + input.tradeIn + input.owed + input.taxPct + input.fees !== 0;
  // No price or no term: nothing to repay, so show dashes and a notice
  // rather than a $0 payment or a negative interest figure.
  const valid = !problem;
  const dash = <>-</>;
  const f = useFormat();
  const { symbol } = useCurrency();
  // Same loan maths as the result; empty for a term that is not whole months.
  const yearly = valid ? loanYearByYear(P, num(rate), num(term)) : [];
  const sumPrincipal = yearly.reduce((s, y) => s + y.principalPaid, 0);
  const sumInterest = yearly.reduce((s, y) => s + y.interestPaid, 0);

  return (
    <>
    <div className="calc-layout">
      <div className="calc-form">
        <CurrencyPicker />
        <SliderField
          id="amount"
          label="Vehicle price"
          value={amount}
          onChange={setAmount}
          min={1000}
          max={150000}
          step={500}
          prefix="currency"
          bounds={["1K", "150K"]}
        />
        <SliderField
          id="rate"
          label="Interest rate"
          value={rate}
          onChange={setRate}
          min={1}
          max={20}
          step={0.05}
          suffix="%"
          bounds={["1%", "20%"]}
        />
        <SliderField
          id="tenure"
          label="Loan term"
          value={term}
          onChange={setTerm}
          min={1}
          max={8}
          suffix="Yr"
          bounds={["1 Yr", "8 Yr"]}
        />
        <MoreOptions changed={extras}>
          <SliderField id="down" label="Down payment" value={down} onChange={setDown} min={0} max={50000} step={500} inputMax={100000000} prefix="currency" bounds={["0", "50K"]} />
          <SliderField id="tradein" label="Trade-in value" value={tradeIn} onChange={setTradeIn} min={0} max={50000} step={500} inputMax={100000000} prefix="currency" bounds={["0", "50K"]} />
          <SliderField
            id="owed"
            label={
              <>
                Owed on the trade-in <span className="label-hint">what is left on its loan</span>
              </>
            }
            value={owed}
            onChange={setOwed}
            min={0}
            max={50000}
            step={500}
            inputMax={100000000}
            prefix="currency"
            bounds={["0", "50K"]}
          />
          <SliderField
            id="tax"
            label={
              <>
                Sales tax <span className="label-hint">your state and local rate; 0 where VAT is in the price</span>
              </>
            }
            value={tax}
            onChange={setTax}
            min={0}
            max={12}
            step={0.05}
            inputMax={30}
            suffix="%"
            bounds={["0%", "12%"]}
          />
          <ModeTabs
            ariaLabel="What the sales tax is charged on"
            value={taxAfterTradeIn}
            onChange={setTaxAfterTradeIn}
            modes={[
              { value: "after", label: "Tax on price minus trade-in" },
              { value: "full", label: "Tax on full price" },
            ]}
          />
          <SliderField
            id="fees"
            label={
              <>
                Fees added to the loan <span className="label-hint">documentation, title and registration</span>
              </>
            }
            value={fees}
            onChange={setFees}
            min={0}
            max={5000}
            step={50}
            inputMax={100000000}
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
          <div className="label">Monthly payment</div>
          <div className="value" id="emi">
            {valid ? <Money value={payment} decimals={2} /> : dash}
          </div>
        </div>
        <Donut
          money={true}
          segments={[
            { value: valid ? P : 0, color: CHART_COLORS.invested, label: "Amount borrowed" },
            { value: valid ? Math.max(interest, 0) : 0, color: CHART_COLORS.returns, label: "Total interest" },
          ]}
        />
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">{extras ? "Amount financed" : "Principal"}</div>
            <div className="value" id="principal">
              {valid ? <Money value={P} decimals={2} /> : dash}
            </div>
          </div>
          {valid && input.taxPct > 0 && (
            <div className="result-row">
              <div className="key">Sales tax</div>
              <div className="value" id="sales-tax">
                <Money value={r.tax} decimals={2} />
              </div>
            </div>
          )}
          <div className="result-row interest">
            <div className="key">Total interest</div>
            <div className="value" id="interest">
              {valid ? <Money value={interest} decimals={2} /> : dash}
            </div>
          </div>
          <div className="result-row total">
            <div className="key">{extras ? "Total of payments" : "Total amount"}</div>
            <div className="value" id="total">
              {valid ? <Money value={total} decimals={2} /> : dash}
            </div>
          </div>
          {valid && extras && (
            <div className="result-row">
              <div className="key">Total cost of the car</div>
              <div className="value" id="total-cost">
                <Money value={r.totalCost} decimals={2} />
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>

    {yearly.length > 0 && (
      <section className="calc-extra">
        <h2>Year-by-year repayments</h2>
        <OverTimeChart
          title="Principal and interest paid each year, and the balance owed"
          labels={yearly.map((y) => String(y.year))}
          bars={[
            { label: "Principal paid", color: CHART_COLORS.invested, values: yearly.map((y) => y.principalPaid) },
            { label: "Interest paid", color: CHART_COLORS.returns, values: yearly.map((y) => y.interestPaid) },
          ]}
          line={{ label: "Balance", color: CHART_COLORS.third, values: yearly.map((y) => y.balance) }}
          start={{ line: P }}
          period="Year"
          prefix={symbol}
        />
        <div className="table-scroll">
          <table className="data-table" id="schedule">
            <thead>
              <tr>
                <th>Year</th>
                <th className="num">Principal paid</th>
                <th className="num">Interest paid</th>
                <th className="num">Balance</th>
              </tr>
            </thead>
            <tbody>
              {yearly.map((row) => (
                <tr key={row.year}>
                  <td>{row.year}</td>
                  <td className="num">{f.money(row.principalPaid, 2)}</td>
                  <td className="num">{f.money(row.interestPaid, 2)}</td>
                  <td className="num">{f.money(Math.max(0, row.balance), 2)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">Total</th>
                <td className="num" id="schedule-principal">{f.money(sumPrincipal, 2)}</td>
                <td className="num" id="schedule-interest">{f.money(sumInterest, 2)}</td>
                <td className="num"></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    )}
    </>
  );
}
