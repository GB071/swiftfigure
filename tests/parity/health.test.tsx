import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";
import type { Case } from "./harness";
import { grid, inZone, parity, readAfter, TZ_ZONES } from "./hm-helpers";
import { react } from "./legacy-tools";
import Bmi from "@/calculators/health/bmi-calculator";
import Bmr from "@/calculators/health/bmr-calculator";
import BodyFat from "@/calculators/health/body-fat-calculator";
import Calorie from "@/calculators/health/calorie-calculator";
import IdealWeight from "@/calculators/health/ideal-weight-calculator";
import Pregnancy from "@/calculators/health/pregnancy-due-date-calculator";
import Water from "@/calculators/health/water-intake";
import { bmrMifflin, calorieFloor } from "@/formulas/health";

const SEX = ["male", "female"];

describe("health parity", () => {
  it("BMI calculator", () => {
    const outputs = ["bmi", "cat", "range", "wUnit", "value:cm", "value:ft", "value:in", "value:weight"];
    const cases: Case[] = [
      // Empty or zero height/weight moved to "deliberate changes" below.
      ...grid({ unit: ["metric"], cm: ["150", "170", "185.5"], weight: ["45", "70", "98.4", "130"] }),
      ...grid({ unit: ["metric"], cm: ["170"], weight: ["70"] }, []).map((c) => ({
        ...c,
        name: "metric -> imperial converts",
        steps: [...c.steps, { set: "unit", value: "imperial" }],
      })),
      ...grid({ unit: ["imperial"], ft: ["4", "5", "6"], in: ["0", "7", "11", ""], weight: ["100", "154", "250"] }),
      {
        name: "imperial -> metric converts",
        steps: [{ set: "unit", value: "imperial" }, { set: "ft", value: "6" }, { set: "in", value: "2" }, { set: "weight", value: "200" }, { set: "unit", value: "metric" }],
      },
      {
        name: "round trip",
        steps: [{ set: "unit", value: "metric" }, { set: "cm", value: "163" }, { set: "weight", value: "61.3" }, { set: "unit", value: "imperial" }, { set: "unit", value: "metric" }],
      },
      // Age and gender do not change the maths; check they are accepted.
      { steps: [{ set: "unit", value: "metric" }, { set: "cm", value: "160" }, { set: "weight", value: "55" }, { set: "age", value: "70" }, { set: "gender", value: "female" }] },
    ];
    parity({ legacy: "health/bmi-calculator.html", Component: Bmi, outputs, cases });
  }, 120000);

  it("BMR calculator", () => {
    parity({
      legacy: "health/bmr-calculator.html",
      Component: Bmr,
      outputs: ["bmr", "tdee", "maintain", "loss1", "loss2", "gain"],
      cases: [
        ...grid({ gender: SEX, age: ["18", "45", "80"], height: ["155", "182.5"], weight: ["50", "95.5"], activity: ["1.2", "1.375", "1.55", "1.725", "1.9"] }),
      ],
    });
  }, 120000);

  it("body fat calculator", () => {
    parity({
      legacy: "health/body-fat-calculator.html",
      Component: BodyFat,
      // bf, cat, fm and lm deliberately differ: the old page used the metric
      // density form, now the Navy's own inch form (see "body fat: Navy tables").
      outputs: ["bmi"],
      cases: [
        ...grid({ gender: SEX, height: ["160", "178"], neck: ["32", "40"], waist: ["70", "85", "110"], hip: ["90", "105"], weight: ["60", "88.5"] }),
        // Clamps and degenerate inputs now show a notice: see "deliberate changes".
        ...grid({ gender: SEX, height: ["250"], neck: ["40"], waist: ["150"], hip: ["120"], weight: ["70"] }),
      ],
    });
  }, 120000);

  it("calorie calculator", () => {
    const all = [
      ...grid({ gender: SEX, age: ["34"], height: ["172"], weight: ["81.7"], activity: ["1.2", "1.375", "1.55", "1.725", "1.9"], goal: ["0", "-500", "-1000", "500"] }),
      ...grid({ gender: SEX, age: ["20", "60"], height: ["160", "185"], weight: ["55", "92.3"], activity: ["1.55"], goal: ["-500"] }),
    ];
    // Cases whose target is below the new floor (1,200 women, 1,500 men; the
    // old page used 1,000) deliberately differ: see "calorie floor" below.
    const { parityCases, floored } = splitByCalorieFloor(all);
    expect(parityCases.length).toBeGreaterThan(20);
    expect(floored.length).toBeGreaterThan(5);
    parity({ legacy: "health/calorie-calculator.html", Component: Calorie, outputs: ["cal", "carbs", "prot", "fat", "water"], cases: parityCases });
  }, 120000);

  it("ideal weight calculator", () => {
    parity({
      legacy: "health/ideal-weight-calculator.html",
      Component: IdealWeight,
      // Robinson and the average use the exact 1983 constants since 2026-12-11:
      // see "deliberate changes".
      outputs: ["dev", "mil", "bmi"],
      cases: grid({ gender: SEX, height: ["120", "152.4", "160", "170", "183.7", "210"] }),
    });
  }, 120000);

  it("water intake", () => {
    parity({
      legacy: "health/water-intake.html",
      Component: Water,
      // "oz" is now labelled "fl oz" and an empty weight shows dashes: see "deliberate changes".
      // The hourly pace counts drinks only since 2026-12-11: see "deliberate changes".
      outputs: ["result", "cups", "glasses"],
      cases: grid({ weight: ["45", "70", "112.5"], activity: ["0", "0.35", "0.7", "1.05"], climate: ["0", "0.3", "0.6"], pregnant: ["0", "0.3", "0.7"] }),
    });
  }, 120000);

  it("pregnancy due date (clock fixed on both sides)", () => {
    const outputs = ["due", "conc", "week", "tri", "left"];
    const cases: Case[] = [
      // Dates inside a current pregnancy on both clocks (26 Jan - 4 Jul 2026)
      // and a 28-day cycle. Other cycle lengths, future dates and dates over
      // 44 weeks ago deliberately differ from the old page: see "deliberate changes".
      ...grid({ method: ["lmp"], date: ["2026-02-10", "2026-03-15", "2026-06-01", "2026-07-04"], cycle: ["28", ""] }),
      ...grid({ method: ["conception"], date: ["2026-02-20", "2026-05-15", "2026-07-10"], cycle: ["28"] }),
      // Clearing the date keeps the last result, as the old page did.
      { name: "cleared date keeps last result", steps: [{ set: "method", value: "lmp" }, { set: "cycle", value: "28" }, { set: "date", value: "2026-05-05" }, { set: "date", value: "" }] },
    ];
    // The old page is only correct in UTC (UTC parsing, local formatting).
    inZone("UTC", () => {
      for (const now of [Date.UTC(2026, 10, 30, 10, 0), Date.UTC(2026, 6, 4, 23, 30)]) parity({ legacy: "health/pregnancy-due-date-calculator.html", Component: Pregnancy, outputs, cases, now });
      // Leap day and year boundary, each with a clock a few months later.
      const leap = grid({ method: ["lmp", "conception"], date: ["2024-02-29"], cycle: ["28"] });
      parity({ legacy: "health/pregnancy-due-date-calculator.html", Component: Pregnancy, outputs, cases: leap, now: Date.UTC(2024, 5, 1, 10, 0) });
      const yearEnd = grid({ method: ["lmp", "conception"], date: ["2025-12-31"], cycle: ["28"] });
      parity({ legacy: "health/pregnancy-due-date-calculator.html", Component: Pregnancy, outputs, cases: yearEnd, now: Date.UTC(2026, 2, 1, 10, 0) });
    });
  }, 120000);

  it("pregnancy due date: same, correct results in every time zone", () => {
    const outputs = ["due", "conc", "week", "tri", "left"];
    const cases = [
      ...grid({ method: ["lmp"], date: ["2026-05-05", "2026-03-08", "2025-12-31"], cycle: ["28", "35"] }),
      ...grid({ method: ["conception"], date: ["2026-05-19", "2026-11-01"], cycle: ["28"] }),
    ];
    // The same local day everywhere: noon on 4 July 2026 in the zone under test.
    const outAll = (tz: string) => inZone(tz, () => cases.map((c) => readAfter(Pregnancy, c.steps, outputs, { now: new Date(2026, 6, 4, 12).getTime() })));
    const want = outAll("UTC");
    // LMP 5 May 2026: due 280 days later; 60 days along on 4 July.
    expect(want[0]).toEqual(["9 Feb 2027", "19 May 2026", "8 wk 4 d", "First", "220 days"]);
    // Conception 19 May 2026 is the same pregnancy (LMP 14 days earlier).
    expect(want[6]).toEqual(want[0]);
    for (const tz of TZ_ZONES) expect(outAll(tz), tz).toEqual(want);
  }, 120000);

  it("pregnancy due date: default date and invalid input", () => {
    // 03:00 UTC on 6 March 2026 is still 5 March in Los Angeles; the default is 70 days before local today.
    const now = Date.UTC(2026, 2, 6, 3, 0);
    for (const [tz, def] of [
      ["America/Los_Angeles", "2025-12-25"],
      ["UTC", "2025-12-26"],
      ["Pacific/Auckland", "2025-12-26"],
    ])
      inZone(tz, () => {
        const d = react(Pregnancy, { now });
        expect(d.read("value:date"), tz).toBe(def);
        expect(d.read("week"), tz).toBe("10 wk 0 d");
        expect(d.el("#date-notice"), tz).toBeNull();
        d.close();
      });
    // Clearing the date keeps the last result and says what to do.
    const d = react(Pregnancy);
    d.set("method", "lmp");
    d.set("date", "2026-05-05");
    const due = d.read("due");
    d.set("date", "");
    expect(d.read("due")).toBe(due);
    expect(d.read("date-notice")).toContain("Pick the first day of your last period");
    d.close();
  }, 120000);
});


// Deliberate changes from the old pages, found by the 2026-12-01 audit
// (tests/verify/business-health.test.tsx). Each replaces parity cases where
// the old page showed a wrong or meaningless result.
/** [id, value] pairs of a grid case. */
function stepPairs(c: Case): [string, string][] {
  return c.steps.map((s) => [(s as { set: string }).set, String((s as { value: string }).value)]);
}

/** Split calorie cases by whether the unfloored target is below the new floor for that sex. */
function splitByCalorieFloor(cases: Case[]) {
  const parityCases: Case[] = [];
  const floored: Case[] = [];
  for (const c of cases) {
    const v = Object.fromEntries(stepPairs(c));
    const raw = bmrMifflin(v.gender, +v.weight, +v.height, +v.age) * +v.activity + +v.goal;
    (raw < calorieFloor(v.gender) ? floored : parityCases).push(c);
  }
  return { parityCases, floored };
}

describe("health: deliberate changes from the old pages", () => {
  const read = (C: ComponentType, steps: [string, string][], ids: string[], now?: number) => {
    const d = react(C, now == null ? {} : { now });
    for (const [id, v] of steps) d.set(id, v);
    const out = ids.map((id) => (d.el(id) ? d.read(id) : null));
    d.close();
    return out;
  };

  it("BMI: no height or weight shows dashes, not 0.0 Underweight", () => {
    for (const [cm, weight] of [
      ["0", "70"],
      ["", "70"],
      ["170", ""],
    ]) {
      expect(read(Bmi, [["unit", "metric"], ["cm", cm], ["weight", weight]], ["bmi", "cat"]), cm + "/" + weight).toEqual(["-", "-"]);
    }
    expect(read(Bmi, [["cm", ""]], ["range"])).toEqual(["-"]);
    expect(read(Bmi, [["unit", "imperial"], ["ft", "5"], ["in", "7"], ["weight", ""]], ["bmi", "cat"])).toEqual(["-", "-"]);
  });

  it("BMI: the category follows the displayed value (old page: 24.97 showed 25.0 Normal)", () => {
    // 76.47 / 1.75^2 = 24.9698, shown as 25.0
    expect(read(Bmi, [["cm", "175"], ["weight", "76.47"]], ["bmi", "cat"])).toEqual(["25.0", "Overweight"]);
    // 56.62 / 1.75^2 = 18.488, shown as 18.5
    expect(read(Bmi, [["cm", "175"], ["weight", "56.62"]], ["bmi", "cat"])).toEqual(["18.5", "Normal weight"]);
  });

  it("calorie floor: 1,200 kcal women, 1,500 kcal men, with a notice (old page: 1,000 for both)", () => {
    const all = [
      ...grid({ gender: SEX, age: ["34"], height: ["172"], weight: ["81.7"], activity: ["1.2", "1.375", "1.55", "1.725", "1.9"], goal: ["-500", "-1000"] }),
      ...grid({ gender: SEX, age: ["20", "60"], height: ["160", "185"], weight: ["55", "92.3"], activity: ["1.55"], goal: ["-500"] }),
      ...grid({ gender: ["female"], age: ["90"], height: ["100"], weight: ["30"], activity: ["1.2"], goal: ["-1000"] }),
    ];
    for (const c of splitByCalorieFloor(all).floored) {
      const sex = Object.fromEntries(stepPairs(c)).gender;
      const floor = sex === "male" ? 1500 : 1200;
      const [cal, carbs, prot, fat, notice] = read(Calorie, stepPairs(c), ["cal", "carbs", "prot", "fat", "floor-notice"]);
      const label = JSON.stringify(c.steps);
      expect([cal, carbs, prot, fat], label).toEqual([floor + " kcal", Math.round((floor * 0.5) / 4) + " g", Math.round((floor * 0.25) / 4) + " g", Math.round((floor * 0.25) / 9) + " g"]);
      expect(notice, label).toContain("talk to a doctor or registered dietitian");
    }
  });

  it("BMR and calorie: an empty or zero input shows dashes", () => {
    for (const [id, v] of [
      ["weight", ""],
      ["height", "0"],
      ["age", ""],
    ]) {
      expect(read(Bmr, [[id, v]], ["bmr", "tdee", "loss2", "gain"]), id).toEqual(["-", "-", "-", "-"]);
      expect(read(Calorie, [[id, v]], ["cal", "carbs", "prot", "fat", "water"]), id).toEqual(["-", "-", "-", "-", "-"]);
    }
  });

  it("body fat: impossible measurements show a notice, not 0.0% Essential", () => {
    // Old page: waist <= neck gave log10(1) and a clamped 0.0% "Essential".
    const bad: [string, string][][] = [
      [["gender", "male"], ["neck", "40"], ["waist", "38"]],
      [["gender", "male"], ["height", ""]],
      [["gender", "female"], ["neck", "60"], ["waist", "30"], ["hip", "20"]],
      [["gender", "female"], ["hip", "0"]],
      [["gender", "male"], ["neck", "60"], ["waist", "62"]], // raw result below 0%
    ];
    for (const steps of bad) {
      const [bf, cat, notice] = read(BodyFat, steps, ["bf", "cat", "problem"]);
      expect([bf, cat], JSON.stringify(steps)).toEqual(["-", "-"]);
      expect(notice, JSON.stringify(steps)).not.toBeNull();
    }
    // A valid reading with no weight keeps the % but dashes the masses and BMI.
    expect(read(BodyFat, [["weight", ""]], ["bf", "fm", "lm", "bmi"])).toEqual(["17.9%", "-", "-", "-"]);
  });

  it("body fat: Navy tables (old page used the metric density form)", () => {
    // Defaults 170 cm, neck 38, waist 85, 70 kg: Navy inch form 17.89% (old page 17.8%).
    expect(read(BodyFat, [], ["bf", "cat", "fm", "lm"])).toEqual(["17.9%", "Fitness", "12.5 kg", "57.5 kg"]);
  });

  it("ideal weight: Robinson uses the exact 1983 constants (old page: rounded 52 + 1.9 / 49 + 1.7)", () => {
    // Robinson et al. 1983 abstract: men 51.65 kg + 1.85 kg/in over 5 ft, women 48.67 + 1.65.
    expect(read(IdealWeight, [["gender", "male"], ["height", "175"]], ["rob", "avg"])).toEqual(["68.1 kg", "68.7 kg"]);
    expect(read(IdealWeight, [["gender", "female"], ["height", "175"]], ["rob", "avg"])).toEqual(["63.4 kg", "65.5 kg"]);
  });

  it("ideal weight: no height shows dashes; below 5 ft adds a notice", () => {
    for (const h of ["", "0"]) expect(read(IdealWeight, [["height", h]], ["avg", "dev", "rob", "mil", "bmi"]), h).toEqual(["-", "-", "-", "-", "-"]);
    expect(read(IdealWeight, [["height", "120"]], ["short-notice"])[0]).not.toBeNull();
    expect(read(IdealWeight, [["height", "170"]], ["short-notice"])[0]).toBeNull();
  });

  it("water: ounces are labelled US fl oz; no weight shows dashes", () => {
    // 70 kg: 2.31 L x 33.814 = 78.1 US fl oz
    expect(read(Water, [["weight", "70"]], ["oz"])).toEqual(["78 fl oz"]);
    // 112.5 kg + 0.7 + 0.6 + 0.7 = 5.7125 L x 33.814 = 193.2
    expect(read(Water, [["weight", "112.5"], ["activity", "0.7"], ["climate", "0.6"], ["pregnant", "0.7"]], ["oz"])).toEqual(["193 fl oz"]);
    expect(read(Water, [["weight", ""]], ["result", "oz", "cups", "glasses", "hourly", "drinks"])).toEqual(["-", "-", "-", "-", "-", "-"]);
    // The total includes about 20% from food, so the drinks figure and the
    // hourly pace use 80% of it (the old page paced the whole total).
    expect(read(Water, [["weight", "70"]], ["drinks", "hourly"])).toEqual(["1.85 L", "116 mL"]);
  });

  it("pregnancy: cycle length moves the due date (old page moved only conception)", () => {
    inZone("UTC", () => {
      const now = Date.UTC(2026, 2, 12, 10, 0);
      const ids = ["due", "conc", "week", "tri", "left"];
      const lmp = (cycle: string) => read(Pregnancy, [["method", "lmp"], ["date", "2026-01-01"], ["cycle", cycle]], ids, now);
      expect(lmp("28")).toEqual(["8 Oct 2026", "15 Jan 2026", "10 wk 0 d", "First", "210 days"]);
      // EDD = LMP + 280 + (cycle - 28); conception = EDD - 266; age counted from EDD - 280.
      expect(lmp("35")).toEqual(["15 Oct 2026", "22 Jan 2026", "9 wk 0 d", "First", "217 days"]);
      expect(lmp("21")).toEqual(["1 Oct 2026", "8 Jan 2026", "11 wk 0 d", "First", "203 days"]);
      // Leap day with a 30-day cycle: 29 Feb 2024 + 282 days.
      expect(read(Pregnancy, [["method", "lmp"], ["date", "2024-02-29"], ["cycle", "30"]], ids, Date.UTC(2024, 5, 1, 10, 0))).toEqual([
        "7 Dec 2024",
        "16 Mar 2024",
        "13 wk 0 d",
        "Second",
        "189 days",
      ]);
      // Cycle length is ignored for the conception method.
      expect(read(Pregnancy, [["method", "conception"], ["date", "2026-01-15"], ["cycle", "35"]], ids, now)[0]).toBe("8 Oct 2026");
    });
  });

  it("pregnancy: future dates, dates over 44 weeks ago and odd cycles show a notice", () => {
    inZone("UTC", () => {
      const now = Date.UTC(2026, 2, 12, 10, 0);
      const ids = ["due", "week", "tri", "left", "range-notice", "cycle-notice"];
      const r = (date: string, cycle = "28") => read(Pregnancy, [["method", "lmp"], ["date", date], ["cycle", cycle]], ids, now);
      const future = r("2026-06-01");
      expect(future.slice(0, 4)).toEqual(["8 Mar 2027", "-", "-", "-"]);
      expect(future[4]).not.toBeNull();
      const past = r("2025-01-01");
      expect(past.slice(1, 4)).toEqual(["-", "-", "-"]);
      expect(past[4]).not.toBeNull();
      const cyc = r("2026-01-01", "60");
      expect(cyc[0]).toBe("-");
      expect(cyc[5]).not.toBeNull();
    });
  });
});
