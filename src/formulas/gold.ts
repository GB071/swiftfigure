// Gold value (melt value): the worth of the pure gold in an item at a given
// gold price. Used by the Gold Value Calculator and its figure script
// (tools/figures/gold-value-calculator.mts).
//
// Unit definitions are exact:
//   troy ounce  = 31.1034768 g (the unit gold is priced in)
//   pennyweight = 1/20 troy ounce = 1.55517384 g
//   ounce (avoirdupois, kitchen scales) = 28.349523125 g
// Purity uses the hallmark fineness in parts per thousand (585 = 58.5%).
// A karat is a 24th part, so 14k is 14/24 = 58.3%; the 585 hallmark is the
// standard fineness stamped on 14-karat gold in the UK and Europe.

export const TROY_OUNCE_G = 31.1034768;
export const PENNYWEIGHT_G = TROY_OUNCE_G / 20;
export const OUNCE_G = 28.349523125;

export type WeightUnit = "g" | "ozt" | "dwt" | "oz" | "kg";
export const WEIGHT_UNITS: Record<WeightUnit, { label: string; grams: number }> = {
  g: { label: "Grams (g)", grams: 1 },
  ozt: { label: "Troy ounces (oz t)", grams: TROY_OUNCE_G },
  dwt: { label: "Pennyweights (dwt)", grams: PENNYWEIGHT_G },
  oz: { label: "Ounces (kitchen scale)", grams: OUNCE_G },
  kg: { label: "Kilograms (kg)", grams: 1000 },
};

export type PriceUnit = "ozt" | "g";

/** Purity options: karat with its hallmark fineness. */
export const PURITIES = [
  { value: "999", karat: "24k", label: "24 karat (999)" },
  { value: "916", karat: "22k", label: "22 karat (916)" },
  { value: "875", karat: "21k", label: "21 karat (875)" },
  { value: "750", karat: "18k", label: "18 karat (750)" },
  { value: "585", karat: "14k", label: "14 karat (585)" },
  { value: "417", karat: "10k", label: "10 karat (417)" },
  { value: "375", karat: "9k", label: "9 karat (375)" },
] as const;

/** Share of pure gold for a karat: 24k is 100%. */
export const karatFraction = (karat: number) => karat / 24;

export const toGrams = (weight: number, unit: WeightUnit) => weight * WEIGHT_UNITS[unit].grams;

/** Gold price per gram from a price per troy ounce or per gram. */
export const pricePerGram = (price: number, unit: PriceUnit) => (unit === "ozt" ? price / TROY_OUNCE_G : price);

export type GoldInput = {
  weight: number;
  weightUnit: WeightUnit;
  /** Parts per thousand, 0-1000 (585 for 14k). */
  fineness: number;
  price: number;
  priceUnit: PriceUnit;
};

export function goldValue(i: GoldInput) {
  const grams = toGrams(i.weight, i.weightUnit);
  const pureGrams = (grams * i.fineness) / 1000;
  const perGramPure = pricePerGram(i.price, i.priceUnit);
  const value = pureGrams * perGramPure;
  return {
    grams,
    pureGrams,
    pureTroyOunces: pureGrams / TROY_OUNCE_G,
    /** Gold price per gram of pure gold. */
    perGramPure,
    /** Value per gram of the item at its purity. */
    perGramItem: (perGramPure * i.fineness) / 1000,
    value,
  };
}

/** An offer as a percentage of melt value (null without a value). */
export const offerPercent = (offer: number, value: number) => (value > 0 ? (offer / value) * 100 : null);

/** Reason the inputs cannot be used, or null. */
export function goldProblem(i: GoldInput): string | null {
  if (!(i.weight > 0)) return "Enter a weight above zero.";
  if (!(i.fineness > 0) || i.fineness > 1000) return "Enter a purity between 0.1% and 100%.";
  if (!(i.price > 0)) return "Enter today's gold price above zero.";
  return null;
}
