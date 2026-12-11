"use client";

import { useState } from "react";
import { CurrencyPicker, CurrencySymbol, ModeTabs, Money, MoreOptions, SliderField } from "@/components/controls";
import { OverTimeChart } from "@/components/charts";
import { Notice } from "@/components/notice";
import { useCurrency, useFormat } from "@/lib/currency";
import { CHART_COLORS } from "@/lib/charts";
import { num } from "@/lib/format";
import { flag, useShareInputs } from "@/lib/share-inputs";
import { heatPump, heatPumpOverTime, heatPumpProblem, OFGEM_CAP, type HeatPumpInput } from "@/formulas/heat-pump";

const DEFAULT_EFFICIENCY = "85";
const DEFAULT_SCOP = "3";

export default function Calculator() {
  const [gasKwh, setGasKwh] = useState("12000");
  const [gasPrice, setGasPrice] = useState(String(OFGEM_CAP.gasPerKwh));
  const [elecPrice, setElecPrice] = useState(String(OFGEM_CAP.electricityPerKwh));
  const [efficiency, setEfficiency] = useState(DEFAULT_EFFICIENCY);
  const [scop, setScop] = useState(DEFAULT_SCOP);
  const [disconnect, setDisconnect] = useState(false);
  const [standing, setStanding] = useState(String(OFGEM_CAP.gasStandingPerDay));
  const [install, setInstall] = useState("0");
  const [grant, setGrant] = useState("0");
  useShareInputs({
    gas: { value: gasKwh, set: setGasKwh },
    gasprice: { value: gasPrice, set: setGasPrice },
    elecprice: { value: elecPrice, set: setElecPrice },
    eff: { value: efficiency, set: setEfficiency },
    scop: { value: scop, set: setScop },
    disconnect: flag(disconnect, setDisconnect),
    standing: { value: standing, set: setStanding },
    install: { value: install, set: setInstall },
    grant: { value: grant, set: setGrant },
  });
  const f = useFormat();
  const { symbol } = useCurrency();

  const input: HeatPumpInput = {
    gasKwh: num(gasKwh),
    gasPrice: num(gasPrice),
    electricityPrice: num(elecPrice),
    boilerEfficiency: num(efficiency),
    scop: num(scop),
    disconnectGas: disconnect,
    gasStandingPerDay: num(standing),
    installCost: num(install),
    grant: num(grant),
  };
  const problem = heatPumpProblem(input);
  const r = heatPump(input);
  const rows = problem ? [] : heatPumpOverTime(input);
  const saves = r.saving >= 0;
  const hasInstall = input.installCost > 0;
  const dash = <>-</>;

  return (
    <>
      <div className="calc-layout">
        <div className="calc-form">
          <CurrencyPicker />
          <SliderField
            id="gas"
            label={
              <>
                Gas used in a year <span className="label-hint">kWh for heating and hot water, from your bill</span>
              </>
            }
            value={gasKwh}
            onChange={setGasKwh}
            min={0}
            max={40000}
            step={100}
            inputMax={1000000}
            suffix="kWh"
            bounds={["0", "40,000"]}
          />
          <SliderField
            id="gasprice"
            label={
              <>
                Gas price <span className="label-hint"><CurrencySymbol /> per kWh</span>
              </>
            }
            value={gasPrice}
            onChange={setGasPrice}
            min={0}
            max={0.5}
            step={0.0001}
            inputMax={100}
            prefix="currency"
            bounds={["0", "0.50"]}
          />
          <SliderField
            id="elecprice"
            label={
              <>
                Electricity price <span className="label-hint"><CurrencySymbol /> per kWh</span>
              </>
            }
            value={elecPrice}
            onChange={setElecPrice}
            min={0}
            max={1}
            step={0.0001}
            inputMax={100}
            prefix="currency"
            bounds={["0", "1.00"]}
          />
          <Notice tone="info" id="price-note">
            Prices start at the Ofgem price cap averages for {OFGEM_CAP.period} (England, Scotland and Wales, Direct
            Debit). Enter the unit rates on your own bill, especially outside Great Britain: 10.96p is 0.1096.
          </Notice>

          <MoreOptions
            changed={efficiency !== DEFAULT_EFFICIENCY || scop !== DEFAULT_SCOP || disconnect || num(install) !== 0 || num(grant) !== 0}
          >
            <SliderField
              id="eff"
              label={
                <>
                  Boiler efficiency <span className="label-hint">share of the gas that becomes heat; 85% is an example</span>
                </>
              }
              value={efficiency}
              onChange={setEfficiency}
              min={50}
              max={100}
              step={1}
              inputMin={1}
              inputMax={100}
              suffix="%"
              bounds={["50%", "100%"]}
            />
            <SliderField
              id="scop"
              label={
                <>
                  Heat pump SCOP{" "}
                  <span className="label-hint">units of heat for each unit of electricity over a year; 3 is an example, ask your installer</span>
                </>
              }
              value={scop}
              onChange={setScop}
              min={1}
              max={6}
              step={0.1}
              inputMin={0.1}
              inputMax={10}
              bounds={["1", "6"]}
            />
            <div className="form-group">
              <span className="form-label">Gas supply after the switch</span>
              <ModeTabs
                ariaLabel="Gas supply after the switch"
                value={disconnect ? "off" : "keep"}
                onChange={(v) => setDisconnect(v === "off")}
                modes={[
                  { value: "keep", label: "Keep gas" },
                  { value: "off", label: "Disconnect gas" },
                ]}
              />
            </div>
            {disconnect && (
              <SliderField
                id="standing"
                label={
                  <>
                    Gas standing charge saved <span className="label-hint"><CurrencySymbol /> per day</span>
                  </>
                }
                value={standing}
                onChange={setStanding}
                min={0}
                max={1}
                step={0.0001}
                inputMax={100}
                prefix="currency"
                bounds={["0", "1.00"]}
              />
            )}
            <SliderField
              id="install"
              label={
                <>
                  Installation cost <span className="label-hint">your quote, to see the payback</span>
                </>
              }
              value={install}
              onChange={setInstall}
              min={0}
              max={30000}
              step={100}
              inputMax={1000000}
              prefix="currency"
              bounds={["0", "30K"]}
            />
            <SliderField
              id="grant"
              label={
                <>
                  Grant <span className="label-hint">taken off the cost</span>
                </>
              }
              value={grant}
              onChange={setGrant}
              min={0}
              max={15000}
              step={100}
              inputMax={1000000}
              prefix="currency"
              bounds={["0", "15K"]}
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
            <div className="label">{problem || saves ? "Yearly saving with a heat pump" : "Extra yearly cost with a heat pump"}</div>
            <div className="value" id="saving">
              {problem ? dash : <Money value={Math.abs(r.saving)} decimals={2} />}
            </div>
          </div>
          <div className="result-breakdown">
            <div className="result-row">
              <div className="key">Yearly cost now (gas boiler)</div>
              <div className="value" id="cost-now">
                {problem ? dash : <Money value={r.costNow} decimals={2} />}
              </div>
            </div>
            {!problem && r.standingSaved > 0 && (
              <div className="result-row">
                <div className="key">of which gas standing charge</div>
                <div className="value" id="standing-saved">
                  <Money value={r.standingSaved} decimals={2} />
                </div>
              </div>
            )}
            <div className="result-row principal">
              <div className="key">Yearly cost with a heat pump</div>
              <div className="value" id="cost-heat-pump">
                {problem ? dash : <Money value={r.costHeatPump} decimals={2} />}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Heat your home needs</div>
              <div className="value" id="heat-kwh">
                {problem ? dash : `${f.num(r.heatKwh)} kWh`}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Electricity the heat pump uses</div>
              <div className="value" id="heat-pump-kwh">
                {problem ? dash : `${f.num(r.heatPumpKwh)} kWh`}
              </div>
            </div>
            <div className="result-row">
              <div className="key">Heat pump is cheaper while electricity is below</div>
              <div className="value" id="break-even-price">
                {problem ? (
                  dash
                ) : (
                  <>
                    <CurrencySymbol />
                    {f.num(r.breakEvenElectricity, 4)} per kWh
                  </>
                )}
              </div>
            </div>
            {!problem && hasInstall && (
              <>
                <div className="result-row">
                  <div className="key">Installation after grant</div>
                  <div className="value" id="net-install">
                    <Money value={r.netInstall} decimals={2} />
                  </div>
                </div>
                <div className="result-row total">
                  <div className="key">Simple payback</div>
                  <div className="value" id="payback">
                    {r.payback !== null
                      ? `${f.num(r.payback, 1)} years`
                      : r.netInstall === 0
                        ? "Paid for by the grant"
                        : "Never at these prices"}
                  </div>
                </div>
              </>
            )}
          </div>
        </aside>
      </div>

      {!problem && (
        <section className="calc-extra">
          <h2>Total cost over {rows.length - 1} years</h2>
          <OverTimeChart
            title="Total heating cost by year: heat pump (bars) and gas boiler (line)"
            labels={rows.map((row) => String(row.year))}
            bars={[{ label: "Heat pump (incl. installation after grant)", color: CHART_COLORS.invested, values: rows.map((row) => row.heatPump) }]}
            line={{ label: "Gas boiler", color: CHART_COLORS.third, values: rows.map((row) => row.boiler) }}
            period="Year"
            prefix={symbol}
          />
          <div className="table-scroll">
            <table className="data-table" id="year-table">
              <thead>
                <tr>
                  <th className="num">Year</th>
                  <th className="num">Gas boiler, total</th>
                  <th className="num">Heat pump, total</th>
                  <th className="num">Heat pump ahead by</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.year}>
                    <td className="num">{row.year}</td>
                    <td className="num">{f.money(row.boiler, 2)}</td>
                    <td className="num">{f.money(row.heatPump, 2)}</td>
                    <td className="num">{f.money(row.difference, 2)}</td>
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
