"use client";

import { useEffect, useRef, useState } from "react";
import { OverTimeChart } from "@/components/charts";
import { CurrencyPicker, CurrencySymbol, ModeTabs, Money, MoreOptions, SliderField } from "@/components/controls";
import { Notice } from "@/components/notice";
import { CHART_COLORS } from "@/lib/charts";
import { useCurrency, useFormat } from "@/lib/currency";
import { num } from "@/lib/format";
import { useShareInputs } from "@/lib/share-inputs";
import {
  UNIT_SYSTEMS,
  UNIT_TEXT,
  costOverTime,
  evFromKWhPer100,
  evProblem,
  evRunningCost,
  evToKWhPer100,
  fromKm,
  fuelFromLPer100,
  fuelToLPer100,
  priceFromPerLiter,
  pricePerLiter,
  toKm,
  type EvInput,
  type UnitSystem,
} from "@/formulas/ev-running-cost";

// Slider ranges per unit system (typed values may go higher).
const RANGE: Record<UnitSystem, { dist: number; fuelMin: number; fuelMax: number; priceMax: number; evMin: number; evMax: number }> = {
  uk: { dist: 30000, fuelMin: 10, fuelMax: 100, priceMax: 3, evMin: 1, evMax: 6 },
  us: { dist: 30000, fuelMin: 10, fuelMax: 80, priceMax: 10, evMin: 1, evMax: 6 },
  metric: { dist: 50000, fuelMin: 2, fuelMax: 20, priceMax: 3, evMin: 10, evMax: 35 },
};

/** Round for a converted field without trailing zeros: 37.47 -> "37.5". */
const round = (x: number, d: number) => (Number.isFinite(x) && x > 0 ? String(+x.toFixed(d)) : "0");

export default function Calculator() {
  const [units, setUnits] = useState<UnitSystem>("uk");
  const [distance, setDistance] = useState("8000");
  const [fuelEff, setFuelEff] = useState("45");
  const [fuelPrice, setFuelPrice] = useState("1.40");
  const [evEff, setEvEff] = useState("3.5");
  const [homePrice, setHomePrice] = useState("0.25");
  const [homeShare, setHomeShare] = useState("100");
  const [publicPrice, setPublicPrice] = useState("0.70");
  const [loss, setLoss] = useState("10");
  useShareInputs({
    units: { value: units, set: (v) => setUnits(v as UnitSystem), options: UNIT_SYSTEMS },
    distance: { value: distance, set: setDistance },
    fuel: { value: fuelEff, set: setFuelEff },
    price: { value: fuelPrice, set: setFuelPrice },
    ev: { value: evEff, set: setEvEff },
    home: { value: homePrice, set: setHomePrice },
    share: { value: homeShare, set: setHomeShare },
    public: { value: publicPrice, set: setPublicPrice },
    loss: { value: loss, set: setLoss },
  });
  const f = useFormat();
  const { symbol, code } = useCurrency();
  // Set once the visitor (or a shared link) has chosen units, so the
  // automatic choice below never overrides them.
  const unitsChosen = useRef(false);

  // Switching units converts the entered car and prices, so the result stays the same car.
  const switchUnits = (to: UnitSystem) => {
    unitsChosen.current = true;
    if (to === units) return;
    setDistance(round(fromKm(toKm(num(distance), units), to), 0));
    setFuelEff(round(fuelFromLPer100(fuelToLPer100(num(fuelEff), units), to), 1));
    setFuelPrice(round(priceFromPerLiter(pricePerLiter(num(fuelPrice), units), to), 2));
    setEvEff(round(evFromKWhPer100(evToKWhPer100(num(evEff), units), to), 1));
    setUnits(to);
  };

  // The page opens in UK units; US-dollar visitors get US miles and US mpg,
  // euro visitors kilometers and liters (2026-12-10). Once, after the
  // currency is known, and not when a shared link set the inputs.
  useEffect(() => {
    // dateLocale is set together with the real currency; before that the code is only the default.
    if (!f.dateLocale || unitsChosen.current || window.location.search.length > 1) return;
    const to: UnitSystem | null = code === "USD" ? "us" : code === "EUR" ? "metric" : null;
    if (!to) return;
    switchUnits(to);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code, f.dateLocale]);

  const input: EvInput = {
    units,
    distance: num(distance),
    fuelEfficiency: num(fuelEff),
    fuelPrice: num(fuelPrice),
    evEfficiency: num(evEff),
    homePrice: num(homePrice),
    homeShare: num(homeShare),
    publicPrice: num(publicPrice),
    lossPercent: num(loss),
  };
  const problem = evProblem(input);
  const r = evRunningCost(input);
  const rows = problem ? [] : costOverTime(r, 10);
  const t = UNIT_TEXT[units];
  const R = RANGE[units];
  const dash = <>-</>;
  const evCheaper = r.saving >= 0;

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <CurrencyPicker />
          <ModeTabs
            ariaLabel="Units"
            value={units}
            onChange={switchUnits}
            modes={[
              { value: "uk", label: "Miles, UK mpg" },
              { value: "us", label: "Miles, US mpg" },
              { value: "metric", label: "Km, L/100 km" },
            ]}
          />
          <SliderField
            id="distance"
            label={
              <>
                Distance you drive <span className="label-hint">{t.distance} a year</span>
              </>
            }
            value={distance}
            onChange={setDistance}
            min={0}
            max={R.dist}
            step={100}
            inputMax={1000000}
            bounds={["0", `${R.dist / 1000}K`]}
          />
          <SliderField
            id="fuel"
            label={
              <>
                Petrol or diesel car economy <span className="label-hint">{t.fuelEff}</span>
              </>
            }
            value={fuelEff}
            onChange={setFuelEff}
            min={R.fuelMin}
            max={R.fuelMax}
            step={0.1}
            inputMin={0}
            inputMax={1000}
            bounds={[String(R.fuelMin), String(R.fuelMax)]}
            hint={
              units === "metric"
                ? "Liters used per 100 km: lower is better."
                : units === "uk"
                  ? "UK mpg uses the imperial gallon of 4.54609 liters."
                  : "US mpg uses the US gallon of 3.785411784 liters."
            }
          />
          <SliderField
            id="price"
            label={
              <>
                Fuel price{" "}
                <span className="label-hint">
                  <CurrencySymbol /> per {t.fuelPer}
                </span>
              </>
            }
            value={fuelPrice}
            onChange={setFuelPrice}
            min={0}
            max={R.priceMax}
            step={0.01}
            inputMax={1000}
            prefix="currency"
            bounds={["0", String(R.priceMax)]}
          />
          <SliderField
            id="ev"
            label={
              <>
                Electric car economy <span className="label-hint">{t.evEff}</span>
              </>
            }
            value={evEff}
            onChange={setEvEff}
            min={R.evMin}
            max={R.evMax}
            step={0.1}
            inputMin={0}
            inputMax={1000}
            bounds={[String(R.evMin), String(R.evMax)]}
            hint={units === "metric" ? "kWh used per 100 km: lower is better." : "Miles per kWh: higher is better."}
          />
          <SliderField
            id="home"
            label={
              <>
                Home electricity price{" "}
                <span className="label-hint">
                  <CurrencySymbol /> per kWh
                </span>
              </>
            }
            value={homePrice}
            onChange={setHomePrice}
            min={0}
            max={1}
            step={0.01}
            inputMax={100}
            prefix="currency"
            bounds={["0", "1"]}
          />
          <Notice tone="info" id="price-note">
            The prices above are examples, not today&apos;s prices. Enter what you pay for fuel and electricity: your
            energy bill shows the price per kWh.
          </Notice>

          <MoreOptions changed={num(homeShare) !== 100 || publicPrice !== "0.70" || num(loss) !== 10}>
            <SliderField
              id="share"
              label={
                <>
                  Charging done at home <span className="label-hint">the rest at public chargers</span>
                </>
              }
              value={homeShare}
              onChange={setHomeShare}
              min={0}
              max={100}
              step={5}
              suffix="%"
              bounds={["0%", "100%"]}
            />
            <SliderField
              id="public"
              label={
                <>
                  Public charging price{" "}
                  <span className="label-hint">
                    <CurrencySymbol /> per kWh, example
                  </span>
                </>
              }
              value={publicPrice}
              onChange={setPublicPrice}
              min={0}
              max={1.5}
              step={0.01}
              inputMax={100}
              prefix="currency"
              bounds={["0", "1.5"]}
            />
            <SliderField
              id="loss"
              label={
                <>
                  Charging losses <span className="label-hint">% of the electricity bought that never reaches the battery</span>
                </>
              }
              value={loss}
              onChange={setLoss}
              min={0}
              max={30}
              step={1}
              inputMax={49}
              suffix="%"
              bounds={["0%", "30%"]}
              hint="An adjustable assumption, not a measured figure. Set 0% if your car's economy already counts it."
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
            <div className="label">{problem || evCheaper ? "Saving a year with the electric car" : "Extra cost a year with the electric car"}</div>
            <div className="value" id="saving-year">
              {problem ? dash : <Money value={Math.abs(r.saving)} decimals={2} />}
            </div>
          </div>
          <div className="result-breakdown">
            <div className="result-row">
              <div className="key">Fuel cost a year</div>
              <div className="value" id="fuel-year">
                {problem ? dash : <Money value={r.fuelYear} decimals={2} />}
              </div>
            </div>
            <div className="result-row principal">
              <div className="key">Charging cost a year</div>
              <div className="value" id="ev-year">
                {problem ? dash : <Money value={r.evYear} decimals={2} />}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Fuel cost a month</div>
              <div className="value" id="fuel-month">
                {problem ? dash : <Money value={r.fuelMonth} decimals={2} />}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Charging cost a month</div>
              <div className="value" id="ev-month">
                {problem ? dash : <Money value={r.evMonth} decimals={2} />}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Fuel cost per {t.perDistance}</div>
              <div className="value" id="fuel-per">
                {problem ? dash : <Money value={r.fuelPerDistance} decimals={2} />}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Charging cost per {t.perDistance}</div>
              <div className="value" id="ev-per">
                {problem ? dash : <Money value={r.evPerDistance} decimals={2} />}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Fuel used a year</div>
              <div className="value" id="fuel-used">
                {problem ? dash : `${f.num(r.fuelVolume, 0)} ${units === "us" ? "gallons" : "liters"}`}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Electricity bought a year</div>
              <div className="value" id="kwh-bought">
                {problem ? dash : `${f.num(r.boughtKWh, 0)} kWh`}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {!problem && (
        <section className="calc-extra">
          <h2>Running cost over 10 years</h2>
          <OverTimeChart
            title="Total charging cost and total fuel cost by year"
            labels={rows.map((x) => String(x.year))}
            bars={[{ label: "Electric car, total charging cost", color: CHART_COLORS.returns, values: rows.map((x) => x.ev) }]}
            line={{ label: "Petrol or diesel car, total fuel cost", color: CHART_COLORS.third, values: rows.map((x) => x.fuel) }}
            period="Year"
            prefix={symbol}
          />
          <p className="form-hint">At today&apos;s prices: the totals do not include future price changes.</p>
          <div className="table-scroll">
            <table className="data-table" id="years-table">
              <thead>
                <tr>
                  <th className="num">Year</th>
                  <th className="num">Fuel cost to date</th>
                  <th className="num">Charging cost to date</th>
                  <th className="num">{evCheaper ? "Saved to date" : "Extra cost to date"}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((x) => (
                  <tr key={x.year}>
                    <td className="num">{x.year}</td>
                    <td className="num">{f.money(x.fuel, 2)}</td>
                    <td className="num">{f.money(x.ev, 2)}</td>
                    <td className="num">{f.money(Math.abs(x.saving), 2)}</td>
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
