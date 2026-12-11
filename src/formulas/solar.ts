// Solar panel payback: how long the electricity savings take to repay the
// cost of a home solar system, and what it saves over its life. Used by the
// Solar Panel Payback Calculator and its figure script
// (tools/figures/solar-payback-calculator.mts).
//
// Model, year by year (year 1 is the first full year):
//   generation(y) = G × (1 - loss)^(y - 1)            panels lose a little output each year
//   price(y)      = P × (1 + rise)^(y - 1)            the price you pay for grid electricity
//   saving(y)     = generation(y) × (S × price(y) + (1 - S) × export price)
// where S is the share of the generation used at home (plus the extra share
// a battery adds, capped at 100%). Power used at home saves the full grid
// price; power sent to the grid earns the export price, which is kept flat.
// Net cost = system cost + battery cost - grants. Payback is the point where
// cumulative savings reach the net cost, interpolated inside the year.
// No interest, maintenance, inverter replacement or tax is included.
//
// Incentives are a plain user input: rules differ by country and change.
// Status checked 2026-12-10 (stated in the article, not used in the maths):
// - US: the IRS Residential Clean Energy Credit page says the credit "is not
//   available for any property placed in service after December 31, 2025"
//   (page last reviewed 23 November 2026).
// - UK: HMRC VAT Notice 708/6 says installing energy-saving materials,
//   including solar panels, in homes is zero-rated until 31 March 2027 and
//   reverts to the 5% reduced rate from 1 April 2027 (page updated
//   31 January 2024).

export const SOLAR_SOURCES = {
  review: { checked: "2026-12-10", by: "2027-03-31" },
  note: "Incentive rules checked 10 December 2026. The calculator does not apply any incentive itself; enter grants or credits you qualify for in More options.",
  links: [
    { label: "Residential Clean Energy Credit", publisher: "IRS", url: "https://www.irs.gov/credits-deductions/residential-clean-energy-credit" },
    { label: "VAT on energy-saving materials and heating equipment (VAT Notice 708/6)", publisher: "GOV.UK", url: "https://www.gov.uk/guidance/vat-on-energy-saving-materials-and-heating-equipment-notice-7086" },
    { label: "Photovoltaic degradation rates: an analytical review (median 0.5% a year)", publisher: "US Department of Energy (OSTI), NREL", url: "https://www.osti.gov/biblio/1045052" },
  ],
};

/** Years the results and table cover. */
export const SOLAR_YEARS = 25;

/** Rough yearly generation: kW × peak sun hours a day × 365 × performance ratio. */
export const estimateGeneration = (sizeKw: number, sunHours: number, performancePct: number) =>
  sizeKw * sunHours * 365 * (performancePct / 100);

export type SolarInput = {
  /** Installed price of the panels, inverter and fitting. */
  systemCost: number;
  /** kWh the system makes in its first year. */
  yearlyKwh: number;
  /** Grid electricity price per kWh. */
  price: number;
  /** Share of the generation used at home, 0-100. */
  selfUsePct: number;
  /** Paid per kWh sent to the grid. */
  exportPrice: number;
  /** Yearly rise in the grid electricity price, %. */
  priceRisePct: number;
  /** Output lost each year, %. */
  lossPct: number;
  batteryCost: number;
  /** Extra percentage points of generation used at home thanks to a battery. */
  batteryExtraPct: number;
  /** Upfront grants, rebates or credits, taken off the cost. */
  grants: number;
};

export type SolarYear = {
  year: number;
  kwh: number;
  price: number;
  /** Saved by using solar power instead of buying it. */
  homeSaving: number;
  /** Earned from power sent to the grid. */
  exportIncome: number;
  saving: number;
  cumulative: number;
  cumulativeHome: number;
  cumulativeExport: number;
  /** Cumulative savings minus the net cost. */
  net: number;
};

/** Share of generation used at home after the battery, 0-1. */
export const selfUseShare = (i: SolarInput) => Math.min(100, Math.max(0, i.selfUsePct + i.batteryExtraPct)) / 100;

export const netCost = (i: SolarInput) => i.systemCost + i.batteryCost - i.grants;

export function solarSchedule(i: SolarInput, years = SOLAR_YEARS): SolarYear[] {
  const s = selfUseShare(i);
  const cost = netCost(i);
  const rows: SolarYear[] = [];
  let cumHome = 0, cumExport = 0;
  for (let y = 1; y <= years; y++) {
    const kwh = i.yearlyKwh * Math.pow(1 - i.lossPct / 100, y - 1);
    const price = i.price * Math.pow(1 + i.priceRisePct / 100, y - 1);
    const homeSaving = kwh * s * price;
    const exportIncome = kwh * (1 - s) * i.exportPrice;
    cumHome += homeSaving;
    cumExport += exportIncome;
    const cumulative = cumHome + cumExport;
    rows.push({ year: y, kwh, price, homeSaving, exportIncome, saving: homeSaving + exportIncome, cumulative, cumulativeHome: cumHome, cumulativeExport: cumExport, net: cumulative - cost });
  }
  return rows;
}

/** Years until cumulative savings reach the net cost (fractional), or null if not within the rows. */
export function paybackYears(rows: SolarYear[], cost: number): number | null {
  if (cost <= 0) return 0;
  let before = 0;
  for (const r of rows) {
    if (r.cumulative >= cost) return r.year - 1 + (cost - before) / r.saving;
    before = r.cumulative;
  }
  return null;
}

export function solarPayback(i: SolarInput, years = SOLAR_YEARS) {
  const rows = solarSchedule(i, years);
  const cost = netCost(i);
  const payback = paybackYears(rows, cost);
  const total = rows.length ? rows[rows.length - 1].cumulative : 0;
  const profit = total - cost;
  return {
    rows,
    netCost: cost,
    firstYearSaving: rows[0]?.saving ?? 0,
    /** Fractional years to break even, null if longer than the period. */
    payback,
    /** The year in which it breaks even (1-based), null if not within the period. */
    paybackYear: payback === null ? null : Math.max(1, Math.ceil(payback)),
    totalSavings: total,
    /** Savings over the period minus the net cost. */
    profit,
    /** Profit as a share of the net cost, %. */
    simpleReturn: cost > 0 ? (profit / cost) * 100 : null,
    /** Simple return spread evenly over the years, %. */
    yearlyReturn: cost > 0 ? (profit / cost / years) * 100 : null,
  };
}

/** Reason the inputs cannot be used, or null. */
export function solarProblem(i: SolarInput): string | null {
  if (!(i.systemCost > 0)) return "Enter the system cost above zero.";
  if (!(i.yearlyKwh > 0)) return "Enter a yearly generation above zero (check the system size and sun hours).";
  if (!(i.price > 0)) return "Enter your electricity price per kWh above zero.";
  if (!(i.selfUsePct >= 0 && i.selfUsePct <= 100)) return "Enter a home use share between 0% and 100%.";
  if (!(i.exportPrice >= 0)) return "Enter an export price of zero or more.";
  if (!(i.priceRisePct > -100)) return "Enter a yearly price change above -100%.";
  if (!(i.lossPct >= 0 && i.lossPct < 100)) return "Enter a yearly output loss between 0% and 99%.";
  if (!(i.batteryCost >= 0) || !(i.batteryExtraPct >= 0)) return "Enter battery figures of zero or more.";
  if (!(i.grants >= 0)) return "Enter grants of zero or more.";
  if (i.grants >= i.systemCost + i.batteryCost) return "Grants must be less than the total cost.";
  return null;
}
