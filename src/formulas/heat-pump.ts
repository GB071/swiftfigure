// Heat pump vs gas boiler running costs. Used by the Heat Pump Calculator
// (src/calculators/energy/heat-pump-calculator.tsx) and its figure script
// (tools/figures/heat-pump-calculator.mts).
//
// The heat a home needs is the gas it burns times the boiler's efficiency.
// A heat pump delivers that heat using heat / SCOP units of electricity
// (SCOP = seasonal coefficient of performance: heat out per unit of
// electricity in, averaged over a heating season). Electricity standing
// charges are paid either way, so they are left out; the gas standing charge
// counts only when the gas supply is disconnected.

/** Ofgem energy price cap, average Direct Debit rates for England, Scotland
 * and Wales, 1 January to 31 March 2027. Gas includes 5% VAT; the page says
 * there is no VAT on electricity from 1 October 2026 to 30 June 2027.
 * Checked 10 December 2026 at
 * https://www.ofgem.gov.uk/information-consumers/energy-advice-households/get-energy-price-cap-standing-charges-and-unit-rates-region
 * Prices in pounds. The previous period (1 October to 31 December 2026) is
 * kept for the article's comparison. */
export const OFGEM_CAP = {
  period: "1 January to 31 March 2027",
  electricityPerKwh: 0.3269,
  gasPerKwh: 0.1096,
  gasStandingPerDay: 0.2965,
  electricityStandingPerDay: 0.5477,
} as const;
export const OFGEM_CAP_PREVIOUS = {
  period: "1 October to 31 December 2026",
  electricityPerKwh: 0.2632,
  gasPerKwh: 0.0797,
  gasStandingPerDay: 0.2968,
  electricityStandingPerDay: 0.5483,
} as const;

/** Boiler Upgrade Scheme (England and Wales), checked 10 December 2026 at
 * https://www.gov.uk/apply-boiler-upgrade-scheme/what-you-can-get
 * £7,500 for an air source or ground source heat pump; £2,500 for an
 * air-to-air heat pump; one grant per property. Until March 2027 an extra
 * £1,500 for air or ground source if the home is heated by oil or LPG and
 * has no mains gas connection (so not for a home switching from gas). */
export const BUS_GRANT = { airOrGroundSource: 7500, airToAir: 2500, offGasExtraUntilMarch2027: 1500 } as const;

export const HEAT_PUMP_SOURCES = {
  review: { checked: "2026-12-10", by: "2027-03-31", rates: "the Ofgem energy price cap for 1 January to 31 March 2027" },
  note: "Energy price cap rates for 1 January to 31 March 2027 (and 1 October to 31 December 2026), and Boiler Upgrade Scheme grants and eligibility, checked 10 December 2026.",
  links: [
    {
      label: "Energy price cap unit rates and standing charges",
      publisher: "Ofgem",
      url: "https://www.ofgem.gov.uk/your-energy-supply/your-energy-bill/energy-price-cap-unit-rates-and-standing-charges",
    },
    { label: "Apply for the Boiler Upgrade Scheme: what you can get", publisher: "GOV.UK", url: "https://www.gov.uk/apply-boiler-upgrade-scheme/what-you-can-get" },
    { label: "Apply for the Boiler Upgrade Scheme (England and Wales only)", publisher: "GOV.UK", url: "https://www.gov.uk/apply-boiler-upgrade-scheme" },
    { label: "Heat pumps technology guide (SCOP and seasonal performance)", publisher: "Sustainable Energy Authority of Ireland", url: "https://www.seai.ie/sites/default/files/publications/Heat-Pump-Technology-Guide.pdf" },
    { label: "Apply for the Boiler Upgrade Scheme: check if you're eligible", publisher: "GOV.UK", url: "https://www.gov.uk/apply-boiler-upgrade-scheme/check-if-youre-eligible" },
    { label: "Apply for the Boiler Upgrade Scheme: how to apply", publisher: "GOV.UK", url: "https://www.gov.uk/apply-boiler-upgrade-scheme/how-to-apply" },
  ],
};

/** Years shown in the cumulative cost chart and table. */
export const HEAT_PUMP_YEARS = 15;

export type HeatPumpInput = {
  /** Gas used in a year for heating and hot water, kWh. */
  gasKwh: number;
  gasPrice: number;
  electricityPrice: number;
  /** Boiler efficiency in percent (85 = 85%). */
  boilerEfficiency: number;
  scop: number;
  /** Gas supply disconnected, so the gas standing charge stops. */
  disconnectGas: boolean;
  gasStandingPerDay: number;
  installCost: number;
  grant: number;
};

export function heatPump(i: HeatPumpInput) {
  const heatKwh = (i.gasKwh * i.boilerEfficiency) / 100;
  const heatPumpKwh = heatKwh / i.scop;
  const gasUnitCost = i.gasKwh * i.gasPrice;
  const standingSaved = i.disconnectGas ? i.gasStandingPerDay * 365 : 0;
  const costNow = gasUnitCost + standingSaved;
  const costHeatPump = heatPumpKwh * i.electricityPrice;
  const saving = costNow - costHeatPump;
  const netInstall = Math.max(0, i.installCost - i.grant);
  const payback = netInstall > 0 && saving > 0 ? netInstall / saving : null;
  /** Electricity price at which the two cost the same. */
  const breakEvenElectricity = heatPumpKwh > 0 ? costNow / heatPumpKwh : 0;
  return { heatKwh, heatPumpKwh, gasUnitCost, standingSaved, costNow, costHeatPump, saving, netInstall, payback, breakEvenElectricity };
}

/** Cumulative costs from year 0 (installation) to `years`. */
export function heatPumpOverTime(i: HeatPumpInput, years = HEAT_PUMP_YEARS) {
  const r = heatPump(i);
  const rows = [];
  for (let y = 0; y <= years; y++) {
    const boiler = r.costNow * y;
    const heatPump = r.netInstall + r.costHeatPump * y;
    rows.push({ year: y, boiler, heatPump, difference: boiler - heatPump });
  }
  return rows;
}

/** Reason the inputs cannot be used, or null. */
export function heatPumpProblem(i: HeatPumpInput): string | null {
  if (!(i.gasKwh > 0)) return "Enter the gas you use in a year, in kWh, above zero.";
  if (!(i.gasPrice > 0)) return "Enter a gas price per kWh above zero.";
  if (!(i.electricityPrice > 0)) return "Enter an electricity price per kWh above zero.";
  if (!(i.boilerEfficiency > 0) || i.boilerEfficiency > 100) return "Enter a boiler efficiency between 1% and 100%.";
  if (!(i.scop > 0)) return "Enter a heat pump SCOP above zero.";
  if (!(i.gasStandingPerDay >= 0)) return "The gas standing charge cannot be negative.";
  if (!(i.installCost >= 0) || !(i.grant >= 0)) return "Installation cost and grant cannot be negative.";
  return null;
}
