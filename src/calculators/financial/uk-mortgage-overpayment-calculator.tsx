"use client";

import { useEffect, useState } from "react";
import { ModeTabs, MoreOptions, SliderField } from "@/components/controls";
import { OverTimeChart } from "@/components/charts";
import { Notice } from "@/components/notice";
import { useFormat } from "@/lib/currency";
import { CHART_COLORS } from "@/lib/charts";
import { fmtMoneyIn, num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import { yearsMonths } from "@/formulas/mortgage";
import {
  monthsFrom,
  mortgageOverpayment,
  overpaymentProblem,
  type LumpEffect,
  type OverpaymentInput,
} from "@/formulas/mortgage-overpayment";

// UK page: pounds only, no currency picker. Same engine as the US Mortgage
// Payoff Calculator, plus the yearly overpayment allowance, the early
// repayment charge and the choice to cut the term or the payment.
const GBP = "£";
type Kind = "monthly" | "lump";

export default function Calculator() {
  const [balance, setBalance] = useState("200000");
  const [rate, setRate] = useState("4.5");
  const [years, setYears] = useState("25");
  const [kind, setKind] = useState<Kind>("monthly");
  const [monthly, setMonthly] = useState("200");
  const [lump, setLump] = useState("10000");
  const [effect, setEffect] = useState<LumpEffect>("term");
  const [lumpMonth, setLumpMonth] = useState("1");
  const [allowance, setAllowance] = useState("10");
  const [erc, setErc] = useState("2");
  const [dealYears, setDealYears] = useState("2");
  useShareInputs({
    balance: { value: balance, set: setBalance },
    rate: { value: rate, set: setRate },
    years: { value: years, set: setYears },
    type: { value: kind, set: (v) => setKind(v as Kind), options: ["monthly", "lump"] },
    monthly: { value: monthly, set: setMonthly },
    lump: { value: lump, set: setLump },
    reduce: { value: effect, set: (v) => setEffect(v as LumpEffect), options: ["term", "payment"] },
    month: { value: lumpMonth, set: setLumpMonth },
    allowance: { value: allowance, set: setAllowance },
    erc: { value: erc, set: setErc },
    deal: { value: dealYears, set: setDealYears },
  });
  const [now, setNow] = useState<{ year: number; month0: number } | null>(null);
  useEffect(() => {
    const d = new Date();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow({ year: d.getFullYear(), month0: d.getMonth() });
  }, []);

  const { locale, num: fnum } = useFormat();
  const money = (n: number, d = 2) => fmtMoneyIn(n, GBP, "GBP", d, locale);
  const pct = (n: number) => `${fnum(n, n % 1 ? 2 : 0)}%`;
  const span = (months: number) => {
    const t = yearsMonths(months);
    return `${t.years} yr ${t.months} mo`;
  };

  const isLump = kind === "lump";
  const input: OverpaymentInput = {
    balance: num(balance),
    ratePct: num(rate),
    years: num(years),
    extraMonthly: isLump ? 0 : num(monthly),
    lumpSum: isLump ? num(lump) : 0,
    lumpMonth: num(lumpMonth),
    lumpEffect: effect,
    allowancePct: num(allowance),
    ercPct: num(erc),
    ercYears: num(dealYears),
  };
  const problem = overpaymentProblem(input);
  const r = problem ? null : mortgageOverpayment(input);
  const lowerPayment = isLump && effect === "payment";
  const payoff = r && now ? monthsFrom(now.year, now.month0, r.months) : null;
  const payoffText = payoff ? new Date(payoff.year, payoff.month0, 1).toLocaleDateString(locale, { month: "long", year: "numeric" }) : null;
  const dash = "-";
  const maxMonth = Math.max(1, Math.round(num(years) * 12));
  const overYears = r ? r.yearly.filter((y) => y.overAllowance > 1e-6) : [];

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <SliderField
            id="balance"
            label={
              <>
                Mortgage balance <span className="label-hint">what you still owe</span>
              </>
            }
            value={balance}
            onChange={setBalance}
            min={0}
            max={1000000}
            step={1000}
            inputMax={100000000}
            prefix={GBP}
            bounds={["£0", "£1M"]}
          />
          <SliderField
            id="rate"
            label="Interest rate"
            value={rate}
            onChange={setRate}
            min={0}
            max={10}
            step={0.05}
            inputMax={30}
            suffix="%"
            bounds={["0%", "10%"]}
          />
          <SliderField
            id="years"
            label={
              <>
                Years left <span className="label-hint">on the mortgage</span>
              </>
            }
            value={years}
            onChange={setYears}
            min={1}
            max={40}
            step={1}
            inputMin={0}
            inputMax={50}
            bounds={["1", "40"]}
          />
          <ModeTabs
            ariaLabel="Type of overpayment"
            value={kind}
            onChange={setKind}
            modes={[
              { value: "monthly", label: "Monthly overpayment" },
              { value: "lump", label: "One-off lump sum" },
            ]}
          />
          {isLump ? (
            <>
              <SliderField
                id="lump"
                label={
                  <>
                    Lump sum <span className="label-hint">paid once</span>
                  </>
                }
                value={lump}
                onChange={setLump}
                min={0}
                max={100000}
                step={500}
                inputMax={100000000}
                prefix={GBP}
                bounds={["£0", "£100K"]}
              />
              <ModeTabs
                ariaLabel="After the lump sum"
                value={effect}
                onChange={setEffect}
                modes={[
                  { value: "term", label: "Reduce the term" },
                  { value: "payment", label: "Reduce the monthly payment" },
                ]}
              />
            </>
          ) : (
            <SliderField
              id="monthly"
              label={
                <>
                  Overpayment <span className="label-hint">every month, on top of your payment</span>
                </>
              }
              value={monthly}
              onChange={setMonthly}
              min={0}
              max={3000}
              step={10}
              inputMax={10000000}
              prefix={GBP}
              bounds={["£0", "£3K"]}
            />
          )}

          <MoreOptions changed={(isLump && lumpMonth !== "1") || num(allowance) !== 10 || num(erc) !== 2 || num(dealYears) !== 2}>
            {isLump && (
              <SliderField
                id="lump-month"
                label={
                  <>
                    Pay the lump sum in month <span className="label-hint">1 = with your next payment</span>
                  </>
                }
                value={lumpMonth}
                onChange={setLumpMonth}
                min={1}
                max={Math.min(maxMonth, 120)}
                step={1}
                inputMax={600}
                bounds={["1", String(Math.min(maxMonth, 120))]}
              />
            )}
            <SliderField
              id="allowance"
              label={
                <>
                  Yearly overpayment allowance <span className="label-hint">% of the balance you can overpay free of charge</span>
                </>
              }
              value={allowance}
              onChange={setAllowance}
              min={0}
              max={100}
              step={1}
              suffix="%"
              bounds={["0%", "100%"]}
            />
            <SliderField
              id="erc"
              label={
                <>
                  Early repayment charge <span className="label-hint">% of the amount above the allowance</span>
                </>
              }
              value={erc}
              onChange={setErc}
              min={0}
              max={10}
              step={0.5}
              inputMax={20}
              suffix="%"
              bounds={["0%", "10%"]}
            />
            <SliderField
              id="deal-years"
              label={
                <>
                  Years left on your deal <span className="label-hint">while the charge applies</span>
                </>
              }
              value={dealYears}
              onChange={setDealYears}
              min={0}
              max={10}
              step={1}
              inputMax={50}
              bounds={["0", "10"]}
            />
            <Notice tone="info" id="erc-note">
              Your lender sets the allowance and the charge, and they can change from deal to deal. The 10% and 2% here are
              examples: check your mortgage offer or ask your lender.
            </Notice>
          </MoreOptions>

          {problem && (
            <Notice tone="warning" id="problem">
              {problem}
            </Notice>
          )}
          {r && overYears.length > 0 && (
            <Notice tone="warning" id="allowance-warning">
              {overYears.map((y) => (
                <span key={y.year} style={{ display: "block" }}>
                  Year {fnum(y.year)}: you overpay {money(y.overpaid)}, which is {money(y.overAllowance)} over your {pct(input.allowancePct ?? 0)}{" "}
                  allowance of {money(y.allowance)}. At a {pct(input.ercPct ?? 0)} charge that costs {money(y.erc)}.
                </span>
              ))}
              <span style={{ display: "block" }}>
                Keep each year&apos;s overpayments within the allowance, or wait until your deal ends, to avoid the charge. Your lender sets both
                figures: check your mortgage offer.
              </span>
            </Notice>
          )}
        </div>

        <aside className="calc-result">
          <div className="result-summary">
            <div className="label">{lowerPayment ? "New monthly payment" : "Mortgage paid off in"}</div>
            <div className="value" id="headline">
              {r ? (lowerPayment ? money(r.newPayment) : span(r.months)) : dash}
            </div>
          </div>
          <div className="result-breakdown">
            <div className="result-row principal">
              <div className="key">Interest saved</div>
              <div className="value" id="interest-saved">
                {r ? money(r.interestSaved) : dash}
              </div>
            </div>
            {lowerPayment ? (
              <div className="result-row">
                <div className="key">Payment falls by</div>
                <div className="value" id="payment-cut">
                  {r ? money(r.payment - r.newPayment) : dash}
                </div>
              </div>
            ) : (
              <div className="result-row">
                <div className="key">Time saved</div>
                <div className="value" id="time-saved">
                  {r ? span(r.monthsSaved) : dash}
                </div>
              </div>
            )}
            <div className="result-row">
              <div className="key">Mortgage-free by</div>
              <div className="value" id="payoff-date">
                {r && payoffText ? payoffText : dash}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Monthly payment now</div>
              <div className="value" id="payment">
                {r ? money(r.payment) : dash}
              </div>
            </div>
            {r && r.erc > 0 && (
              <div className="result-row">
                <div className="key">Early repayment charges</div>
                <div className="value" id="erc-total">
                  {money(0 - r.erc)}
                </div>
              </div>
            )}
            <div className="result-row total">
              <div className="key">{r && r.erc > 0 ? "Saving after charges" : "Total interest, overpaying"}</div>
              <div className="value" id="net-saving">
                {r ? money(r.erc > 0 ? r.netSaving : r.interest) : dash}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {r && (
        <section className="calc-extra">
          <h2>Balance by year, overpaying or not</h2>
          <OverTimeChart
            title="Mortgage balance at the end of each year, overpaying compared with not overpaying"
            labels={r.yearly.map((y) => String(y.year))}
            bars={[{ label: "Balance overpaying", color: CHART_COLORS.invested, values: r.yearly.map((y) => y.balance) }]}
            line={{ label: "Balance not overpaying", color: CHART_COLORS.third, values: r.yearly.map((y) => y.baseBalance) }}
            start={{ line: input.balance, bars: [input.balance] }}
            period="Year"
            prefix={GBP}
          />
          <div className="table-scroll">
            <table className="data-table" id="year-table">
              <thead>
                <tr>
                  <th className="num">Year</th>
                  <th className="num">Overpaid</th>
                  <th className="num">Free allowance</th>
                  <th className="num">Charge</th>
                  <th className="num">Balance overpaying</th>
                  <th className="num">Balance not overpaying</th>
                </tr>
              </thead>
              <tbody>
                {r.yearly.map((y) => (
                  <tr key={y.year}>
                    <td className="num">{fnum(y.year)}</td>
                    <td className="num">{money(y.overpaid)}</td>
                    <td className="num">{y.inDeal ? money(y.allowance) : dash}</td>
                    <td className="num">{y.inDeal ? money(y.erc) : dash}</td>
                    <td className="num">{money(y.balance)}</td>
                    <td className="num">{money(y.baseBalance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="form-hint">
            The allowance is worked out on the balance at the start of each year and only applies while your deal&apos;s charges do (here,
            the first {fnum(input.ercYears ?? 0)} {input.ercYears === 1 ? "year" : "years"}). Some lenders use the balance at the start of
            the deal or a calendar year instead.
          </p>
        </section>
      )}
    </>
  );
}
