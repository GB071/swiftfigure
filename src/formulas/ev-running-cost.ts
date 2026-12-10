// EV vs petrol/diesel running cost: what a year of driving costs in fuel
// and in electricity. Used by the EV vs Petrol Cost Calculator and its
// figure script (tools/figures/ev-vs-petrol-calculator.mts).
//
// Unit definitions are exact:
//   UK (imperial) gallon = 4.54609 liters (UK mpg uses this gallon)
//   US gallon            = 3.785411784 liters (US mpg uses this gallon)
//   mile                 = 1.609344 km
// Every price is an input. Nothing here holds a market price: the
// calculator's starting prices are examples the visitor replaces.

export const UK_GALLON_L = 4.54609;
export const US_GALLON_L = 3.785411784;
export const MILE_KM = 1.609344;

/**
 * uk: miles, UK mpg, fuel priced per liter, EV in miles per kWh.
 * us: miles, US mpg, fuel priced per US gallon, EV in miles per kWh.
 * metric: km, liters per 100 km, fuel priced per liter, EV in kWh per 100 km.
 */
export type UnitSystem = "uk" | "us" | "metric";
export const UNIT_SYSTEMS: UnitSystem[] = ["uk", "us", "metric"];

export const UNIT_TEXT: Record<
  UnitSystem,
  { distance: string; perDistance: string; fuelEff: string; fuelPer: string; evEff: string }
> = {
  uk: { distance: "miles", perDistance: "mile", fuelEff: "mpg (UK gallons)", fuelPer: "liter", evEff: "miles per kWh" },
  us: { distance: "miles", perDistance: "mile", fuelEff: "mpg (US gallons)", fuelPer: "US gallon", evEff: "miles per kWh" },
  metric: { distance: "km", perDistance: "km", fuelEff: "L/100 km", fuelPer: "liter", evEff: "kWh/100 km" },
};

export type EvInput = {
  units: UnitSystem;
  /** Distance driven a year, miles (uk, us) or km (metric). */
  distance: number;
  /** Fuel car: mpg in UK or US gallons, or L/100 km. */
  fuelEfficiency: number;
  /** Price per liter (uk, metric) or per US gallon (us). */
  fuelPrice: number;
  /** Electric car: miles per kWh (uk, us) or kWh per 100 km (metric). */
  evEfficiency: number;
  /** Home electricity price per kWh. */
  homePrice: number;
  /** Share of charging done at home, 0-100. */
  homeShare: number;
  /** Public charging price per kWh. */
  publicPrice: number;
  /** Share of the electricity bought that is lost while charging, 0-100. */
  lossPercent: number;
};

/** Distance in km. */
export const toKm = (distance: number, units: UnitSystem) => (units === "metric" ? distance : distance * MILE_KM);
export const fromKm = (km: number, units: UnitSystem) => (units === "metric" ? km : km / MILE_KM);

/** Fuel economy as liters per 100 km, from mpg (UK or US) or L/100 km. */
export function fuelToLPer100(eff: number, units: UnitSystem) {
  if (units === "metric") return eff;
  const gallon = units === "uk" ? UK_GALLON_L : US_GALLON_L;
  return (100 * gallon) / (eff * MILE_KM);
}
/** L/100 km in the given system (the same formula works both ways). */
export const fuelFromLPer100 = (l: number, units: UnitSystem) => fuelToLPer100(l, units);

/** EV economy as kWh per 100 km, from miles per kWh or kWh/100 km. */
export const evToKWhPer100 = (eff: number, units: UnitSystem) => (units === "metric" ? eff : 100 / (eff * MILE_KM));
export const evFromKWhPer100 = (k: number, units: UnitSystem) => evToKWhPer100(k, units);

/** Fuel price per liter, from per liter or per US gallon. */
export const pricePerLiter = (price: number, units: UnitSystem) => (units === "us" ? price / US_GALLON_L : price);
export const priceFromPerLiter = (p: number, units: UnitSystem) => (units === "us" ? p * US_GALLON_L : p);

export function evRunningCost(i: EvInput) {
  // Fuel used, in the unit the price is quoted in (liters, or US gallons).
  const fuelVolume =
    i.units === "metric"
      ? (i.distance * i.fuelEfficiency) / 100
      : i.units === "us"
        ? i.distance / i.fuelEfficiency
        : (i.distance / i.fuelEfficiency) * UK_GALLON_L;
  const fuelLiters = i.units === "us" ? fuelVolume * US_GALLON_L : fuelVolume;
  const fuelYear = fuelVolume * i.fuelPrice;

  // Electricity the car uses, then what is bought once charging losses are added.
  const carKWh = i.units === "metric" ? (i.distance * i.evEfficiency) / 100 : i.distance / i.evEfficiency;
  const boughtKWh = carKWh / (1 - i.lossPercent / 100);
  const share = i.homeShare / 100;
  /** Average price paid per kWh across home and public charging. */
  const blendedPrice = share * i.homePrice + (1 - share) * i.publicPrice;
  const evYear = boughtKWh * blendedPrice;
  const saving = fuelYear - evYear;

  return {
    fuelVolume,
    fuelLiters,
    fuelYear,
    fuelMonth: fuelYear / 12,
    carKWh,
    boughtKWh,
    homeKWh: boughtKWh * share,
    publicKWh: boughtKWh * (1 - share),
    blendedPrice,
    evYear,
    evMonth: evYear / 12,
    /** Fuel cost minus EV cost; below zero when the EV costs more. */
    saving,
    savingMonth: saving / 12,
    fuelPerDistance: fuelYear / i.distance,
    evPerDistance: evYear / i.distance,
  };
}

export type EvResult = ReturnType<typeof evRunningCost>;

/** Running totals for each year 1..years at today's prices (no price changes). */
export function costOverTime(r: EvResult, years = 10) {
  return Array.from({ length: years }, (_, k) => {
    const year = k + 1;
    return { year, fuel: r.fuelYear * year, ev: r.evYear * year, saving: r.saving * year };
  });
}

/** Reason the inputs cannot be used, or null. */
export function evProblem(i: EvInput): string | null {
  const t = UNIT_TEXT[i.units];
  if (!(i.distance > 0)) return `Enter the ${t.distance} you drive a year, above zero.`;
  if (!(i.fuelEfficiency > 0)) return `Enter the fuel car's economy in ${t.fuelEff}, above zero.`;
  if (!(i.fuelPrice >= 0)) return "Enter a fuel price of zero or more.";
  if (!(i.evEfficiency > 0)) return `Enter the electric car's economy in ${t.evEff}, above zero.`;
  if (!(i.homePrice >= 0)) return "Enter a home electricity price of zero or more.";
  if (!(i.homeShare >= 0 && i.homeShare <= 100)) return "Enter a share of home charging between 0% and 100%.";
  if (!(i.publicPrice >= 0)) return "Enter a public charging price of zero or more.";
  if (!(i.lossPercent >= 0 && i.lossPercent < 50)) return "Enter charging losses from 0% to below 50%.";
  return null;
}
