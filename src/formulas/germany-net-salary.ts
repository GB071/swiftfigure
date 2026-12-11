// German net salary (Brutto Netto) for 2026: employee social insurance plus an
// annual income tax view for a single employee (tax class I, no children for
// tax purposes). Shared by the Germany net salary calculator and
// tools/figures/germany-net-salary-calculator.mts.
//
// Sources, all checked 2026-12-10 (calendar and tax year 2026):
// - Income tax tariff (Section 32a(1) EStG, "ab dem Veranlagungszeitraum 2026"):
//   basic allowance 12,348; zones 12,349-17,799 (914.51 y + 1,400) y;
//   17,800-69,878 (173.10 z + 2,397) z + 1,034.87; 69,879-277,825
//   0.42 x - 11,135.63; from 277,826 0.45 x - 19,470.38; income and tax
//   rounded down to the euro:
//   https://www.gesetze-im-internet.de/estg/__32a.html
// - Employee lump sum 1,230 (Section 9a EStG) and special expenses lump sum 36
//   (Section 10c EStG):
//   https://www.gesetze-im-internet.de/estg/__9a.html
//   https://www.gesetze-im-internet.de/estg/__10c.html
// - Deduction of social contributions (Section 10 EStG): pension contributions
//   100% from 2023 up to the miners' pension ceiling amount, less the tax-free
//   employer share; health contributions reduced by 4% where there is a right
//   to sick pay; care in full; health + care + unemployment capped at 1,900
//   for employees, but health and care always deductible in full:
//   https://www.gesetze-im-internet.de/estg/__10.html
// - Solidarity surcharge 5.5%, at most 11.9% of the tax above the exemption
//   threshold of 20,350 (single, from 2026: SolZG Sections 3, 4 and 6(27)):
//   https://www.gesetze-im-internet.de/solzg_1995/__3.html
//   https://www.gesetze-im-internet.de/solzg_1995/__4.html
// - Contribution ceilings 2026: pension and unemployment 101,400 a year,
//   miners' pension 124,800 (SVBezGrV 2026, Section 4); health and care 69,750
//   (Jahresarbeitsentgeltgrenze under Section 6(7) SGB V); compulsory health
//   insurance threshold 77,400:
//   https://www.gesetze-im-internet.de/svbezgrv_2026/BJNR1160A0025.html
//   https://www.deutsche-rentenversicherung.de/DRV/DE/Ueber-uns-und-Presse/Presse/Meldungen/2025/250910-sv-rechengroessen-vo-2026.html
// - Pension rate 2026 18.6% (miners' 24.7%):
//   https://www.gesetze-im-internet.de/rvbeitrsbek_2026/BJNR1230A0025.html
// - Unemployment insurance 2.6%, same ceiling as pension (Section 341 SGB III):
//   https://www.gesetze-im-internet.de/sgb_3/__341.html
// - Health: general rate 14.6% (Section 241 SGB V); average additional rate
//   2026 2.9% (BMG notice of 7 November 2025, BAnz AT 10.11.2025 B7); employer
//   and employee each pay half, additional rate included:
//   https://www.gesetze-im-internet.de/sgb_5/__241.html
//   https://www.bundesgesundheitsministerium.de/beitraege
// - Long-term care: 3.6% since 1 January 2025, split 1.8% / 1.8% (Saxony:
//   employee 2.3%); childless surcharge 0.6 points paid by the employee;
//   0.25 points off per child under 25 from the 2nd to the 5th child:
//   https://www.bundesgesundheitsministerium.de/themen/pflege/online-ratgeber-pflege/die-pflegeversicherung/finanzierung/seite
//   https://www.gesetze-im-internet.de/sgb_11/__55.html
// - Church tax: 8% of income tax in Bavaria and Baden-Wurttemberg, 9% in the
//   other states (published by the Protestant regional churches); Saxony's
//   2026 notice confirms 9%:
//   https://www.kirchensteuer-wirkt.de/hoehe-kirchensteuer
//   https://www.steuern.sachsen.de/download/KiStB_2026.pdf
//
// Simplifications (stated on the page): an annual income tax calculation, not
// the monthly payroll wage tax (Lohnsteuer) procedure; tax class I only; no
// child allowances in the tax, soli or church tax; statutory health insurance;
// no transition band (pay up to 2,000 a month) or minijob rules; no church tax
// cap; no other income or deductions beyond the lump sums.

export const TAX_YEAR = 2026;

export type State =
  | "bw" | "by" | "be" | "bb" | "hb" | "hh" | "he" | "mv"
  | "ni" | "nw" | "rp" | "sl" | "sn" | "st" | "sh" | "th";

export const STATE_LABELS: Record<State, string> = {
  bw: "Baden-Wurttemberg",
  by: "Bavaria",
  be: "Berlin",
  bb: "Brandenburg",
  hb: "Bremen",
  hh: "Hamburg",
  he: "Hesse",
  mv: "Mecklenburg-Western Pomerania",
  ni: "Lower Saxony",
  nw: "North Rhine-Westphalia",
  rp: "Rhineland-Palatinate",
  sl: "Saarland",
  sn: "Saxony",
  st: "Saxony-Anhalt",
  sh: "Schleswig-Holstein",
  th: "Thuringia",
};

/** Church tax, percent of income tax. */
export function churchRate(state: State): number {
  return state === "bw" || state === "by" ? 8 : 9;
}

export const BASIC_ALLOWANCE = 12348;
export const EMPLOYEE_LUMP_SUM = 1230;
export const SPECIAL_EXPENSES_LUMP_SUM = 36;
/** Cap on health + care + unemployment contributions for employees (Section 10(4) EStG). */
export const OTHER_PROVISION_CAP = 1900;
/** Reduction of deductible health contributions where sick pay is due. */
export const SICK_PAY_REDUCTION = 0.04;

export const SOLI_RATE = 5.5;
export const SOLI_THRESHOLD = 20350;
export const SOLI_TAPER = 11.9;

export const CEILING_PENSION = 101400;
export const CEILING_HEALTH = 69750;
export const CEILING_MINERS_PENSION = 124800;
export const COMPULSORY_HEALTH_THRESHOLD = 77400;
/** Pay band with reduced employee contributions (Section 20(2) SGB IV), per month. */
export const TRANSITION_BAND_MONTHLY = 2000;

/** Full contribution rates, percent; employee pays half unless noted. */
export const RATES = {
  pension: 18.6,
  minersPension: 24.7,
  unemployment: 2.6,
  health: 14.6,
  averageHealthExtra: 2.9,
  care: 3.6,
  careEmployeeSaxony: 2.3,
  childlessSurcharge: 0.6,
  perChildDiscount: 0.25,
} as const;

/** Section 10(3) EStG: miners' pension rate x its ceiling, rounded up. */
export const PENSION_DEDUCTION_CAP = Math.ceil((CEILING_MINERS_PENSION * RATES.minersPension) / 100);

/** Income tax 2026 under Section 32a(1) EStG on taxable income. */
export function incomeTax2026(taxableIncome: number): number {
  const x = Math.floor(Math.max(0, taxableIncome));
  let t: number;
  if (x <= BASIC_ALLOWANCE) t = 0;
  else if (x <= 17799) {
    const y = (x - BASIC_ALLOWANCE) / 10000;
    t = (914.51 * y + 1400) * y;
  } else if (x <= 69878) {
    const z = (x - 17799) / 10000;
    t = (173.1 * z + 2397) * z + 1034.87;
  } else if (x <= 277825) t = 0.42 * x - 11135.63;
  else t = 0.45 * x - 19470.38;
  return Math.floor(t);
}

/** Solidarity surcharge on the income tax (single). */
export function soli(incomeTax: number): number {
  if (incomeTax <= SOLI_THRESHOLD) return 0;
  return Math.min((incomeTax * SOLI_RATE) / 100, ((incomeTax - SOLI_THRESHOLD) * SOLI_TAPER) / 100);
}

/** Employee care insurance rate, percent. `children` counts children (5 means 5 or more). */
export function careEmployeeRate(children: number, saxony: boolean): number {
  const base = saxony ? RATES.careEmployeeSaxony : RATES.care / 2;
  if (children <= 0) return base + RATES.childlessSurcharge;
  const discounted = Math.min(Math.floor(children), 5) - 1;
  // Rounded to hundredths so 2.3 - 0.5 is 1.8, not 1.7999999999999998.
  return Math.round((base - discounted * RATES.perChildDiscount) * 100) / 100;
}

export type GermanyInput = {
  /** Gross yearly salary, euros. */
  gross: number;
  state: State;
  church: boolean;
  /** Number of children (only changes care insurance). */
  children: number;
  /** Your health insurer's additional rate, percent (full rate; you pay half). */
  healthExtra: number;
};

export type GermanyNet = {
  gross: number;
  pension: number;
  unemployment: number;
  health: number;
  care: number;
  careRate: number;
  social: number;
  /** Social contributions deductible for income tax. */
  deductibleProvisions: number;
  taxableIncome: number;
  incomeTax: number;
  soli: number;
  churchTax: number;
  /** Income tax + soli + church tax. */
  taxes: number;
  net: number;
  /** (taxes + social) / gross, percent. */
  effectiveRate: number;
};

export function germanyProblem(gross: number, healthExtra: number, children: number): string | null {
  if (!Number.isFinite(gross) || gross < 0) return "Enter a salary of zero or more.";
  if (!Number.isFinite(healthExtra) || healthExtra < 0 || healthExtra > 10) return "The health insurer's additional rate must be between 0% and 10%.";
  if (!Number.isFinite(children) || children < 0) return "Enter zero or more children.";
  return null;
}

export function germanyNet(input: GermanyInput): GermanyNet {
  const { gross, state, church, children, healthExtra } = input;
  const pensionBase = Math.min(gross, CEILING_PENSION);
  const healthBase = Math.min(gross, CEILING_HEALTH);
  const pension = (pensionBase * RATES.pension) / 200;
  const unemployment = (pensionBase * RATES.unemployment) / 200;
  const health = (healthBase * (RATES.health + healthExtra)) / 200;
  const careRate = careEmployeeRate(children, state === "sn");
  const care = (healthBase * careRate) / 100;
  const social = pension + unemployment + health + care;

  // Section 10 EStG. Pension: employee + employer share up to the cap, less
  // the tax-free employer share (half of the rate).
  const pensionDeduction = Math.max(0, Math.min(pension * 2, PENSION_DEDUCTION_CAP) - pension);
  const basicCover = health * (1 - SICK_PAY_REDUCTION) + care;
  const otherDeduction = Math.max(basicCover, Math.min(basicCover + unemployment, OTHER_PROVISION_CAP));
  const deductibleProvisions = pensionDeduction + otherDeduction;

  const taxableIncome = Math.max(0, Math.floor(gross - Math.min(EMPLOYEE_LUMP_SUM, gross) - SPECIAL_EXPENSES_LUMP_SUM - deductibleProvisions));
  const incomeTax = incomeTax2026(taxableIncome);
  const soliAmount = soli(incomeTax);
  const churchTax = church ? (incomeTax * churchRate(state)) / 100 : 0;
  const taxes = incomeTax + soliAmount + churchTax;
  const net = gross - social - taxes;
  return {
    gross,
    pension,
    unemployment,
    health,
    care,
    careRate,
    social,
    deductibleProvisions,
    taxableIncome,
    incomeTax,
    soli: soliAmount,
    churchTax,
    taxes,
    net,
    effectiveRate: gross > 0 ? ((taxes + social) / gross) * 100 : 0,
  };
}

// Shown on the page as the article's Sources section.
export const GERMANY_NET_SOURCES = {
  review: { checked: "2026-12-10", by: "2026-12-31", rates: "German tax and social insurance rates for 2026", years: ["2026"] },
  note: "German income tax, solidarity surcharge, church tax and employee social insurance rates and ceilings for 2026, checked 10 December 2026.",
  links: [
    { label: "Section 32a EStG: income tax tariff from 2026", publisher: "gesetze-im-internet.de (Federal Ministry of Justice)", url: "https://www.gesetze-im-internet.de/estg/__32a.html" },
    { label: "Section 10 EStG: deductible insurance contributions", publisher: "gesetze-im-internet.de", url: "https://www.gesetze-im-internet.de/estg/__10.html" },
    { label: "Sections 9a and 10c EStG: employee and special expenses lump sums", publisher: "gesetze-im-internet.de", url: "https://www.gesetze-im-internet.de/estg/__9a.html" },
    { label: "Solidarity Surcharge Act, Sections 3 and 4", publisher: "gesetze-im-internet.de", url: "https://www.gesetze-im-internet.de/solzg_1995/__3.html" },
    { label: "Social insurance values regulation 2026 (contribution ceilings)", publisher: "gesetze-im-internet.de", url: "https://www.gesetze-im-internet.de/svbezgrv_2026/BJNR1160A0025.html" },
    { label: "Pension contribution rates 2026", publisher: "gesetze-im-internet.de", url: "https://www.gesetze-im-internet.de/rvbeitrsbek_2026/BJNR1230A0025.html" },
    { label: "Social insurance values 2026", publisher: "Deutsche Rentenversicherung", url: "https://www.deutsche-rentenversicherung.de/DRV/DE/Ueber-uns-und-Presse/Presse/Meldungen/2025/250910-sv-rechengroessen-vo-2026.html" },
    { label: "Section 341 SGB III: unemployment insurance rate", publisher: "gesetze-im-internet.de", url: "https://www.gesetze-im-internet.de/sgb_3/__341.html" },
    { label: "Health insurance contributions and the 2026 average additional rate", publisher: "Federal Ministry of Health", url: "https://www.bundesgesundheitsministerium.de/beitraege" },
    { label: "Financing of long-term care insurance (rates, childless surcharge, Saxony)", publisher: "Federal Ministry of Health", url: "https://www.bundesgesundheitsministerium.de/themen/pflege/online-ratgeber-pflege/die-pflegeversicherung/finanzierung/seite" },
    { label: "Church tax rates by state", publisher: "Protestant regional churches (kirchensteuer-wirkt.de)", url: "https://www.kirchensteuer-wirkt.de/hoehe-kirchensteuer" },
    { label: "Church tax decisions in Saxony for 2026", publisher: "Saxon State Ministry of Finance", url: "https://www.steuern.sachsen.de/download/KiStB_2026.pdf" },
  ],
};
