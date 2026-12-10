// Canada take-home pay (2026): formula checked against hand-worked values
// from the CRA rates (see src/formulas/canada-tax.ts), plus a render test.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Calculator from "@/calculators/financial/canada-take-home-pay-calculator";
import {
  bracketTax,
  canadaProblem,
  canadaTakeHome,
  cpp2Contribution,
  cppContribution,
  eiPremium,
  federalBpa,
  FEDERAL_BRACKETS,
  ontarioHealthPremium,
  ontarioSurtax,
  PROVINCE_LABELS,
  provincialBpa,
  type Province,
} from "@/formulas/canada-tax";

const close = (a: number, b: number, digits = 6) => expect(a).toBeCloseTo(b, digits);
const run = (gross: number, province: Province = "on", rrsp = 0) => canadaTakeHome({ gross, province, rrsp });

afterEach(() => window.history.replaceState({}, "", "/"));

describe("CPP, CPP2 and EI 2026", () => {
  it("CPP 5.95% between 3,500 and 74,600, max 4,230.45", () => {
    close(cppContribution(60000), 56500 * 0.0595);
    close(cppContribution(74600), 4230.45);
    close(cppContribution(200000), 4230.45);
    expect(cppContribution(3000)).toBe(0);
  });
  it("CPP2 4% between 74,600 and 85,000, max 416", () => {
    expect(cpp2Contribution(74600)).toBe(0);
    close(cpp2Contribution(75000), 16);
    close(cpp2Contribution(85000), 416);
    close(cpp2Contribution(300000), 416);
  });
  it("EI 1.63% up to 68,900, max 1,123.07", () => {
    close(eiPremium(60000), 978);
    close(eiPremium(68900), 1123.07);
    close(eiPremium(100000), 1123.07);
  });
});

describe("federal tax 2026", () => {
  it("14% / 20.5% / 26% / 29% / 33% brackets", () => {
    close(bracketTax(58523, FEDERAL_BRACKETS), 58523 * 0.14);
    close(bracketTax(100000, FEDERAL_BRACKETS), 58523 * 0.14 + 41477 * 0.205);
    close(bracketTax(300000, FEDERAL_BRACKETS), 58523 * 0.14 + 58522 * 0.205 + 64395 * 0.26 + 77042 * 0.29 + 41518 * 0.33);
  });
  it("basic personal amount 16,452 falling to 14,829", () => {
    expect(federalBpa(100000)).toBe(16452);
    expect(federalBpa(300000)).toBe(14829);
    close(federalBpa((181440 + 258482) / 2), (16452 + 14829) / 2);
  });
});

describe("Ontario rules", () => {
  it("health premium steps", () => {
    expect(ontarioHealthPremium(20000)).toBe(0);
    close(ontarioHealthPremium(24785), 287.1);
    expect(ontarioHealthPremium(59435)).toBe(600);
    expect(ontarioHealthPremium(74273)).toBe(750);
    expect(ontarioHealthPremium(500000)).toBe(900);
  });
  it("surtax 20% over 5,818 plus 36% over 7,446", () => {
    expect(ontarioSurtax(5000)).toBe(0);
    close(ontarioSurtax(10000), 0.2 * 4182 + 0.36 * 2554);
  });
});

describe("take-home pay", () => {
  it("default: 60,000 in Ontario", () => {
    const r = run(60000);
    // Enhanced CPP (1/5.95) is deducted from income; the base part is a credit.
    close(r.taxableIncome, 60000 - (56500 * 0.0595) / 5.95);
    close(r.federalCredits, 0.14 * (16452 + 56500 * 0.0495 + 978 + 1501));
    expect(r.federalTax.toFixed(2)).toBe("5338.29");
    expect(r.provincial.healthPremium).toBe(600);
    expect(r.provincialTax.toFixed(2)).toBe("2982.20");
    expect(r.takeHome.toFixed(2)).toBe("47339.75");
    expect(r.marginalTotal).toBe(35.7);
  });

  it("worked example: Ontario 75,000 with 5,000 RRSP", () => {
    const r = run(75000, "on", 5000);
    expect(r.taxableIncome.toFixed(2)).toBe("69273.00");
    expect(r.federalTax.toFixed(2)).toBe("7233.60");
    expect(r.provincialTax.toFixed(2)).toBe("3838.56");
    expect(r.takeHome.toFixed(2)).toBe("53558.33");
    expect((run(75000).incomeTax - r.incomeTax).toFixed(2)).toBe("1632.50");
  });

  it("province comparison at 100,000", () => {
    expect(run(100000, "on").takeHome.toFixed(2)).toBe("74206.13");
    expect(run(100000, "bc").takeHome.toFixed(2)).toBe("75373.36");
    expect(run(100000, "ab").takeHome.toFixed(2)).toBe("74458.50");
  });

  it("low-income reductions", () => {
    const on = run(25000, "on");
    close(on.provincial.reduction, 600 - on.provincial.basic);
    expect(on.provincial.reduction.toFixed(2)).toBe("78.63");
    const bc = run(30000, "bc");
    close(bc.provincial.reduction, 690 - 0.0356 * (bc.taxableIncome - 25570));
    expect(bc.provincialTax.toFixed(2)).toBe("282.50");
    expect(run(25000, "bc").provincialTax).toBe(0);
    for (const p of ["on", "bc", "ab"] as Province[]) expect(run(20000, p).takeHome.toFixed(2)).toBe("18588.76");
    expect(run(15000, "ab").incomeTax).toBe(0);
  });

  // Nine more provinces and territories (added 2026-12-10). Worked by hand
  // from T4127 Table 8.1 / 8.22 (rates and thresholds) and Table 8.2 / 8.23
  // (basic personal amounts) for 2026. At $60,000: taxable income 59,435.00
  // (60,000 - 565.00 enhanced CPP), credit base = base CPP 2,796.75 + EI 978.00
  // = 3,774.75. At $120,000: taxable 118,873.00 (120,000 - 711.00 enhanced CPP
  // - 416.00 CPP2), credit base = 3,519.45 + 1,123.07 = 4,642.52. Provincial
  // tax = bracket tax - lowest rate x (BPA + credit base); federal tax is the
  // same everywhere ($5,338.29 at 60,000, $17,502.14 at 120,000).
  const C60 = 3774.75;
  const C120 = 4642.52;
  const T60 = 59435;
  const T120 = 118873;
  const handWorked: { p: Province; g: number; tax: number; prov: string; net: string }[] = [
    // Manitoba: 10.8% to 47,000, 12.75% to 100,000, 17.4% above; BPA 15,780.
    { p: "mb", g: 60000, tax: 47000 * 0.108 + (T60 - 47000) * 0.1275 - 0.108 * (15780 + C60), prov: "4549.55", net: "45772.41" },
    { p: "mb", g: 120000, tax: 47000 * 0.108 + 53000 * 0.1275 + (T120 - 100000) * 0.174 - 0.108 * (15780 + C120), prov: "12911.77", net: "83816.57" },
    // Saskatchewan: 10.5% to 54,532, 12.5% to 155,805, 14.5% above; BPA 20,381.
    { p: "sk", g: 60000, tax: 54532 * 0.105 + (T60 - 54532) * 0.125 - 0.105 * (20381 + C60), prov: "3802.38", net: "46519.57" },
    { p: "sk", g: 120000, tax: 54532 * 0.105 + (T120 - 54532) * 0.125 - 0.105 * (20381 + C120), prov: "11141.02", net: "85587.33" },
    // Nova Scotia: 8.79% to 30,995, 14.95% to 61,991, 16.67% to 97,417, 17.5% to 157,124; BPA 11,932.
    { p: "ns", g: 60000, tax: 30995 * 0.0879 + (T60 - 30995) * 0.1495 - 0.0879 * (11932 + C60), prov: "5595.62", net: "44726.34" },
    {
      p: "ns",
      g: 120000,
      tax: 30995 * 0.0879 + 30996 * 0.1495 + 35426 * 0.1667 + (T120 - 97417) * 0.175 - 0.0879 * (11932 + C120),
      prov: "15561.78",
      net: "81166.57",
    },
    // New Brunswick: 9.4% to 52,333, 14% to 104,666, 16% to 193,861; BPA 13,664.
    { p: "nb", g: 60000, tax: 52333 * 0.094 + (T60 - 52333) * 0.14 - 0.094 * (13664 + C60), prov: "4274.34", net: "46047.62" },
    { p: "nb", g: 120000, tax: 52333 * 0.094 + 52333 * 0.14 + (T120 - 104666) * 0.16 - 0.094 * (13664 + C120), prov: "12798.23", net: "83930.11" },
    // Newfoundland and Labrador: 8.7% to 44,678, 14.5% to 89,354, 15.8% to 159,528; BPA 13,094.
    { p: "nl", g: 60000, tax: 44678 * 0.087 + (T60 - 44678) * 0.145 - 0.087 * (13094 + C60), prov: "4559.17", net: "45762.79" },
    { p: "nl", g: 120000, tax: 44678 * 0.087 + 44676 * 0.145 + (T120 - 89354) * 0.158 - 0.087 * (13094 + C120), prov: "13485.93", net: "83242.41" },
    // Prince Edward Island: 9.5% to 33,928, 13.47% to 65,820, 16.6% to 106,890, 17.62% to 142,520; BPA 15,000.
    { p: "pe", g: 60000, tax: 33928 * 0.095 + (T60 - 33928) * 0.1347 - 0.095 * (15000 + C60), prov: "4875.35", net: "45446.60" },
    {
      p: "pe",
      g: 120000,
      tax: 33928 * 0.095 + 31892 * 0.1347 + 41070 * 0.166 + (T120 - 106890) * 0.1762 - 0.095 * (15000 + C120),
      prov: "14582.00",
      net: "82146.35",
    },
    // Yukon: 6.4% to 58,523, 9% to 117,045, 10.9% to 181,440; BPA = federal 16,452;
    // plus the Yukon Canada employment amount 1,501 at 6.4% (factor K4P).
    { p: "yt", g: 60000, tax: 58523 * 0.064 + (T60 - 58523) * 0.09 - 0.064 * (16452 + C60 + 1501), prov: "2436.98", net: "47884.98" },
    { p: "yt", g: 120000, tax: 58523 * 0.064 + 58522 * 0.09 + (T120 - 117045) * 0.109 - 0.064 * (16452 + C120 + 1501), prov: "7765.59", net: "88962.75" },
    // Northwest Territories: 5.9% to 53,003, 8.6% to 106,009, 12.2% to 172,346; BPA 18,198.
    { p: "nt", g: 60000, tax: 53003 * 0.059 + (T60 - 53003) * 0.086 - 0.059 * (18198 + C60), prov: "2383.94", net: "47938.02" },
    { p: "nt", g: 120000, tax: 53003 * 0.059 + 53006 * 0.086 + (T120 - 106009) * 0.122 - 0.059 * (18198 + C120), prov: "7907.51", net: "88820.83" },
    // Nunavut: 4% to 55,801, 7% to 111,602, 9% to 181,439; BPA 19,659.
    { p: "nu", g: 60000, tax: 55801 * 0.04 + (T60 - 55801) * 0.07 - 0.04 * (19659 + C60), prov: "1549.07", net: "48772.89" },
    { p: "nu", g: 120000, tax: 55801 * 0.04 + 55801 * 0.07 + (T120 - 111602) * 0.09 - 0.04 * (19659 + C120), prov: "5820.44", net: "90907.90" },
  ];
  for (const h of handWorked) {
    it(`${h.p} at ${h.g}: hand-worked provincial tax`, () => {
      const r = run(h.g, h.p);
      expect(r.taxableIncome).toBeCloseTo(h.g === 60000 ? T60 : T120, 6);
      close(r.provincialTax, h.tax);
      expect(r.provincialTax.toFixed(2)).toBe(h.prov);
      expect(r.provincial.surtax + r.provincial.healthPremium + r.provincial.reduction).toBe(0);
      expect(r.federalTax.toFixed(2)).toBe(h.g === 60000 ? "5338.29" : "17502.14");
      expect(r.takeHome.toFixed(2)).toBe(h.net);
    });
  }

  it("Manitoba BPA phases out between 200,000 and 400,000; Yukon follows the federal BPA", () => {
    expect(provincialBpa("mb", 200000)).toBe(15780);
    close(provincialBpa("mb", 300000), 15780 / 2);
    expect(provincialBpa("mb", 400000)).toBe(0);
    expect(provincialBpa("yt", 100000)).toBe(16452);
    expect(provincialBpa("yt", 300000)).toBe(14829);
    expect(provincialBpa("ns", 500000)).toBe(11932);
    // Yukon employment amount only up to the salary itself.
    const y = run(1000, "yt");
    expect(y.provincialTax).toBe(0);
  });

  it("Prince Edward Island 20% bracket over 200,000", () => {
    const a = run(300000, "pe");
    const b = run(300001, "pe");
    close(b.provincialTax - a.provincialTax, 0.2, 6);
  });

  it("top marginal rates", () => {
    expect(run(300000, "on").marginalTotal).toBe(53.5);
    expect(run(300000, "bc").marginalTotal).toBe(53.5);
    expect(run(300000, "ab").marginalTotal).toBe(47);
  });

  it("rejects invalid input", () => {
    expect(canadaProblem(-1, 0)).toMatch(/salary/);
    expect(canadaProblem(NaN, 0)).toMatch(/salary/);
    expect(canadaProblem(50000, -1)).toMatch(/RRSP/);
    expect(canadaProblem(50000, 60000)).toMatch(/RRSP/);
    expect(canadaProblem(0, 0)).toBeNull();
    expect(run(0).effectiveRate).toBe(0);
    expect(run(0).takeHome).toBe(0);
  });
});

describe("Canada take-home pay component", () => {
  function mount() {
    const { container } = render(<Calculator />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    const set = (s: string, value: string) =>
      act(() => {
        fireEvent.change(q(s)!, { target: { value } });
      });
    return { q, text, set };
  }

  it("defaults: 60,000 in Ontario", () => {
    const d = mount();
    expect(d.text("#net-month")).toBe("$3,944.98");
    expect(d.text("#net-year")).toBe("$47,339.75");
    expect(d.text("#net-biweekly")).toBe("$1,820.76");
    expect(d.text("#federal-tax")).toBe("$5,338.29");
    expect(d.text("#provincial-tax")).toBe("$2,982.20");
    expect(d.text("#effective-rate")).toBe("21.1%");
    expect(d.text("#marginal-rate")).toBe("35.7%");
    expect(d.text("#compare-bc")).toContain("$47,754.57");
    expect(d.text("#ontario-health-premium")).toBe("$600.00");
    expect(d.text("#taxable")).toBe("$59,435.00");
    expect(d.q("#row-rrsp")).toBeNull();
  });

  it("province and RRSP from a share link", () => {
    window.history.replaceState({}, "", "/financial/canada-take-home-pay-calculator?salary=75000&rrsp=5000");
    const d = mount();
    expect(d.text("#net-year")).toBe("$53,558.33");
    expect(d.text("#row-rrsp")).toContain("$5,000.00");
    expect(d.text("#row-cpp2")).toContain("$16.00");
  });

  it("British Columbia from a share link", () => {
    window.history.replaceState({}, "", "/financial/canada-take-home-pay-calculator?salary=30000&province=bc");
    const d = mount();
    expect(d.text("#provincial-tax")).toBe("$282.50");
    expect(d.text("#bc-reduction")).toBe("-$541.73");
    expect(d.q("#ontario-health-premium")).toBeNull();
  });

  it("Nunavut from a share link; every province in the comparison", () => {
    window.history.replaceState({}, "", "/financial/canada-take-home-pay-calculator?salary=120000&province=nu");
    const d = mount();
    expect(d.text("#provincial-tax")).toBe("$5,820.44");
    expect(d.text("#net-year")).toBe("$90,907.90");
    for (const p of Object.keys(PROVINCE_LABELS)) expect(d.q(`#compare-${p}`)).not.toBeNull();
    expect(d.text("#compare-yt")).toContain("$88,962.75");
  });

  it("negative salary shows a notice and dashes", () => {
    const d = mount();
    d.set("#salary", "-5");
    expect(d.text("#net-month")).toBe("-");
    expect(d.text("#problem")).toMatch(/salary/);
  });
});
