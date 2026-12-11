"use client";

import { useState, type ReactNode } from "react";
import { Donut, OverTimeChart } from "@/components/charts";
import { CurrencyPicker, CurrencySymbol, Money, MoreOptions, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useCurrency, useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import { DRAWDOWN_MAX_AGE, retirementDrawdown, retirementPlan } from "@/formulas/savings";

/** Withdrawal bars; the three CHART_COLORS are taken by the other series. */
const WITHDRAWAL_COLOR = "#ef4444";

/** A number input without a slider, as on the static page's rate fields. */
function NumberField({
  id,
  label,
  value,
  onChange,
  min,
  max,
  step,
  suffix,
  prefix,
  placeholder,
}: {
  id: string;
  label: ReactNode;
  value: string;
  onChange: (v: string) => void;
  min: number;
  max?: number;
  step: number;
  suffix?: ReactNode;
  prefix?: ReactNode;
  placeholder?: string;
}) {
  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>
        {label}
      </label>
      <div className="input-wrap">
        {prefix != null && <span className="prefix">{prefix}</span>}
        <input
          type="number"
          id={id}
          value={value}
          min={min}
          max={max}
          step={step}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
        {suffix != null && <span className="suffix">{suffix}</span>}
      </div>
    </div>
  );
}

export default function Calculator() {
  const [age, setAge] = useState("30");
  const [rage, setRage] = useState("65");
  const [life, setLife] = useState("85");
  const [expense, setExpense] = useState("3000");
  const [savings, setSavings] = useState("0");
  const [infl, setInfl] = useState("3");
  const [prerate, setPrerate] = useState("7");
  const [postrate, setPostrate] = useState("5");
  // Blank = follow the plan: the required monthly amount, and expenses × 12.
  const [save, setSave] = useState("");
  const [withdraw, setWithdraw] = useState("");
  useShareInputs({
    age: { value: age, set: setAge },
    rage: { value: rage, set: setRage },
    life: { value: life, set: setLife },
    expense: { value: expense, set: setExpense },
    savings: { value: savings, set: setSavings },
    infl: { value: infl, set: setInfl },
    prerate: { value: prerate, set: setPrerate },
    postrate: { value: postrate, set: setPostrate },
    save: { value: save, set: setSave },
    withdraw: { value: withdraw, set: setWithdraw },
  });
  const f = useFormat();
  const { symbol } = useCurrency();

  // The old page read the ages and expense with a bare `+value` (an empty
  // field is 0 either way) and the rest with `+value || 0`.
  const input = {
    age: +age,
    retireAge: +rage,
    lifeExpectancy: +life,
    monthlyExpense: +expense,
    saved: num(savings),
    inflationPct: num(infl),
    preReturnPct: num(prerate),
    postReturnPct: num(postrate),
  };
  const plan = retirementPlan(input);
  const dd = retirementDrawdown({
    ...input,
    monthlySaving: save.trim() === "" ? null : num(save),
    yearlyWithdrawal: withdraw.trim() === "" ? null : num(withdraw),
  });
  // The plan needs years to save and years in retirement. Without them the
  // formula gives $0 a month (or $0 needed), which would be misleading.
  const problem =
    +rage <= +age
      ? "Retirement age must be later than your current age."
      : +life <= +rage
        ? "Life expectancy must be later than your retirement age."
        : num(save) < 0 || num(withdraw) < 0
          ? "The monthly saving and yearly withdrawal cannot be negative."
          : null;
  const dash = <>-</>;
  const lastsText = dd.lastsToAge === null ? `Past age ${DRAWDOWN_MAX_AGE}` : `Age ${dd.lastsToAge}`;
  const rows = dd.rows;

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <CurrencyPicker />
          <SliderField id="age" label="Current age" value={age} onChange={setAge} min={18} max={60} suffix="Yr" />
          <SliderField id="rage" label="Retirement age" value={rage} onChange={setRage} min={40} max={75} suffix="Yr" />
          <SliderField id="life" label="Life expectancy" value={life} onChange={setLife} min={60} max={100} suffix="Yr" />
          <SliderField
            id="expense"
            label="Current monthly expenses"
            value={expense}
            onChange={setExpense}
            min={500}
            max={20000}
            step={100}
            prefix="currency"
          />
          <SliderField
            id="savings"
            label={
              <>
                Retirement savings so far <span className="label-hint">optional lump sum</span>
              </>
            }
            value={savings}
            onChange={setSavings}
            min={0}
            max={5000000}
            step={5000}
            prefix="currency"
          />
          <MoreOptions changed={infl !== "3" || prerate !== "7" || postrate !== "5" || save !== "" || withdraw !== ""}>
            <NumberField id="infl" label="Inflation rate" value={infl} onChange={setInfl} min={0} max={15} step={0.1} suffix="%" />
            <NumberField id="prerate" label="Return before retirement" value={prerate} onChange={setPrerate} min={1} max={20} step={0.1} suffix="%" />
            <NumberField id="postrate" label="Return during retirement" value={postrate} onChange={setPostrate} min={1} max={15} step={0.1} suffix="%" />
            <NumberField
              id="save"
              label={
                <>
                  Amount you will save each month <span className="label-hint">blank = the amount required</span>
                </>
              }
              value={save}
              onChange={setSave}
              min={0}
              step={10}
              prefix={<CurrencySymbol />}
              placeholder={problem ? "" : f.num(plan.monthly, 0)}
            />
            <NumberField
              id="withdraw"
              label={
                <>
                  Yearly withdrawal in retirement <span className="label-hint">today&apos;s money, rises with inflation; blank = expenses × 12</span>
                </>
              }
              value={withdraw}
              onChange={setWithdraw}
              min={0}
              step={100}
              prefix={<CurrencySymbol />}
              placeholder={f.num(num(expense) * 12, 0)}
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
            <div className="label">Savings needed at retirement</div>
            <div className="value" id="corpus">
              {problem ? dash : <Money value={plan.needed} decimals={2} />}
            </div>
          </div>
          <div className="result-summary">
            <div className="label">Your money lasts until</div>
            <div className="value" id="lasts">
              {problem ? "-" : lastsText}
            </div>
            {!problem && (
              <p className="text-muted" style={{ fontSize: 13, margin: "8px 0 0" }} id="lasts-note">
                Saving {f.money(dd.monthly, 0)} a month, then taking {f.money(dd.withdrawalToday, 0)} a year in today&apos;s money, rising with
                inflation.
              </p>
            )}
          </div>
          <Donut
            money={true}
            segments={[
              { value: problem ? 0 : plan.ownMoney, color: CHART_COLORS.invested, label: "What you pay in" },
              { value: problem ? 0 : Math.max(plan.needed - plan.ownMoney, 0), color: CHART_COLORS.returns, label: "Investment growth" },
            ]}
            // The chart splits the fund needed into what you pay in and growth; the rows below are other figures.
            legend={
              <p className="text-muted" style={{ fontSize: 13, textAlign: "center", margin: "12px 0 0", display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: 3, background: CHART_COLORS.invested }} /> What you pay in
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: 3, background: CHART_COLORS.returns }} /> Investment growth
                </span>
              </p>
            }
          />
          <div className="result-breakdown">
            <div className="result-row">
              <div className="key">Monthly expenses at retirement</div>
              <div className="value" id="futureExp">
                {problem ? dash : <Money value={plan.futureExpense} decimals={2} />}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Years in retirement</div>
              <div className="value" id="retYears">
                {problem ? "-" : String(plan.yearsInRetirement)}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Years to retire</div>
              <div className="value" id="toRet">
                {problem ? "-" : String(plan.yearsToRetire)}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Your savings at retirement</div>
              <div className="value" id="pot">
                {problem ? dash : <Money value={dd.pot} decimals={2} />}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Yearly withdrawal that lasts to age {problem ? "-" : dd.life} (today&apos;s money)</div>
              <div className="value" id="sustain">
                {problem || !isFinite(dd.sustainable) ? dash : <Money value={dd.sustainable} decimals={2} />}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Monthly investment required</div>
              <div className="value" id="sip">
                {problem ? dash : <Money value={plan.monthly} decimals={2} />}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {!problem && rows.length > 0 && (
        <section className="calc-extra">
          <h2>Year by year: saving, then drawing</h2>
          <OverTimeChart
            title="Contributions, growth and withdrawals each year, with the balance left"
            labels={rows.map((row) => String(row.age))}
            bars={[
              { label: "Contributions", color: CHART_COLORS.invested, values: rows.map((row) => row.contributions) },
              { label: "Growth", color: CHART_COLORS.returns, values: rows.map((row) => row.growth) },
              { label: "Withdrawals", color: WITHDRAWAL_COLOR, values: rows.map((row) => row.withdrawal) },
            ]}
            line={{ label: "Balance", color: CHART_COLORS.third, values: rows.map((row) => row.end) }}
            period="Age"
            prefix={symbol}
          />
          <div className="table-scroll">
            <table className="data-table" id="drawdown-table">
              <thead>
                <tr>
                  <th className="num">Age</th>
                  <th>Phase</th>
                  <th className="num">Contributions</th>
                  <th className="num">Growth</th>
                  <th className="num">Withdrawal</th>
                  <th className="num">Balance at year end</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.age}>
                    <td className="num">{row.age}</td>
                    <td>{row.phase === "saving" ? "Saving" : "Retired"}</td>
                    <td className="num">{f.money(row.contributions, 2)}</td>
                    <td className="num">{f.money(row.growth, 2)}</td>
                    <td className="num">{f.money(row.withdrawal, 2)}</td>
                    <td className="num">{f.money(row.end, 2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-muted" style={{ fontSize: 13 }}>
            Ages are rounded to whole years. Withdrawals are taken at the end of each year of retirement, in that year&apos;s prices.
            {dd.lastsToAge === null && ` The table stops at age ${DRAWDOWN_MAX_AGE}.`}
          </p>
        </section>
      )}
    </>
  );
}
