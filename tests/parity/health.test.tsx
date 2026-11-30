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

const SEX = ["male", "female"];

describe("health parity", () => {
  it("BMI calculator", () => {
    const outputs = ["bmi", "cat", "range", "wUnit", "value:cm", "value:ft", "value:in", "value:weight"];
    const cases: Case[] = [
      ...grid({ unit: ["metric"], cm: ["150", "170", "185.5", "0", ""], weight: ["45", "70", "98.4", "130", ""] }),
      ...grid({ unit: ["metric"], cm: ["170"], weight: ["70"] }, []).map((c) => ({
        ...c,
        name: "metric -> imperial converts",
        steps: [...c.steps, { set: "unit", value: "imperial" }],
      })),
      ...grid({ unit: ["imperial"], ft: ["4", "5", "6"], in: ["0", "7", "11", ""], weight: ["100", "154", "250", ""] }),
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
        ...grid({ gender: SEX, age: [""], height: [""], weight: [""], activity: ["1.2"] }),
      ],
    });
  }, 120000);

  it("body fat calculator", () => {
    parity({
      legacy: "health/body-fat-calculator.html",
      Component: BodyFat,
      outputs: ["bf", "cat", "fm", "lm", "bmi"],
      cases: [
        ...grid({ gender: SEX, height: ["160", "178"], neck: ["32", "40"], waist: ["70", "85", "110"], hip: ["90", "105"], weight: ["60", "88.5"] }),
        // Clamps and degenerate inputs.
        ...grid({ gender: SEX, height: ["", "0", "250"], neck: ["60"], waist: ["50", "200"], hip: ["0"], weight: ["", "70"] }),
      ],
    });
  }, 120000);

  it("calorie calculator", () => {
    parity({
      legacy: "health/calorie-calculator.html",
      Component: Calorie,
      outputs: ["cal", "carbs", "prot", "fat", "water"],
      cases: [
        ...grid({ gender: SEX, age: ["34"], height: ["172"], weight: ["81.7"], activity: ["1.2", "1.375", "1.55", "1.725", "1.9"], goal: ["0", "-500", "-1000", "500"] }),
        ...grid({ gender: SEX, age: ["20", "60"], height: ["160", "185"], weight: ["55", "92.3"], activity: ["1.55"], goal: ["-500"] }),
        // 1000 kcal floor.
        ...grid({ gender: ["female"], age: ["90"], height: ["100"], weight: ["30", ""], activity: ["1.2"], goal: ["-1000"] }),
      ],
    });
  }, 120000);

  it("ideal weight calculator", () => {
    parity({
      legacy: "health/ideal-weight-calculator.html",
      Component: IdealWeight,
      outputs: ["avg", "dev", "rob", "mil", "bmi"],
      cases: grid({ gender: SEX, height: ["120", "152.4", "160", "170", "183.7", "210", "", "0"] }),
    });
  }, 120000);

  it("water intake", () => {
    parity({
      legacy: "health/water-intake.html",
      Component: Water,
      outputs: ["result", "oz", "cups", "glasses", "hourly"],
      cases: grid({ weight: ["45", "70", "112.5", ""], activity: ["0", "0.35", "0.7", "1.05"], climate: ["0", "0.3", "0.6"], pregnant: ["0", "0.3", "0.7"] }),
    });
  }, 120000);

  it("pregnancy due date (clock fixed on both sides)", () => {
    const outputs = ["due", "conc", "week", "tri", "left"];
    const cases: Case[] = [
      ...grid({ method: ["lmp"], date: ["2026-01-15", "2026-06-01", "2026-09-20", "2026-11-30", "2027-01-10"], cycle: ["21", "28", "35", ""] }),
      ...grid({ method: ["conception"], date: ["2026-02-03", "2026-08-15", "2026-12-25"], cycle: ["28"] }),
      // Leap day and year boundary.
      ...grid({ method: ["lmp", "conception"], date: ["2024-02-29", "2025-12-31"], cycle: ["30"] }),
      // Clearing the date keeps the last result, as the old page did.
      { name: "cleared date keeps last result", steps: [{ set: "method", value: "lmp" }, { set: "cycle", value: "28" }, { set: "date", value: "2026-05-05" }, { set: "date", value: "" }] },
    ];
    // The old page is only correct in UTC (UTC parsing, local formatting).
    inZone("UTC", () => {
      for (const now of [Date.UTC(2026, 10, 30, 10, 0), Date.UTC(2026, 6, 4, 23, 30)]) parity({ legacy: "health/pregnancy-due-date-calculator.html", Component: Pregnancy, outputs, cases, now });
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
