"use client";

// US paycheck: dollars only, because the tax rules are US federal rules.

import { useState } from "react";
import { Donut } from "@/components/charts";
import { ModeTabs, Select, SliderField, MoreOptions } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useFormat } from "@/lib/currency";
import { fmtMoneyIn, num } from "@/lib/format";
import { CATCH_UP_50, CATCH_UP_60_63, DEFERRAL_LIMIT, type CatchUpAge } from "@/formulas/retirement-401k";
import {
  FILING_STATUS_LABELS,
  FREQUENCY_LABELS,
  TAX_YEAR,
  annualFromHourly,
  paycheck,
  paycheckProblem,
  type FilingStatus,
  type Amounts,
  type PayFrequency,
} from "@/formulas/us-tax";
import { STATE_CODES, STATE_NAMES, stateRule, type StateCode } from "@/formulas/us-state-tax";
import { useShareInputs } from "@/lib/share-inputs";

type Mode = "salary" | "hourly";

const FREQUENCIES = (Object.keys(FREQUENCY_LABELS) as PayFrequency[]).map((v) => ({ value: v, label: FREQUENCY_LABELS[v] }));
const STATUSES = (Object.keys(FILING_STATUS_LABELS) as FilingStatus[]).map((v) => ({ value: v, label: FILING_STATUS_LABELS[v] }));
const AGES: { value: CatchUpAge; label: string }[] = [
  { value: "under50", label: "Under 50" },
  { value: "50plus", label: "50 to 59, or 64 and over" },
  { value: "60to63", label: "60 to 63" },
];
const STATES: { value: StateCode | ""; label: string }[] = [
  { value: "", label: "Choose your state" },
  ...STATE_CODES.map((c) => ({ value: c, label: STATE_NAMES[c] })),
];
const PERIOD_NAMES: Record<PayFrequency, string> = {
  weekly: "per week",
  biweekly: "per paycheck",
  semimonthly: "per paycheck",
  monthly: "per month",
  annual: "per year",
};

export default function Calculator() {
  const [mode, setMode] = useState<Mode>("salary");
  const [salary, setSalary] = useState("75000");
  const [rate, setRate] = useState("25");
  const [hours, setHours] = useState("40");
  const [frequency, setFrequency] = useState<PayFrequency>("biweekly");
  const [status, setStatus] = useState<FilingStatus>("single");
  const [k401, setK401] = useState("5");
  const [age, setAge] = useState<CatchUpAge>("under50");
  const [other, setOther] = useState("0");
  const [stateRate, setStateRate] = useState("4");
  const [usState, setUsState] = useState<StateCode | "">("");
  const [local, setLocal] = useState("0");
  useShareInputs({
    mode: { value: mode, set: (v) => setMode(v as Mode), options: ["salary", "hourly"] },
    salary: { value: salary, set: setSalary },
    rate: { value: rate, set: setRate },
    hours: { value: hours, set: setHours },
    pay: { value: frequency, set: (v) => setFrequency(v as PayFrequency), options: FREQUENCIES.map((o) => o.value) },
    status: { value: status, set: (v) => setStatus(v as FilingStatus), options: STATUSES.map((o) => o.value) },
    k401: { value: k401, set: setK401 },
    age: { value: age, set: (v) => setAge(v as CatchUpAge), options: AGES.map((o) => o.value) },
    other: { value: other, set: setOther },
    state: { value: stateRate, set: setStateRate },
    st: { value: usState, set: (v) => setUsState(v as StateCode | ""), options: STATES.map((o) => o.value) },
    local: { value: local, set: setLocal },
  });

  const f = useFormat();
  const usd = (n: number, d = 2) => fmtMoneyIn(n, "$", "USD", d, f.locale);
  // Up to 2 decimals without trailing zeros: 22%, 7.65%, 29.6%.
  const pct = (n: number) => {
    const v = +n.toFixed(2);
    return `${f.num(v, Number.isInteger(v) ? 0 : Number.isInteger(+(v * 10).toFixed(6)) ? 1 : 2)}%`;
  };

  const annualGross = mode === "salary" ? num(salary) : annualFromHourly(num(rate), num(hours));
  const input = {
    annualGross,
    frequency,
    status,
    retirementPct: num(k401),
    catchUp: age,
    otherPreTaxPerPeriod: num(other),
    stateRatePct: num(stateRate),
    state: usState,
    localRatePct: num(local),
  };
  const rule = stateRule(usState);
  const stateName = usState ? STATE_NAMES[usState] : "";
  const problem = paycheckProblem(input);
  const r = problem ? null : paycheck(input);
  const p = r?.perPeriod;
  const a = r?.annual;
  const dash = "-";
  const periodName = PERIOD_NAMES[frequency];

  const rows: { key: keyof Amounts; id: string; label: string; minus?: boolean }[] = [
    { key: "gross", id: "gross", label: "Gross pay" },
    { key: "retirement", id: "retirement", label: "401(k) / 403(b)", minus: true },
    { key: "otherPreTax", id: "other-pretax", label: "Other pre-tax deductions", minus: true },
    { key: "federal", id: "federal", label: "Federal income tax", minus: true },
    { key: "socialSecurity", id: "social-security", label: "Social Security", minus: true },
    { key: "medicare", id: "medicare", label: "Medicare", minus: true },
    { key: "state", id: "state", label: rule ? `State income tax (${stateName})` : "State income tax (your rate)", minus: true },
    { key: "local", id: "local", label: "Local income tax", minus: true },
    { key: "net", id: "net", label: "Net (take-home) pay" },
  ];

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <ModeTabs
            ariaLabel="How you are paid"
            value={mode}
            onChange={setMode}
            modes={[
              { value: "salary", label: "Annual salary" },
              { value: "hourly", label: "Hourly" },
            ]}
          />
          {mode === "salary" ? (
            <SliderField
              id="salary"
              label="Annual salary (before tax)"
              value={salary}
              onChange={setSalary}
              min={0}
              max={500000}
              step={1000}
              inputMax={100000000}
              prefix="$"
              bounds={["$0", "$500K"]}
            />
          ) : (
            <>
              <SliderField
                id="hourly-rate"
                label="Hourly rate"
                value={rate}
                onChange={setRate}
                min={0}
                max={200}
                step={0.25}
                inputMax={100000}
                prefix="$"
                bounds={["$0", "$200"]}
              />
              <SliderField
                id="hours"
                label="Hours per week"
                value={hours}
                onChange={setHours}
                min={0}
                max={80}
                step={0.5}
                inputMax={168}
                suffix="hrs"
                bounds={["0", "80"]}
                hint={r ? <>Annual gross: {usd(annualGross, 2)} (rate x hours x 52 weeks)</> : undefined}
              />
            </>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="frequency">
              Pay frequency
            </label>
            <Select id="frequency" value={frequency} onChange={(v) => setFrequency(v as PayFrequency)} options={FREQUENCIES} ariaLabel="Pay frequency" searchable={false} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="status">
              Filing status
            </label>
            <Select id="status" value={status} onChange={(v) => setStatus(v as FilingStatus)} options={STATUSES} ariaLabel="Filing status" searchable={false} />
          </div>

          <SliderField
            id="k401"
            label={
              <>
                401(k) / 403(b) contribution <span className="label-hint">% of gross pay, pre-tax</span>
              </>
            }
            value={k401}
            onChange={setK401}
            min={0}
            max={50}
            step={0.5}
            inputMax={100}
            suffix="%"
            bounds={["0%", "50%"]}
          />
          <div className="form-group">
            <label className="form-label" htmlFor="us-state">
              State you live in
            </label>
            <Select id="us-state" value={usState} onChange={(v) => setUsState(v as StateCode | "")} options={STATES} ariaLabel="State" />
            {rule && (
              <p className="form-hint" id="state-rule">
                {rule.kind === "none" ? `${stateName} has no state income tax on wages.` : `${stateName}, ${TAX_YEAR}: ${rule.summary}`}
              </p>
            )}
          </div>
          {!rule && (
            <SliderField
              id="state-rate"
              label={
                <>
                  State income tax <span className="label-hint">flat % estimate</span>
                </>
              }
              value={stateRate}
              onChange={setStateRate}
              min={0}
              max={15}
              step={0.1}
              inputMax={20}
              suffix="%"
              bounds={["0%", "15%"]}
              hint={
                usState
                  ? `Exact tables for ${stateName} are coming; enter your rate. One flat rate on your taxable wages.`
                  : "Choose your state above, or enter one flat rate on your taxable wages. Use 0 if your state has no income tax."
              }
            />
          )}
          <MoreOptions changed={age !== "under50" || num(other) !== 0 || num(local) !== 0}>
            <div className="form-group">
              <label className="form-label" htmlFor="age">
                Your age at the end of {TAX_YEAR} <span className="label-hint">sets the 401(k) limit</span>
              </label>
              <Select id="age" value={age} onChange={(v) => setAge(v as CatchUpAge)} options={AGES} ariaLabel="Age band" searchable={false} />
            </div>
            <SliderField
              id="other-pretax-input"
              label={
                <>
                  Other pre-tax deductions <span className="label-hint">$ {periodName}</span>
                </>
              }
              value={other}
              onChange={setOther}
              min={0}
              max={1000}
              step={5}
              inputMax={1000000}
              prefix="$"
              bounds={["$0", "$1K"]}
              hint="Health, dental and vision premiums, HSA or FSA paid through a cafeteria (Section 125) plan. These reduce income tax and Social Security and Medicare."
            />
            <SliderField
              id="local-rate"
              label={
                <>
                  Local income tax <span className="label-hint">city or county, flat %</span>
                </>
              }
              value={local}
              onChange={setLocal}
              min={0}
              max={5}
              step={0.05}
              inputMax={10}
              suffix="%"
              bounds={["0%", "5%"]}
              hint="Only if your city or county taxes income. Applied to the same wages as federal income tax."
            />
          </MoreOptions>

          {problem && (
            <Notice tone="warning" id="problem">
              {problem}
            </Notice>
          )}
          {r?.retirementCapped && (
            <Notice tone="info" id="capped">
              Your 401(k) contribution is capped at the {TAX_YEAR} limit of {usd(r.retirementLimit, 0)} for your age (
              {usd(DEFERRAL_LIMIT, 0)}, plus {usd(CATCH_UP_50, 0)} from age 50 or {usd(CATCH_UP_60_63, 0)} at ages 60 to 63).
            </Notice>
          )}
        </div>

        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">Take-home pay {periodName}</div>
            <div className="value" id="net-value">
              {p ? usd(p.net) : dash}
            </div>
          </div>
          <Donut
            money={"$"}
            segments={[
              { value: a ? Math.max(a.net, 0) : 0, color: CHART_COLORS.returns, label: "Take-home pay" },
              { value: a ? a.federal + a.socialSecurity + a.medicare + a.state + a.local : 0, color: CHART_COLORS.third, label: "Taxes" },
              { value: a ? a.retirement + a.otherPreTax : 0, color: CHART_COLORS.invested, label: "Pre-tax deductions" },
            ]}
          />
          <div className="result-breakdown">
            <div className="result-row interest">
              <div className="key">Take-home pay</div>
              <div className="value">{p ? usd(p.net) : dash}</div>
            </div>
            <div className="result-row tax">
              <div className="key">Taxes</div>
              <div className="value" id="taxes-value">
                {p ? usd(p.federal + p.socialSecurity + p.medicare + p.state + p.local) : dash}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">Pre-tax deductions</div>
              <div className="value">{p ? usd(p.retirement + p.otherPreTax) : dash}</div>
            </div>
            <div className="result-row total">
              <div className="key">Effective tax rate</div>
              <div className="value" id="effective-rate">
                {r ? pct(r.effectiveRatePct) : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Federal tax bracket</div>
              <div className="value" id="marginal-federal">
                {r ? pct(r.marginalFederalPct) : dash}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Combined marginal rate</div>
              <div className="value" id="marginal-combined">
                {r ? pct(r.marginalCombinedPct) : dash}
              </div>
            </div>
          </div>
        </aside>
      </div>

      <section className="calc-extra">
        <h2>Paycheck breakdown</h2>
        <div className="table-scroll">
          <table className="data-table" id="breakdown">
            <thead>
              <tr>
                <th>Item</th>
                {frequency !== "annual" && <th className="num">{periodName.replace(/^per /, "Per ")}</th>}
                <th className="num">Per year</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const k = row.key;
                const sign = row.minus ? "-" : "";
                return (
                  <tr key={row.key} id={`row-${row.id}`}>
                    <td>{row.key === "net" || row.key === "gross" ? <strong>{row.label}</strong> : row.label}</td>
                    {frequency !== "annual" && (
                      <td className="num" data-period={row.id}>
                        {p ? sign + usd(p[k]) : dash}
                      </td>
                    )}
                    <td className="num" data-annual={row.id}>
                      {a ? sign + usd(a[k]) : dash}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {r && (
          <p className="form-hint" id="paycheck-notes">
            Tax year {TAX_YEAR}. Standard deduction {usd(r.standardDeduction, 0)}; federal taxable income {usd(r.taxableIncome, 0)}.
            {a && a.additionalMedicare > 0 && <> Medicare includes {usd(a.additionalMedicare)} a year of Additional Medicare Tax.</>}
            {rule && rule.kind !== "none" && <> {stateName} taxable income {usd(r.stateTaxable, 0)}.</>} An estimate of
            the year&apos;s tax spread evenly over each paycheck, not your employer&apos;s exact withholding. Credits, itemized deductions, dependent
            exemptions and the tips, overtime and senior deductions are not included.
          </p>
        )}
      </section>
    </>
  );
}
