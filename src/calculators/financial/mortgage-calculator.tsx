"use client";

import { useState } from "react";
import { Donut } from "@/components/charts";
import { CurrencyPicker, Money, SliderField } from "@/components/controls";
import { CHART_COLORS } from "@/lib/charts";
import { num } from "@/lib/format";
import { fmtMoney } from "@/lib/format";
import { useCurrency } from "@/lib/currency";
import { amortizationSchedule, amortizingLoan } from "@/formulas/loan";

export default function Calculator() {
  const [amount, setAmount] = useState("300000");
  const [rate, setRate] = useState("6.5");
  const [term, setTerm] = useState("25");

  const P = num(amount);
  const years = num(term);
  const { payment, total, interest } = amortizingLoan(P, num(rate), years);
  const schedule = amortizationSchedule(P, num(rate), years);
  const { symbol } = useCurrency();

  return (
    <>
    <div className="calc-layout">
      <div className="calc-form">
        <CurrencyPicker />
        <SliderField
          id="amount"
          label="Loan amount"
          value={amount}
          onChange={setAmount}
          min={10000}
          max={2000000}
          step={5000}
          prefix="currency"
          bounds={["10K", "2M"]}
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
          max={30}
          suffix="Yr"
          bounds={["1 Yr", "30 Yr"]}
        />
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Monthly payment</div>
          <div className="value" id="emi">
            <Money value={Math.round(payment)} />
          </div>
        </div>
        <Donut
          segments={[
            { value: P, color: CHART_COLORS.invested },
            { value: Math.max(interest, 0), color: CHART_COLORS.returns },
          ]}
        />
        <div className="result-breakdown">
          <div className="result-row principal">
            <div className="key">Principal</div>
            <div className="value" id="principal">
              <Money value={Math.round(P)} />
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Total interest</div>
            <div className="value" id="interest">
              <Money value={Math.round(interest)} />
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Total amount</div>
            <div className="value" id="total">
              <Money value={Math.round(total)} />
            </div>
          </div>
        </div>
      </aside>
    </div>

    <section className="calc-extra">
      <h2>Amortization schedule</h2>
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
            {schedule.map((row) => (
              <tr key={row.year}>
                <td>{row.year}</td>
                <td className="num">{fmtMoney(Math.round(row.principalPaid), symbol)}</td>
                <td className="num">{fmtMoney(Math.round(row.interestPaid), symbol)}</td>
                <td className="num">{fmtMoney(Math.max(0, Math.round(row.balance)), symbol)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    </>
  );
}
