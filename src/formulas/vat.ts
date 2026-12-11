// VAT maths: add VAT to a net price or take it out of a gross price. Shared by
// the VAT calculator and its article-figure script
// (tools/figures/vat-calculator.mts).
//
// UK rates offered as presets, checked 2026-11-30 against
// https://www.gov.uk/vat-rates : standard 20% (since 4 January 2011),
// reduced 5%, zero 0%. Other countries' rates are typed in by hand. EU
// standard rates are not hard-coded: several changed in 2024-2026 and a
// built-in list would go stale without anyone noticing.

export const UK_VAT_PRESETS = [
  { rate: 20, label: "20% standard" },
  { rate: 5, label: "5% reduced" },
  { rate: 0, label: "0% zero" },
] as const;

export type VatResult = { net: number; vat: number; gross: number };

/** Why these inputs cannot be used, or null when they can. */
export function vatProblem(amount: number, ratePct: number): string | null {
  if (!Number.isFinite(amount) || amount < 0) return "Enter an amount of zero or more.";
  if (!Number.isFinite(ratePct) || ratePct < 0 || ratePct > 100) return "The VAT rate must be between 0% and 100%.";
  return null;
}

/** Net price plus VAT: gross = net x (1 + rate/100). */
export function addVat(net: number, ratePct: number): VatResult {
  const vat = net * (ratePct / 100);
  return { net, vat, gross: net + vat };
}

/**
 * Take VAT out of a VAT-inclusive price: net = gross / (1 + rate/100).
 * Not gross x (1 - rate/100), which removes too much.
 */
export function removeVat(gross: number, ratePct: number): VatResult {
  const net = gross / (1 + ratePct / 100);
  return { net, vat: gross - net, gross };
}

/** Share of a gross price that is VAT: rate / (100 + rate). 1/6 at 20%. */
export function vatFractionOfGross(ratePct: number): number {
  return ratePct / (100 + ratePct);
}

// Shown on the page as the article's Sources section. Keep in step with the
// source notes at the top of this file when the rates are refreshed.
export const VAT_SOURCES = {
  review: { checked: "2026-11-30", by: "2027-11-30", rates: "UK VAT rates (20%, 5% and 0%)" },
  note: "UK VAT rates used for the 20%, 5% and 0% presets, checked 30 November 2026. Rates for other countries are entered by hand.",
  links: [
    { label: "VAT rates", publisher: "GOV.UK", url: "https://www.gov.uk/vat-rates" },
    { label: "VAT rates (EU VAT Directive)", publisher: "European Commission", url: "https://taxation-customs.ec.europa.eu/taxation/vat/vat-directive/vat-rates_en" },
  ],
};
