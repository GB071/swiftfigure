// UK property purchase taxes on a residential purchase by an individual:
// Stamp Duty Land Tax (England and Northern Ireland), Land and Buildings
// Transaction Tax (Scotland) and Land Transaction Tax (Wales). Shared by the
// stamp duty calculator and tools/figures/stamp-duty-calculator.mts.
//
// Sources (checked 2026-11-30):
// - SDLT residential rates from 1 April 2025 (0/2/5/10/12%), first-time buyer
//   relief (0% to 300,000, 5% to 500,000, no relief above 500,000), the 5%
//   higher rates surcharge and the 2% non-UK resident surcharge:
//   https://www.gov.uk/stamp-duty-land-tax/residential-property-rates
// - SDLT higher rates table from 1 April 2025 and the GBP 40,000 minimum:
//   https://www.gov.uk/guidance/stamp-duty-land-tax-buying-an-additional-residential-property
// - Non-resident surcharge: 2 percentage points on top of all other residential
//   rates, including first-time buyer and higher rates, for GBP 40,000 or more:
//   https://www.gov.uk/guidance/rates-of-stamp-duty-land-tax-for-non-uk-residents
// - LBTT residential bands (0/2/5/10/12%), first-time buyer relief raising the
//   nil rate band to 175,000: https://revenue.scot/taxes/land-buildings-transaction-tax/residential-property
//   and unchanged for 2026-27 per the Scottish Budget 2026 to 2027 tax ready
//   reckoners: https://www.gov.scot/publications/scottish-budget-2026-2027-scottish-tax-ready-reckoners/pages/4/
// - LBTT Additional Dwelling Supplement, 8% of the price from 5 December 2024,
//   not charged below GBP 40,000:
//   https://revenue.scot/taxes/land-buildings-transaction-tax/additional-dwelling-supplement-ads
// - LTT main residential rates (from 10 October 2022) and higher residential
//   rates (from 11 December 2024): https://www.gov.wales/land-transaction-tax-rates-and-bands
//   and the GBP 40,000 minimum for higher rates:
//   https://www.gov.wales/higher-rates-land-transaction-tax-overview
//   Wales has no first-time buyer relief.

export type Nation = "england" | "scotland" | "wales";
export type BuyerType = "standard" | "first" | "additional";

export const NATION_LABELS: Record<Nation, string> = {
  england: "England or Northern Ireland",
  scotland: "Scotland",
  wales: "Wales",
};

export const TAX_NAMES: Record<Nation, string> = {
  england: "Stamp Duty Land Tax",
  scotland: "Land and Buildings Transaction Tax",
  wales: "Land Transaction Tax",
};

export const BUYER_LABELS: Record<BuyerType, string> = {
  standard: "Home mover or standard purchase",
  first: "First-time buyer",
  additional: "Additional property (second home, buy-to-let)",
};

/** One band: `rate` (percent) applies to the part of the price above `from` up to the next band's `from`. */
export type Band = { from: number; rate: number };

export const SDLT_STANDARD: Band[] = [
  { from: 0, rate: 0 },
  { from: 125000, rate: 2 },
  { from: 250000, rate: 5 },
  { from: 925000, rate: 10 },
  { from: 1500000, rate: 12 },
];
export const SDLT_FIRST_TIME: Band[] = [
  { from: 0, rate: 0 },
  { from: 300000, rate: 5 },
];
/** First-time buyer relief is lost entirely above this price. */
export const SDLT_FIRST_TIME_CAP = 500000;
export const SDLT_HIGHER_SURCHARGE = 5;
export const SDLT_NON_RESIDENT_SURCHARGE = 2;
/** Higher rates, the non-resident surcharge and ADS do not apply below this price. */
export const SURCHARGE_MIN_PRICE = 40000;

export const LBTT_STANDARD: Band[] = [
  { from: 0, rate: 0 },
  { from: 145000, rate: 2 },
  { from: 250000, rate: 5 },
  { from: 325000, rate: 10 },
  { from: 750000, rate: 12 },
];
export const LBTT_FIRST_TIME: Band[] = [
  { from: 0, rate: 0 },
  { from: 175000, rate: 2 },
  { from: 250000, rate: 5 },
  { from: 325000, rate: 10 },
  { from: 750000, rate: 12 },
];
/** Additional Dwelling Supplement, percent of the whole price. */
export const LBTT_ADS_RATE = 8;

export const LTT_MAIN: Band[] = [
  { from: 0, rate: 0 },
  { from: 225000, rate: 6 },
  { from: 400000, rate: 7.5 },
  { from: 750000, rate: 10 },
  { from: 1500000, rate: 12 },
];
export const LTT_HIGHER: Band[] = [
  { from: 0, rate: 5 },
  { from: 180000, rate: 8.5 },
  { from: 250000, rate: 10 },
  { from: 400000, rate: 12.5 },
  { from: 750000, rate: 15 },
  { from: 1500000, rate: 17 },
];

export type BandRow = {
  from: number;
  /** null for the top band. */
  to: number | null;
  /** Total rate on this slice, percent, including any surcharge. */
  rate: number;
  /** Part of the price in this band. */
  amount: number;
  tax: number;
};

export type PropertyTaxResult = {
  nation: Nation;
  taxName: string;
  rows: BandRow[];
  /** Flat supplement on the whole price (Scotland ADS), 0 if none. */
  supplement: number;
  supplementRate: number;
  total: number;
  /** total / price, percent. */
  effectiveRate: number;
  /** First-time buyer relief was applied. */
  firstTimeRelief: boolean;
  /** Notes about the rules applied (relief lost, surcharge not applicable...). */
  notes: string[];
};

/** Tax on `price` by marginal bands, with `extra` percentage points added to every band. */
export function bandRows(price: number, bands: Band[], extra = 0): BandRow[] {
  const rows: BandRow[] = [];
  for (let i = 0; i < bands.length; i++) {
    const from = bands[i].from;
    const to = i + 1 < bands.length ? bands[i + 1].from : null;
    const amount = Math.max(0, Math.min(price, to ?? Infinity) - from);
    const rate = bands[i].rate + extra;
    rows.push({ from, to, rate, amount, tax: (amount * rate) / 100 });
  }
  return rows;
}

export function propertyTaxProblem(price: number): string | null {
  if (!Number.isFinite(price) || price < 0) return "Enter a purchase price of zero or more.";
  return null;
}

/**
 * Tax on a residential purchase. `nonResident` applies only in England and
 * Northern Ireland (the SDLT 2% surcharge); it is ignored elsewhere.
 */
export function propertyTax(price: number, nation: Nation, buyer: BuyerType, nonResident = false): PropertyTaxResult {
  const notes: string[] = [];
  const surchargeApplies = price >= SURCHARGE_MIN_PRICE;
  let rows: BandRow[];
  let supplement = 0;
  let supplementRate = 0;
  let firstTimeRelief = false;

  if (nation === "england") {
    let extra = 0;
    if (buyer === "additional") {
      if (surchargeApplies) extra += SDLT_HIGHER_SURCHARGE;
      else notes.push("The higher rates do not apply below £40,000.");
    }
    if (nonResident) {
      if (surchargeApplies) extra += SDLT_NON_RESIDENT_SURCHARGE;
      else notes.push("The non-UK resident surcharge does not apply below £40,000.");
    }
    if (buyer === "first" && price <= SDLT_FIRST_TIME_CAP) {
      firstTimeRelief = true;
      rows = bandRows(price, SDLT_FIRST_TIME, extra);
    } else {
      if (buyer === "first") notes.push("First-time buyer relief is not available above £500,000, so the standard rates apply to the whole price.");
      rows = bandRows(price, SDLT_STANDARD, extra);
    }
  } else if (nation === "scotland") {
    if (buyer === "first") {
      firstTimeRelief = true;
      rows = bandRows(price, LBTT_FIRST_TIME);
    } else {
      rows = bandRows(price, LBTT_STANDARD);
    }
    if (buyer === "additional") {
      if (surchargeApplies) {
        supplementRate = LBTT_ADS_RATE;
        supplement = (price * LBTT_ADS_RATE) / 100;
      } else notes.push("The Additional Dwelling Supplement does not apply below £40,000.");
    }
  } else {
    if (buyer === "additional" && surchargeApplies) {
      rows = bandRows(price, LTT_HIGHER);
    } else {
      if (buyer === "additional") notes.push("The higher residential rates do not apply below £40,000.");
      if (buyer === "first") notes.push("Wales has no first-time buyer relief, so the main residential rates apply.");
      rows = bandRows(price, LTT_MAIN);
    }
  }

  const total = rows.reduce((s, r) => s + r.tax, 0) + supplement;
  return {
    nation,
    taxName: TAX_NAMES[nation],
    rows,
    supplement,
    supplementRate,
    total,
    effectiveRate: price > 0 ? (total / price) * 100 : 0,
    firstTimeRelief,
    notes,
  };
}

// Shown on the page as the article's Sources section. Keep in step with the
// source notes at the top of this file when the rates are refreshed.
export const PROPERTY_TAX_UK_SOURCES = {
  review: { checked: "2026-11-30", by: "2027-03-31", rates: "stamp duty rates for England, Northern Ireland, Scotland and Wales in force since April 2025" },
  note: "Stamp Duty Land Tax, Land and Buildings Transaction Tax and Land Transaction Tax rates, checked 30 November 2026.",
  links: [
    { label: "Stamp Duty Land Tax: residential property rates", publisher: "GOV.UK", url: "https://www.gov.uk/stamp-duty-land-tax/residential-property-rates" },
    { label: "Stamp Duty Land Tax: buying an additional residential property", publisher: "GOV.UK", url: "https://www.gov.uk/guidance/stamp-duty-land-tax-buying-an-additional-residential-property" },
    { label: "Rates of Stamp Duty Land Tax for non-UK residents", publisher: "GOV.UK", url: "https://www.gov.uk/guidance/rates-of-stamp-duty-land-tax-for-non-uk-residents" },
    { label: "Land and Buildings Transaction Tax: residential property", publisher: "Revenue Scotland", url: "https://revenue.scot/taxes/land-buildings-transaction-tax/residential-property" },
    { label: "Scottish Budget 2026 to 2027: tax ready reckoners", publisher: "Scottish Government", url: "https://www.gov.scot/publications/scottish-budget-2026-2027-scottish-tax-ready-reckoners/pages/4/" },
    { label: "Additional Dwelling Supplement", publisher: "Revenue Scotland", url: "https://revenue.scot/taxes/land-buildings-transaction-tax/additional-dwelling-supplement-ads" },
    { label: "Land Transaction Tax rates and bands", publisher: "Welsh Government", url: "https://www.gov.wales/land-transaction-tax-rates-and-bands" },
    { label: "Higher rates of Land Transaction Tax", publisher: "Welsh Government", url: "https://www.gov.wales/higher-rates-land-transaction-tax-overview" },
  ],
};
