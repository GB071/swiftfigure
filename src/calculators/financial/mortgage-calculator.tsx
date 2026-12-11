"use client";

import { useEffect, useState } from "react";
import { Donut, OverTimeChart } from "@/components/charts";
import { CurrencyPicker, CurrencySymbol, ModeTabs, Money, Select, SliderField, MoreOptions } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { num } from "@/lib/format";
import { useCurrency, useFormat } from "@/lib/currency";
import { annualPropertyTax, downPaymentAmount, mortgage, yearsMonths, type PmiRule } from "@/formulas/mortgage";
import { flag, useShareInputs } from "@/lib/share-inputs";

const TOGGLE = { display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 14 } as const;

type Mode = "amount" | "percent";

/** Short string for a derived input value (no float noise). */
const str = (x: number, dp = 2) => String(+Math.max(0, x).toFixed(dp));

function termText(months: number) {
  const t = yearsMonths(months);
  if (!t.years) return `${t.months} mo`;
  return t.months ? `${t.years} yr ${t.months} mo` : `${t.years} yr`;
}

export default function Calculator() {
  // Price, down payment and loan are linked: price = down payment + loan.
  // Editing the price or the down payment recalculates the loan; editing the
  // loan keeps the down payment (or its percentage) and moves the price.
  const [price, setPriceState] = useState("400000");
  const [downMode, setDownModeState] = useState<Mode>("percent");
  const [down, setDownState] = useState("10");
  const [amount, setAmountState] = useState("360000");
  const [rate, setRate] = useState("6.5");
  const [term, setTerm] = useState("30");

  const [useCosts, setUseCosts] = useState(true);
  const [taxMode, setTaxMode] = useState<Mode>("percent");
  const [tax, setTax] = useState("1");
  const [insurance, setInsurance] = useState("1500");
  const [pmi, setPmi] = useState("0.5");
  const [pmiRule, setPmiRule] = useState<PmiRule>("auto78");
  const [hoa, setHoa] = useState("0");

  const [useExtra, setUseExtra] = useState(false);
  const [extra, setExtra] = useState("200");

  // Shared links set the raw values: price, down payment and loan arrive
  // together and already agree, so none of the linked setters run.
  const modes = ["amount", "percent"] as const;
  useShareInputs({
    price: { value: price, set: setPriceState },
    downtype: { value: downMode, set: (v) => setDownModeState(v as Mode), options: modes },
    down: { value: down, set: setDownState },
    loan: { value: amount, set: setAmountState },
    rate: { value: rate, set: setRate },
    years: { value: term, set: setTerm },
    costs: flag(useCosts, setUseCosts),
    taxtype: { value: taxMode, set: (v) => setTaxMode(v as Mode), options: modes },
    tax: { value: tax, set: setTax },
    insurance: { value: insurance, set: setInsurance },
    pmi: { value: pmi, set: setPmi },
    pmirule: { value: pmiRule, set: (v) => setPmiRule(v as PmiRule), options: ["auto78", "request80"] },
    hoa: { value: hoa, set: setHoa },
    extrapay: flag(useExtra, setUseExtra),
    extra: { value: extra, set: setExtra },
  });

  // First payment month for the payoff date: set after hydration so the
  // pre-rendered page does not depend on the build date.
  const [start, setStart] = useState<Date | null>(null);
  useEffect(() => {
    const d = new Date();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStart(new Date(d.getFullYear(), d.getMonth() + 1, 1));
  }, []);

  const f = useFormat();
  const { symbol } = useCurrency();

  const downMoney = (mode: Mode, value: string, p: string) => downPaymentAmount(mode, num(value), num(p));

  const setPrice = (v: string) => {
    setPriceState(v);
    setAmountState(str(num(v) - downMoney(downMode, down, v)));
  };
  const setDown = (v: string) => {
    setDownState(v);
    setAmountState(str(num(price) - downMoney(downMode, v, price)));
  };
  const setDownMode = (m: Mode) => {
    if (m === downMode) return;
    const money = downMoney(downMode, down, price);
    const p = num(price);
    setDownState(m === "amount" ? str(money) : str(p > 0 ? (money / p) * 100 : 0));
    setDownModeState(m);
  };
  const setAmount = (v: string) => {
    setAmountState(v);
    const loan = num(v);
    const pct = num(down);
    if (downMode === "percent" && pct >= 0 && pct < 100) setPriceState(str(loan / (1 - pct / 100)));
    else setPriceState(str(loan + downMoney(downMode, down, price)));
  };

  const P = num(amount);
  const homePrice = num(price);
  const downValue = downMoney(downMode, down, price);
  const years = num(term);
  const r = mortgage({
    loan: P,
    ratePct: num(rate),
    years,
    homePrice,
    propertyTaxAnnual: useCosts ? annualPropertyTax(taxMode, num(tax), homePrice) : 0,
    insuranceAnnual: useCosts ? num(insurance) : 0,
    pmiRatePct: useCosts ? num(pmi) : 0,
    pmiRule,
    hoaMonthly: useCosts ? num(hoa) : 0,
    extraMonthly: useExtra ? num(extra) : 0,
  });
  const downTooBig = homePrice > 0 && downValue > homePrice;
  // No loan or no term: nothing to repay. Show dashes and a notice rather
  // than a $0 payment or a negative interest figure.
  const noLoan = !(P > 0) || !(years > 0);
  const dash = <>-</>;

  let payoffDate = "";
  if (start && r.months > 0) {
    const d = new Date(start.getFullYear(), start.getMonth() + r.months - 1, 1);
    payoffDate = new Intl.DateTimeFormat(f.locale, { month: "short", year: "numeric" }).format(d);
  }

  return (
    <>
    <div className="calc-layout">
      <div className="calc-form">
        <CurrencyPicker />
        <SliderField
          id="home-price"
          label="Home price"
          value={price}
          onChange={setPrice}
          min={50000}
          max={2000000}
          step={5000}
          inputMax={1000000000}
          prefix="currency"
          bounds={["50K", "2M"]}
        />
        <div className="form-group" style={{ marginBottom: 0 }}>
          <ModeTabs
            ariaLabel="Down payment as"
            value={downMode}
            onChange={setDownMode}
            modes={[
              { value: "percent", label: "Down payment %" },
              { value: "amount", label: <>Down payment <CurrencySymbol /></> },
            ]}
          />
        </div>
        {downMode === "percent" ? (
          <SliderField
            id="down"
            label={
              <>
                Down payment <span className="label-hint">% of home price ({f.money(downValue, 2)})</span>
              </>
            }
            value={down}
            onChange={setDown}
            min={0}
            max={50}
            step={0.5}
            inputMax={100}
            suffix="%"
            bounds={["0%", "50%"]}
          />
        ) : (
          <SliderField
            id="down"
            label={
              <>
                Down payment <span className="label-hint">{homePrice > 0 ? `${+((downValue / homePrice) * 100).toFixed(2)}% of home price` : ""}</span>
              </>
            }
            value={down}
            onChange={setDown}
            min={0}
            max={500000}
            step={1000}
            inputMax={1000000000}
            prefix="currency"
            bounds={["0", "500K"]}
          />
        )}
        <SliderField
          id="amount"
          label={
            <>
              Loan amount <span className="label-hint">home price minus down payment</span>
            </>
          }
          value={amount}
          onChange={setAmount}
          min={10000}
          max={2000000}
          step={5000}
          inputMax={1000000000}
          prefix="currency"
          bounds={["10K", "2M"]}
          hint="Change the loan amount directly and the home price follows, keeping your down payment."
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
        {downTooBig && (
          <Notice tone="warning" id="down-problem">
            The down payment is more than the home price, so there is no loan to repay.
          </Notice>
        )}
        {noLoan && !downTooBig && (
          <Notice tone="warning" id="problem">
            Enter a loan amount and a loan term above zero.
          </Notice>
        )}

        <div>
          <label style={TOGGLE}>
            <input type="checkbox" id="use-costs" checked={useCosts} onChange={(e) => setUseCosts(e.target.checked)} /> Include property tax, insurance, PMI and HOA
          </label>
        </div>
        {useCosts && (
          <>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <ModeTabs
                ariaLabel="Property tax as"
                value={taxMode}
                onChange={(m) => {
                  if (m === taxMode) return;
                  const annual = annualPropertyTax(taxMode, num(tax), homePrice);
                  setTax(m === "amount" ? str(annual) : str(homePrice > 0 ? (annual / homePrice) * 100 : 0, 3));
                  setTaxMode(m);
                }}
                modes={[
                  { value: "percent", label: "Property tax %" },
                  { value: "amount", label: <>Property tax <CurrencySymbol /></> },
                ]}
              />
            </div>
            {taxMode === "percent" ? (
              <SliderField
                id="property-tax"
                label={
                  <>
                    Property tax <span className="label-hint">% of home price a year</span>
                  </>
                }
                value={tax}
                onChange={setTax}
                min={0}
                max={4}
                step={0.05}
                inputMax={100}
                suffix="%"
                bounds={["0%", "4%"]}
              />
            ) : (
              <SliderField
                id="property-tax"
                label={
                  <>
                    Property tax <span className="label-hint">a year</span>
                  </>
                }
                value={tax}
                onChange={setTax}
                min={0}
                max={30000}
                step={100}
                inputMax={100000000}
                prefix="currency"
                bounds={["0", "30K"]}
              />
            )}
            <SliderField
              id="insurance"
              label={
                <>
                  Homeowners insurance <span className="label-hint">a year</span>
                </>
              }
              value={insurance}
              onChange={setInsurance}
              min={0}
              max={10000}
              step={50}
              inputMax={100000000}
              prefix="currency"
              bounds={["0", "10K"]}
            />
            <SliderField
              id="pmi"
              label={
                <>
                  PMI <span className="label-hint">% of the loan a year, only if the loan is over 80% of the price</span>
                </>
              }
              value={pmi}
              onChange={setPmi}
              min={0}
              max={2}
              step={0.05}
              inputMax={10}
              suffix="%"
              bounds={["0%", "2%"]}
            />
            <SliderField
              id="hoa"
              label={
                <>
                  HOA fee <span className="label-hint">a month (optional)</span>
                </>
              }
              value={hoa}
              onChange={setHoa}
              min={0}
              max={1000}
              step={10}
              inputMax={100000}
              prefix="currency"
              bounds={["0", "1K"]}
            />
          </>
        )}

        <MoreOptions changed={useExtra || pmiRule !== "auto78"}>
          <div>
            <label style={TOGGLE}>
              <input type="checkbox" id="use-extra" checked={useExtra} onChange={(e) => setUseExtra(e.target.checked)} /> Add an extra monthly payment (overpayment)
            </label>
          </div>
          {useExtra && (
            <SliderField
              id="extra"
              label={
                <>
                  Extra payment <span className="label-hint">toward principal every month</span>
                </>
              }
              value={extra}
              onChange={setExtra}
              min={0}
              max={3000}
              step={25}
              inputMax={100000000}
              prefix="currency"
              bounds={["0", "3K"]}
            />
          )}
          {useCosts && (
            <div className="form-group">
              <label className="form-label" htmlFor="pmi-rule">
                PMI stops
              </label>
              <Select
                id="pmi-rule"
                value={pmiRule}
                onChange={(v) => setPmiRule(v as PmiRule)}
                searchable={false}
                options={[
                  { value: "auto78", label: "Automatically at 78% of the home price (original schedule)" },
                  { value: "request80", label: "When you ask, at 80% (overpayments count)" },
                ]}
              />
            </div>
          )}
        </MoreOptions>
      </div>

      <aside className="calc-result">
        <div className="result-summary">
          <div className="label">Monthly payment</div>
          <div className="value" id="monthly-total">
            {noLoan ? dash : <Money value={r.monthlyTotal} decimals={2} />}
          </div>
          {r.pmiMonths > 0 && r.pmiMonths < r.months && (
            <div className="form-hint" id="pmi-note">
              PMI stops after {r.pmiMonths} payments ({termText(r.pmiMonths)}); then {f.money(r.monthlyTotalAfterPmi, 2)} a month.
            </div>
          )}
        </div>
        <Donut
          money={true}
          segments={[
            { value: noLoan ? 0 : P, color: CHART_COLORS.invested, label: "Loan amount" },
            { value: noLoan ? 0 : Math.max(r.interest, 0), color: CHART_COLORS.returns, label: "Total interest" },
          ]}
        />
        <div className="result-breakdown" id="monthly-breakdown">
          <div className="result-row">
            <div className="key">Principal &amp; interest</div>
            <div className="value" id="emi">
              {noLoan ? dash : <Money value={r.payment} decimals={2} />}
            </div>
          </div>
          {useCosts && (
            <>
              <div className="result-row tax">
                <div className="key">Property tax</div>
                <div className="value" id="tax-monthly">
                  <Money value={r.taxMonthly} decimals={2} />
                </div>
              </div>
              <div className="result-row">
                <div className="key">Home insurance</div>
                <div className="value" id="insurance-monthly">
                  <Money value={r.insuranceMonthly} decimals={2} />
                </div>
              </div>
              <div className="result-row">
                <div className="key">PMI</div>
                <div className="value" id="pmi-monthly">
                  <Money value={r.pmiMonthly} decimals={2} />
                </div>
              </div>
              {r.hoaMonthly > 0 && (
                <div className="result-row">
                  <div className="key">HOA</div>
                  <div className="value" id="hoa-monthly">
                    <Money value={r.hoaMonthly} decimals={2} />
                  </div>
                </div>
              )}
            </>
          )}
          {useExtra && (
            <>
              <div className="result-row">
                <div className="key">Extra payment</div>
                <div className="value" id="extra-monthly">
                  <Money value={r.extraMonthly} decimals={2} />
                </div>
              </div>
              <div className="result-row total">
                <div className="key">You pay each month</div>
                <div className="value" id="monthly-with-extra">
                  <Money value={r.monthlyTotal + r.extraMonthly} decimals={2} />
                </div>
              </div>
            </>
          )}
        </div>
        <div className="result-breakdown" style={{ marginTop: 8 }}>
          <div className="result-row principal">
            <div className="key">Loan amount</div>
            <div className="value" id="principal">
              <Money value={P} decimals={2} />
            </div>
          </div>
          <div className="result-row interest">
            <div className="key">Total interest</div>
            <div className="value" id="interest">
              {noLoan ? dash : <Money value={r.interest} decimals={2} />}
            </div>
          </div>
          <div className="result-row total">
            <div className="key">Total of loan payments</div>
            <div className="value" id="total">
              {noLoan ? dash : <Money value={r.total} decimals={2} />}
            </div>
          </div>
          <div className="result-row">
            <div className="key">Paid off in</div>
            <div className="value" id="payoff">
              {r.months > 0 ? (payoffDate ? `${termText(r.months)} (${payoffDate})` : termText(r.months)) : "-"}
            </div>
          </div>
          {useExtra && (
            <>
              <div className="result-row">
                <div className="key">Time saved</div>
                <div className="value" id="time-saved">
                  {termText(r.monthsSaved)}
                </div>
              </div>
              <div className="result-row">
                <div className="key">Interest saved</div>
                <div className="value" id="interest-saved">
                  <Money value={r.interestSaved} decimals={2} />
                </div>
              </div>
            </>
          )}
          {r.pmiMonthly > 0 && (
            <div className="result-row">
              <div className="key">Total PMI</div>
              <div className="value" id="pmi-total">
                <Money value={r.pmiTotal} decimals={2} />
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>

    <section className="calc-extra embed-hide">
      <h2>Amortization schedule</h2>
      {r.extraMonthly > 0 && r.months > 0 && (
        <p id="schedule-note">
          Includes {f.money(r.extraMonthly, 2)} a month of extra payments, which are counted in principal paid. The loan is repaid after {r.months} payments instead of {r.baseMonths}.
        </p>
      )}
      {!noLoan && r.yearly.length > 0 && (
        <OverTimeChart
          title="Principal and interest paid each year, and the balance owed"
          labels={r.yearly.map((row) => String(row.year))}
          bars={[
            { label: "Principal paid", color: CHART_COLORS.invested, values: r.yearly.map((row) => row.principalPaid) },
            { label: "Interest paid", color: CHART_COLORS.returns, values: r.yearly.map((row) => row.interestPaid) },
          ]}
          line={{ label: "Balance", color: CHART_COLORS.third, values: r.yearly.map((row) => Math.max(0, row.balance)) }}
          start={{ line: P }}
          period="Year"
          prefix={symbol}
        />
      )}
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
            {r.yearly.map((row) => (
              <tr key={row.year}>
                <td>{row.year}</td>
                <td className="num">{f.money(row.principalPaid, 2)}</td>
                <td className="num">{f.money(row.interestPaid, 2)}</td>
                <td className="num">{f.money(Math.max(0, row.balance), 2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    </>
  );
}
