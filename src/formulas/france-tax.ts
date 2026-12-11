// France net salary (salaire brut en net) for a private-sector employee:
// employee social contributions on 2026 pay and French income tax with the
// barème for 2025 income (the scale in force in 2026, used for the 2026
// withholding rate). Shared by the France net salary calculator and
// tools/figures/france-net-salary-calculator.mts.
//
// Sources, all fetched and checked 2026-12-10:
// - Employee contribution rates for the private sector, "Mis à jour le 01
//   janvier 2026": old-age insurance 6.90% up to the ceiling and 0.40% on the
//   whole salary; CSG 6.80% (non imposable, i.e. deductible) and 2.40%
//   (imposable) and CRDS 0.50%, each "sur 98,25 % du salaire brut dans la
//   limite de 192 240 EUR en 2026"; Alsace-Moselle extra health contribution
//   1.30%. No employee health or unemployment contribution is listed:
//   https://www.urssaf.fr/accueil/outils-documentation/taux-baremes/taux-cotisations-secteur-prive.html
// - Social Security ceiling (PASS) 2026: 4,005 a month, 48,060 a year
//   (arrêté of 22 December 2025), CNAV circular 2026-01 of 5 January 2026:
//   https://legislation.lassuranceretraite.fr/Pdf/circulaire_cnav_2026_01_05012026.pdf
// - AGIRC-ARRCO 2026 parameters: contractual rates 6.20% (T1, up to 1 PASS)
//   and 17.00% (T2, 1 to 8 PASS), employee share 2.48% and 6.80% before the
//   127% call rate, so 3.15% and 8.64% as charged; CEG employee share 0.86%
//   (T1) and 1.08% (T2); CET 0.35%, employee share 0.14%, on T1 + T2 for
//   salaries above the ceiling. Chiffr'Agirc-Arrco 2026, pages 7 to 11:
//   https://www.agirc-arrco.fr/storage/chiffrAA_2026_VF.pdf
// - Income tax barème for 2025 income (loi n° 2026-103 du 19 février 2026,
//   art. 4): 0% to 11,600, 11% to 29,579, 30% to 84,577, 41% to 181,917,
//   45% above. BOFiP BOI-IR-LIQ-20-10 (version of 07/04/2026):
//   https://bofip.impots.gouv.fr/doctrine/BOI-IR-LIQ-20-10
// - Family quotient cap for 2025 income: 1,807 per extra half-share; 4,262
//   for the whole share of a single parent's first child. BOI-IR-LIQ-20-20-20:
//   https://bofip.impots.gouv.fr/doctrine/BOI-IR-LIQ-20-20-20
// - Décote for 2025 income: 897 (single) or 1,483 (couple) minus 45.25% of
//   the tax, for tax under 1,982 / 3,277. BOI-IR-LIQ-20-20-30:
//   https://bofip.impots.gouv.fr/doctrine/BOI-IR-LIQ-20-20-30
// - Shares: half a share for each of the first two children, a whole share
//   from the third; a single parent living alone gets a whole share for the
//   first child. BOI-IR-LIQ-10-20-20-10:
//   https://bofip.impots.gouv.fr/doctrine/BOI-IR-LIQ-10-20-20-10
// - 10% employment expense deduction for 2025 income: minimum 509, maximum
//   14,555 per person. BOI-BAREME-000035 section IV:
//   https://bofip.impots.gouv.fr/doctrine/BOI-BAREME-000035
//
// Simplifications (stated in the article): a full-year, full-time employee
// paid the same each month; non-cadre rates (a cadre also pays the APEC
// contribution, not modeled); no employee share of the company health plan
// (mutuelle) or provident plan (prévoyance) and no employer contributions to
// them added to the CSG or taxable base; no overtime exemption, meal
// vouchers, bonuses or benefits in kind; income tax on salaries only, with
// the standard 10% deduction (no actual expenses), no tax credits, no
// high-income contribution (CEHR/CDHR) and no rounding to whole euros.

export const PAY_YEAR = 2026;
/** The barème below is for 2025 income, assessed in 2026. */
export const BAREME_LABEL = "barème for 2025 income (in force in 2026)";

/** Plafond annuel de la Sécurité sociale (PASS), 2026. */
export const PASS = 48060;

/** Employee contribution rates, percent. */
export const RATES = {
  oldAgeCapped: 6.9,
  oldAgeUncapped: 0.4,
  /** AGIRC-ARRCO employee share as charged (2.48% and 6.80% x 127% call rate). */
  pensionT1: 3.15,
  pensionT2: 8.64,
  cegT1: 0.86,
  cegT2: 1.08,
  /** Only when the salary is above the PASS, on T1 + T2. */
  cet: 0.14,
  csgDeductible: 6.8,
  csgNonDeductible: 2.4,
  crds: 0.5,
  /** Haut-Rhin, Bas-Rhin and Moselle only. */
  alsaceMoselle: 1.3,
} as const;

/** CSG and CRDS are charged on 98.25% of pay up to 4 PASS and on all pay above. */
export const CSG_ABATEMENT_SHARE = 0.9825;
export const CSG_ABATEMENT_LIMIT = 4 * PASS;
/** Upper limit of tranche 2 for AGIRC-ARRCO: 8 PASS. */
export const T2_LIMIT = 8 * PASS;

export type Contributions = {
  oldAge: number;
  pension: number;
  ceg: number;
  cet: number;
  alsaceMoselle: number;
  csgDeductible: number;
  csgNonDeductible: number;
  crds: number;
  /** Everything taken from gross pay. */
  total: number;
  /** Contributions that reduce taxable pay (all but CSG non-deductible and CRDS). */
  deductible: number;
  /** Gross minus all contributions: salaire net avant impôt. */
  netBeforeTax: number;
  /** Gross minus deductible contributions: salaire net imposable. */
  netTaxable: number;
};

/** Employee contributions on a yearly gross salary. */
export function employeeContributions(gross: number, alsace = false): Contributions {
  const t1 = Math.min(gross, PASS);
  const t2 = Math.max(0, Math.min(gross, T2_LIMIT) - PASS);
  const oldAge = (t1 * RATES.oldAgeCapped + gross * RATES.oldAgeUncapped) / 100;
  const pension = (t1 * RATES.pensionT1 + t2 * RATES.pensionT2) / 100;
  const ceg = (t1 * RATES.cegT1 + t2 * RATES.cegT2) / 100;
  const cet = gross > PASS ? ((t1 + t2) * RATES.cet) / 100 : 0;
  const am = alsace ? (gross * RATES.alsaceMoselle) / 100 : 0;
  const csgBase =
    CSG_ABATEMENT_SHARE * Math.min(gross, CSG_ABATEMENT_LIMIT) + Math.max(0, gross - CSG_ABATEMENT_LIMIT);
  const csgDeductible = (csgBase * RATES.csgDeductible) / 100;
  const csgNonDeductible = (csgBase * RATES.csgNonDeductible) / 100;
  const crds = (csgBase * RATES.crds) / 100;
  const deductible = oldAge + pension + ceg + cet + am + csgDeductible;
  const total = deductible + csgNonDeductible + crds;
  return {
    oldAge,
    pension,
    ceg,
    cet,
    alsaceMoselle: am,
    csgDeductible,
    csgNonDeductible,
    crds,
    total,
    deductible,
    netBeforeTax: gross - total,
    netTaxable: gross - deductible,
  };
}

/** 10% employment expense deduction for 2025 income. */
export const EXPENSE_RATE = 10;
export const EXPENSE_MIN = 509;
export const EXPENSE_MAX = 14555;

/** The standard 10% deduction on one person's net taxable pay, within its minimum and maximum. */
export function expenseDeduction(netTaxable: number): number {
  if (netTaxable <= 0) return 0;
  const d = Math.min(EXPENSE_MAX, Math.max(EXPENSE_MIN, (netTaxable * EXPENSE_RATE) / 100));
  return Math.min(d, netTaxable);
}

export type Band = { from: number; rate: number };
/** Barème for 2025 income, per share: `rate` applies above `from` up to the next band. */
export const BANDS: Band[] = [
  { from: 0, rate: 0 },
  { from: 11600, rate: 11 },
  { from: 29579, rate: 30 },
  { from: 84577, rate: 41 },
  { from: 181917, rate: 45 },
];

/** Tax on one share of income. */
export function taxPerShare(income: number): number {
  let tax = 0;
  for (let i = 0; i < BANDS.length; i++) {
    const lo = BANDS[i].from;
    const hi = i + 1 < BANDS.length ? BANDS[i + 1].from : Infinity;
    tax += (Math.max(0, Math.min(income, hi) - lo) * BANDS[i].rate) / 100;
  }
  return tax;
}

/** Marginal band rate for one share, percent. */
export function bandRateAt(incomePerShare: number): number {
  let r = 0;
  for (const b of BANDS) if (incomePerShare > b.from) r = b.rate;
  return r;
}

export type Status = "single" | "couple";
export const STATUS_LABELS: Record<Status, string> = {
  single: "Single",
  couple: "Married or PACS",
};

/** Cap on the tax saved by each extra half-share (2025 income). */
export const QF_CAP_HALF_SHARE = 1807;
/** Cap for the whole share of a single parent's first child (2025 income). */
export const QF_CAP_SINGLE_PARENT_FIRST = 4262;
export const DECOTE = { single: 897, couple: 1483, rate: 45.25 } as const;

/** Shares from the children alone: half each for the first two, one each from the third. */
export function childShares(children: number): number {
  const n = Math.max(0, Math.floor(children));
  return Math.min(n, 2) * 0.5 + Math.max(0, n - 2);
}

/** Family quotient shares (parts). `singleParent` only counts for a single filer with children. */
export function shares(status: Status, children: number, singleParent: boolean): number {
  const base = status === "couple" ? 2 : 1;
  const extra = status === "single" && singleParent && children >= 1 ? 0.5 : 0;
  return base + childShares(children) + extra;
}

export type IncomeTax = {
  shares: number;
  /** Tax from the barème with all shares, before the cap. */
  taxAllShares: number;
  /** Tax with the base shares only (1 or 2). */
  taxBaseShares: number;
  /** The most the extra shares may save. */
  capAdvantage: number;
  /** True when the cap on the family quotient raised the tax. */
  capped: boolean;
  /** Tax after the cap, before the décote. */
  grossTax: number;
  decote: number;
  tax: number;
  /** Rate of the band the next euro of income per share falls in. */
  bandRate: number;
};

/** Household income tax on taxable income (after the 10% deduction). */
export function incomeTax(taxable: number, status: Status, children: number, singleParent: boolean): IncomeTax {
  const base = status === "couple" ? 2 : 1;
  const n = shares(status, children, singleParent);
  const t = Math.max(0, taxable);
  const taxAllShares = taxPerShare(t / n) * n;
  const taxBaseShares = taxPerShare(t / base) * base;
  const extraHalves = Math.round((n - base) * 2);
  let capAdvantage: number;
  if (status === "single" && singleParent && children >= 1) {
    // The first child's whole share (two half-shares) has its own cap.
    capAdvantage = QF_CAP_SINGLE_PARENT_FIRST + Math.max(0, extraHalves - 2) * QF_CAP_HALF_SHARE;
  } else {
    capAdvantage = extraHalves * QF_CAP_HALF_SHARE;
  }
  const cappedTax = taxBaseShares - capAdvantage;
  const capped = cappedTax > taxAllShares;
  const grossTax = Math.max(taxAllShares, cappedTax);
  const ceiling = status === "couple" ? DECOTE.couple : DECOTE.single;
  const limit = ceiling / (DECOTE.rate / 100);
  const decote = grossTax > 0 && grossTax < limit ? Math.min(grossTax, ceiling - (grossTax * DECOTE.rate) / 100) : 0;
  return {
    shares: n,
    taxAllShares,
    taxBaseShares,
    capAdvantage,
    capped,
    grossTax,
    decote,
    tax: Math.max(0, grossTax - decote),
    bandRate: bandRateAt(t / (capped ? base : n)),
  };
}

export type NetSalaryInput = {
  /** Your yearly gross salary (salaire brut annuel). */
  gross: number;
  status: Status;
  children: number;
  /** Single filer raising the children alone (extra half-share). */
  singleParent: boolean;
  /** Partner's yearly gross salary, couples only. */
  partnerGross: number;
  alsace: boolean;
};

export type NetSalary = {
  gross: number;
  contributions: Contributions;
  /** Salaire net avant impôt, per year. */
  netBeforeTax: number;
  netTaxable: number;
  partnerNetTaxable: number;
  /** Household taxable income after the 10% deductions. */
  householdTaxable: number;
  householdTax: IncomeTax;
  /** Household tax / household net taxable pay, percent (the household withholding rate). */
  withholdingRate: number;
  /** Your share of the income tax: the household rate on your net taxable pay. */
  incomeTax: number;
  /** Net pay after income tax, per year. */
  netAfterTax: number;
  /** (contributions + your income tax) / gross, percent. */
  effectiveRate: number;
};

export function netSalaryProblem(gross: number, children: number, partnerGross: number): string | null {
  if (!Number.isFinite(gross) || gross < 0) return "Enter a yearly gross salary of zero or more.";
  if (!Number.isFinite(children) || children < 0 || children > 20 || Math.floor(children) !== children)
    return "Enter a whole number of children between 0 and 20.";
  if (!Number.isFinite(partnerGross) || partnerGross < 0) return "Enter a partner's salary of zero or more.";
  return null;
}

export function franceNetSalary(input: NetSalaryInput): NetSalary {
  const { gross, status, children, singleParent, alsace } = input;
  const partnerGross = status === "couple" ? input.partnerGross : 0;
  const c = employeeContributions(gross, alsace);
  const p = employeeContributions(partnerGross, alsace);
  const partnerNetTaxable = partnerGross > 0 ? p.netTaxable : 0;
  const householdTaxable =
    c.netTaxable - expenseDeduction(c.netTaxable) + (partnerNetTaxable - expenseDeduction(partnerNetTaxable));
  const householdTax = incomeTax(householdTaxable, status, children, status === "single" && singleParent);
  const householdNet = c.netTaxable + partnerNetTaxable;
  const withholdingRate = householdNet > 0 ? (householdTax.tax / householdNet) * 100 : 0;
  const tax = (c.netTaxable * withholdingRate) / 100;
  const netAfterTax = c.netBeforeTax - tax;
  return {
    gross,
    contributions: c,
    netBeforeTax: c.netBeforeTax,
    netTaxable: c.netTaxable,
    partnerNetTaxable,
    householdTaxable,
    householdTax,
    withholdingRate,
    incomeTax: tax,
    netAfterTax,
    effectiveRate: gross > 0 ? ((c.total + tax) / gross) * 100 : 0,
  };
}

// Shown on the page as the article's Sources section. Keep in step with the
// notes at the top of this file when the rates are refreshed (URSSAF and
// AGIRC-ARRCO each January; the barème after each loi de finances).
export const FRANCE_TAX_SOURCES = {
  review: { checked: "2026-12-10", by: "2026-12-31", rates: "French contribution rates for 2026 pay and the income tax scale in force in 2026", years: ["2026"] },
  note: "Employee contribution rates and the Social Security ceiling for 2026 pay, and the income tax barème, family quotient cap, décote and 10% deduction for 2025 income (the rules in force in 2026). Checked 10 December 2026.",
  links: [
    { label: "Taux de cotisations - Secteur privé (2026)", publisher: "URSSAF", url: "https://www.urssaf.fr/accueil/outils-documentation/taux-baremes/taux-cotisations-secteur-prive.html" },
    { label: "Plafond de la sécurité sociale au 1er janvier 2026 (circulaire 2026-01)", publisher: "Assurance retraite (CNAV)", url: "https://legislation.lassuranceretraite.fr/Pdf/circulaire_cnav_2026_01_05012026.pdf" },
    { label: "Chiffr'Agirc-Arrco 2026 (paramètres du régime)", publisher: "Agirc-Arrco", url: "https://www.agirc-arrco.fr/storage/chiffrAA_2026_VF.pdf" },
    { label: "BOI-IR-LIQ-20-10: barème de l'impôt sur les revenus 2025", publisher: "impots.gouv.fr (BOFiP)", url: "https://bofip.impots.gouv.fr/doctrine/BOI-IR-LIQ-20-10" },
    { label: "BOI-IR-LIQ-20-20-20: plafonnement du quotient familial", publisher: "impots.gouv.fr (BOFiP)", url: "https://bofip.impots.gouv.fr/doctrine/BOI-IR-LIQ-20-20-20" },
    { label: "BOI-IR-LIQ-20-20-30: décote", publisher: "impots.gouv.fr (BOFiP)", url: "https://bofip.impots.gouv.fr/doctrine/BOI-IR-LIQ-20-20-30" },
    { label: "BOI-IR-LIQ-10-20-20-10: parts pour enfants à charge", publisher: "impots.gouv.fr (BOFiP)", url: "https://bofip.impots.gouv.fr/doctrine/BOI-IR-LIQ-10-20-20-10" },
    { label: "BOI-BAREME-000035: déduction forfaitaire de 10 %", publisher: "impots.gouv.fr (BOFiP)", url: "https://bofip.impots.gouv.fr/doctrine/BOI-BAREME-000035" },
  ],
};
