// US paycheck maths for the 2026 tax year: federal income tax (standard
// deduction and the seven brackets), Social Security, Medicare and the
// Additional Medicare Tax, plus state income tax (exact for the states in
// us-state-tax.ts, otherwise a flat rate the user enters) and an optional
// local rate. Shared by the paycheck calculator and
// tools/figures/paycheck-calculator.mts.
//
// Sources, all for tax year 2026 (checked 2026-11-30):
// - Brackets (Tables 1-3, section 4.01) and standard deductions (section 4.14):
//   Rev. Proc. 2025-32, https://www.irs.gov/pub/irs-drop/rp-25-32.pdf
//   (the One Big Beautiful Bill Act made the TCJA rate structure permanent and
//   set these standard deductions; the revenue procedure reflects it).
// - Social Security wage base $184,500 and the 6.2% employee rate:
//   https://www.ssa.gov/oact/COLA/cbb.html
// - Medicare 1.45% and the 0.9% Additional Medicare Tax withheld on wages over
//   $200,000 regardless of filing status: https://www.irs.gov/taxtopics/tc560
//   and Publication 15, https://www.irs.gov/pub/irs-pdf/p15.pdf
// - 401(k)/403(b) elective deferral limits: see src/formulas/retirement-401k.ts.

import { deferralLimit, type CatchUpAge } from "./retirement-401k.ts";
import { stateIncomeTax, stateRule, type StateCode } from "./us-state-tax.ts";

export const TAX_YEAR = 2026;

export type FilingStatus = "single" | "mfj" | "hoh";

export const FILING_STATUS_LABELS: Record<FilingStatus, string> = {
  single: "Single",
  mfj: "Married filing jointly",
  hoh: "Head of household",
};

/** Standard deduction by filing status, tax year 2026 (Rev. Proc. 2025-32 s. 4.14). */
export const STANDARD_DEDUCTION: Record<FilingStatus, number> = {
  single: 16100,
  mfj: 32200,
  hoh: 24150,
};

/** One bracket: `rate` applies to taxable income above `from` up to the next bracket's `from`. */
export type Bracket = { from: number; rate: number };

/** Federal income tax brackets, tax year 2026 (Rev. Proc. 2025-32 s. 4.01). */
export const BRACKETS: Record<FilingStatus, Bracket[]> = {
  single: [
    { from: 0, rate: 0.1 },
    { from: 12400, rate: 0.12 },
    { from: 50400, rate: 0.22 },
    { from: 105700, rate: 0.24 },
    { from: 201775, rate: 0.32 },
    { from: 256225, rate: 0.35 },
    { from: 640600, rate: 0.37 },
  ],
  mfj: [
    { from: 0, rate: 0.1 },
    { from: 24800, rate: 0.12 },
    { from: 100800, rate: 0.22 },
    { from: 211400, rate: 0.24 },
    { from: 403550, rate: 0.32 },
    { from: 512450, rate: 0.35 },
    { from: 768700, rate: 0.37 },
  ],
  hoh: [
    { from: 0, rate: 0.1 },
    { from: 17700, rate: 0.12 },
    { from: 67450, rate: 0.22 },
    { from: 105700, rate: 0.24 },
    { from: 201750, rate: 0.32 },
    { from: 256200, rate: 0.35 },
    { from: 640600, rate: 0.37 },
  ],
};

export const SOCIAL_SECURITY_RATE = 0.062;
/** 2026 contribution and benefit base (ssa.gov). */
export const SOCIAL_SECURITY_WAGE_BASE = 184500;
export const MEDICARE_RATE = 0.0145;
export const ADDITIONAL_MEDICARE_RATE = 0.009;
/** Employers withhold the Additional Medicare Tax on wages above this, whatever the filing status. */
export const ADDITIONAL_MEDICARE_THRESHOLD = 200000;

export type PayFrequency = "weekly" | "biweekly" | "semimonthly" | "monthly" | "annual";

export const PERIODS_PER_YEAR: Record<PayFrequency, number> = {
  weekly: 52,
  biweekly: 26,
  semimonthly: 24,
  monthly: 12,
  annual: 1,
};

export const FREQUENCY_LABELS: Record<PayFrequency, string> = {
  weekly: "Weekly (52 a year)",
  biweekly: "Every two weeks (26 a year)",
  semimonthly: "Twice a month (24 a year)",
  monthly: "Monthly (12 a year)",
  annual: "Annually (1 a year)",
};

/** Federal income tax on a year's taxable income (after the standard deduction). */
export function federalIncomeTax(taxable: number, status: FilingStatus): number {
  const b = BRACKETS[status];
  let tax = 0;
  for (let i = 0; i < b.length; i++) {
    const top = i + 1 < b.length ? b[i + 1].from : Infinity;
    if (taxable <= b[i].from) break;
    tax += (Math.min(taxable, top) - b[i].from) * b[i].rate;
  }
  return tax;
}

/** Rate on the next dollar of taxable income. */
export function bracketRate(taxable: number, status: FilingStatus): number {
  const b = BRACKETS[status];
  let rate = b[0].rate;
  for (const br of b) if (taxable >= br.from) rate = br.rate;
  return rate;
}

/** Social Security on a year's FICA wages: 6.2% up to the wage base. */
export function socialSecurityTax(ficaWages: number): number {
  return Math.min(Math.max(ficaWages, 0), SOCIAL_SECURITY_WAGE_BASE) * SOCIAL_SECURITY_RATE;
}

/** Medicare on a year's FICA wages, split into the 1.45% and the 0.9% Additional Medicare Tax. */
export function medicareTax(ficaWages: number): { base: number; additional: number } {
  const w = Math.max(ficaWages, 0);
  return {
    base: w * MEDICARE_RATE,
    additional: Math.max(0, w - ADDITIONAL_MEDICARE_THRESHOLD) * ADDITIONAL_MEDICARE_RATE,
  };
}

export type PaycheckInput = {
  /** Annual gross pay. */
  annualGross: number;
  frequency: PayFrequency;
  status: FilingStatus;
  /** 401(k)/403(b) elective deferral, % of gross pay. */
  retirementPct: number;
  /** Age band for the deferral limit; defaults to under 50. */
  catchUp?: CatchUpAge;
  /** Section 125 deductions (health, dental, vision premiums, HSA/FSA) per pay period. */
  otherPreTaxPerPeriod: number;
  /** Flat state income tax rate, %, used when `state` is unset or not modeled yet. An estimate only. */
  stateRatePct: number;
  /** State of residence; a stage 1 state (us-state-tax.ts) replaces `stateRatePct` with its own rules. */
  state?: StateCode | "";
  /** Flat local (city or county) income tax rate, %, on the same wages as federal income tax. */
  localRatePct?: number;
};

export type Amounts = {
  gross: number;
  retirement: number;
  otherPreTax: number;
  federal: number;
  socialSecurity: number;
  medicare: number;
  /** Additional Medicare Tax part of `medicare`. */
  additionalMedicare: number;
  state: number;
  local: number;
  net: number;
};

export type PaycheckResult = {
  periods: number;
  annual: Amounts;
  perPeriod: Amounts;
  /** Deferral asked for before the limit was applied. */
  retirementRequested: number;
  /** The annual elective deferral limit used. */
  retirementLimit: number;
  /** True when the deferral was cut back to the limit. */
  retirementCapped: boolean;
  /** Wages subject to federal and state income tax (gross minus all pre-tax deductions). */
  incomeTaxWages: number;
  /** Wages subject to Social Security and Medicare (gross minus Section 125 deductions only). */
  ficaWages: number;
  standardDeduction: number;
  taxableIncome: number;
  /** True when the state tax comes from the state's own rules rather than the rate entered. */
  stateModeled: boolean;
  /** Income the state rate applied to, after any state deduction. */
  stateTaxable: number;
  /** State rate on the next dollar, %. */
  marginalStatePct: number;
  /** Federal, FICA, state and local tax as % of gross. */
  effectiveRatePct: number;
  /** Federal income tax as % of gross. */
  effectiveFederalPct: number;
  /** Federal bracket rate on the next dollar, %. 0 while income is under the standard deduction. */
  marginalFederalPct: number;
  /** Federal + FICA + state + local on the next dollar of gross pay (ignoring any 401(k) % change), %. */
  marginalCombinedPct: number;
};

/** Why these inputs cannot be used, or null. */
export function paycheckProblem(i: PaycheckInput): string | null {
  if (!Number.isFinite(i.annualGross) || i.annualGross < 0) return "Enter a salary or hourly pay of zero or more.";
  if (!Number.isFinite(i.retirementPct) || i.retirementPct < 0 || i.retirementPct > 100)
    return "The 401(k) contribution must be between 0% and 100% of pay.";
  if (!Number.isFinite(i.otherPreTaxPerPeriod) || i.otherPreTaxPerPeriod < 0) return "Other pre-tax deductions must be zero or more.";
  if (!stateRule(i.state) && (!Number.isFinite(i.stateRatePct) || i.stateRatePct < 0 || i.stateRatePct > 20))
    return "Enter a state income tax rate between 0% and 20%.";
  const local = i.localRatePct ?? 0;
  if (!Number.isFinite(local) || local < 0 || local > 10) return "Enter a local income tax rate between 0% and 10%.";
  return null;
}

/**
 * A year's pay worked out on annual figures and then spread evenly over the
 * pay periods. This estimates the year's tax, not an employer's exact
 * withholding, which follows the W-4 and Publication 15-T.
 */
export function paycheck(i: PaycheckInput): PaycheckResult {
  const periods = PERIODS_PER_YEAR[i.frequency];
  const gross = Math.max(i.annualGross, 0);
  // Section 125 deductions cannot exceed pay.
  const otherPreTax = Math.min(Math.max(i.otherPreTaxPerPeriod, 0) * periods, gross);
  const retirementLimit = deferralLimit(i.catchUp ?? "under50");
  const retirementRequested = (gross * i.retirementPct) / 100;
  const retirement = Math.min(retirementRequested, retirementLimit, gross - otherPreTax);
  const retirementCapped = retirement < retirementRequested - 1e-9;

  const ficaWages = gross - otherPreTax;
  const incomeTaxWages = ficaWages - retirement;
  const standardDeduction = STANDARD_DEDUCTION[i.status];
  const taxableIncome = Math.max(0, incomeTaxWages - standardDeduction);

  const federal = federalIncomeTax(taxableIncome, i.status);
  const socialSecurity = socialSecurityTax(ficaWages);
  const med = medicareTax(ficaWages);
  const medicare = med.base + med.additional;
  const rule = stateRule(i.state);
  const st = rule
    ? stateIncomeTax(rule, { status: i.status, incomeTaxWages, ficaWages, grossWages: gross, federalTaxable: taxableIncome })
    : { tax: (incomeTaxWages * i.stateRatePct) / 100, taxable: incomeTaxWages, marginalPct: i.stateRatePct };
  const state = st.tax;
  const localRatePct = i.localRatePct ?? 0;
  const local = (incomeTaxWages * localRatePct) / 100;
  const net = gross - retirement - otherPreTax - federal - socialSecurity - medicare - state - local;

  const annual: Amounts = {
    gross,
    retirement,
    otherPreTax,
    federal,
    socialSecurity,
    medicare,
    additionalMedicare: med.additional,
    state,
    local,
    net,
  };
  const perPeriod = Object.fromEntries(Object.entries(annual).map(([k, v]) => [k, v / periods])) as Amounts;

  const taxes = federal + socialSecurity + medicare + state + local;
  const marginalFederalPct = incomeTaxWages < standardDeduction ? 0 : bracketRate(taxableIncome, i.status) * 100;
  const marginalFicaPct =
    (ficaWages < SOCIAL_SECURITY_WAGE_BASE ? SOCIAL_SECURITY_RATE * 100 : 0) +
    MEDICARE_RATE * 100 +
    (ficaWages >= ADDITIONAL_MEDICARE_THRESHOLD ? ADDITIONAL_MEDICARE_RATE * 100 : 0);

  return {
    periods,
    annual,
    perPeriod,
    retirementRequested,
    retirementLimit,
    retirementCapped,
    incomeTaxWages,
    ficaWages,
    standardDeduction,
    taxableIncome,
    stateModeled: rule !== null,
    stateTaxable: st.taxable,
    marginalStatePct: st.marginalPct,
    effectiveRatePct: gross ? (taxes / gross) * 100 : 0,
    effectiveFederalPct: gross ? (federal / gross) * 100 : 0,
    marginalFederalPct,
    marginalCombinedPct: marginalFederalPct + marginalFicaPct + st.marginalPct + localRatePct,
  };
}

/** Annual gross pay from an hourly rate: rate x hours a week x 52 weeks. */
export function annualFromHourly(rate: number, hoursPerWeek: number): number {
  return rate * hoursPerWeek * 52;
}

// Shown on the page as the article's Sources section. Keep in step with the
// source notes at the top of this file when the rates are refreshed.
export const US_TAX_SOURCES = {
  review: { checked: "2026-11-30", by: "2026-12-31" },
  note: "Federal income tax, Social Security and Medicare figures for the 2026 tax year, checked 30 November 2026.",
  links: [
    { label: "Revenue Procedure 2025-32 (2026 tax brackets and standard deductions)", publisher: "IRS", url: "https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" },
    { label: "Contribution and benefit base (Social Security wage base)", publisher: "Social Security Administration", url: "https://www.ssa.gov/oact/COLA/cbb.html" },
    { label: "Topic no. 560, Additional Medicare Tax", publisher: "IRS", url: "https://www.irs.gov/taxtopics/tc560" },
    { label: "Publication 15, Employer's Tax Guide", publisher: "IRS", url: "https://www.irs.gov/pub/irs-pdf/p15.pdf" },
    { label: "401(k) limit increases to $24,500 for 2026", publisher: "IRS", url: "https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" },
  ],
};
