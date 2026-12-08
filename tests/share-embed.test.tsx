// Shareable result links and embeddable calculators.
import fs from "node:fs";
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import LoanCalculator from "@/calculators/financial/loan-calculator";
import MortgageCalculator from "@/calculators/financial/mortgage-calculator";
import { buildShareQuery, readShareParams, shareUrl } from "@/lib/share-inputs";
import { EMBEDS, embedSnippet, RESIZE_MESSAGE } from "@/site/embeds";
import { getTool } from "@/site/registry";

afterEach(() => window.history.replaceState({}, "", "/"));

describe("share params", () => {
  const fields = { amount: {}, mode: { options: ["a", "b"] } };

  it("keeps valid numbers and listed choices only", () => {
    expect(readShareParams("?amount=2500.5&mode=b", fields)).toEqual({ amount: "2500.5", mode: "b" });
    expect(readShareParams("?amount=1e9&mode=c", fields)).toEqual({});
    expect(readShareParams("?amount=<script>&other=1", fields)).toEqual({});
    expect(readShareParams("?amount=1234567890123", fields)).toEqual({}); // 13 digits
    expect(readShareParams("?amount=-5", fields)).toEqual({ amount: "-5" });
  });

  it("links carry only the values that differ from the defaults", () => {
    expect(buildShareQuery({ a: "1", b: "2" }, { a: "1", b: "3" })).toBe("?b=2");
    expect(buildShareQuery({ a: "1" }, { a: "1" })).toBe("");
  });
});

describe("calculators read and share their inputs", () => {
  it("a loan link fills the form", () => {
    window.history.replaceState({}, "", "/financial/loan-calculator?amount=12000&rate=0&years=2");
    const { container } = render(<LoanCalculator />);
    // 12,000 over 24 months at 0% is 500 a month.
    expect(container.querySelector("#emi-value")?.textContent).toBe("$500.00");
    expect(shareUrl()).toBe(window.location.origin + "/financial/loan-calculator?amount=12000&rate=0&years=2");
  });

  it("a bad link falls back to the defaults", () => {
    window.history.replaceState({}, "", "/financial/loan-calculator?amount=abc&years=");
    const { container } = render(<LoanCalculator />);
    expect((container.querySelector("#amount") as HTMLInputElement).value.replace(/\D/g, "")).toBe("25000");
    expect(shareUrl()).toBe(window.location.origin + "/financial/loan-calculator");
  });

  it("an edited value appears in the shared link", () => {
    window.history.replaceState({}, "", "/financial/loan-calculator");
    const { container } = render(<LoanCalculator />);
    act(() => {
      fireEvent.change(container.querySelector("#tenure")!, { target: { value: "7" } });
    });
    expect(shareUrl()).toBe(window.location.origin + "/financial/loan-calculator?years=7");
  });

  it("mortgage: price, down payment and loan arrive together and agree", () => {
    window.history.replaceState({}, "", "/financial/mortgage-calculator?price=500000&down=20&loan=400000&costs=0&years=15");
    const { container } = render(<MortgageCalculator />);
    const pageText = container.textContent ?? "";
    expect(pageText).toContain("400,000");
    expect(shareUrl()).toContain("price=500000");
    expect(shareUrl()).toContain("costs=0");
  });
});

describe("embeds", () => {
  it("every embeddable tool has an embed route", () => {
    for (const id of Object.keys(EMBEDS)) {
      expect(fs.existsSync(`src/app/embed/${id}/page.tsx`), id).toBe(true);
      expect(getTool(id).name).toBeTruthy();
    }
  });

  it("only /embed/* drops the anti-framing headers", () => {
    const headers = fs.readFileSync("public/_headers", "utf8").replace(/\r\n/g, "\n");
    expect(headers).toContain("/*\n  X-Content-Type-Options: nosniff");
    expect(headers).toContain("X-Frame-Options: DENY");
    expect(headers).toMatch(/\/embed\/\*\n  ! X-Frame-Options\n  ! Content-Security-Policy\n/);
  });

  it("snippet: iframe, a visible branded credit outside it, and a resize script", () => {
    const s = embedSnippet("financial/loan-calculator", "Loan Calculator");
    const [iframe, credit, script] = s.split("\n");
    expect(iframe).toMatch(/^<iframe src="https:\/\/swiftfigure\.com\/embed\/financial\/loan-calculator" title="Loan Calculator"/);
    expect(credit).toBe('<p style="font-size:14px"><a href="https://swiftfigure.com/financial/loan-calculator">Loan Calculator by SwiftFigure</a></p>');
    expect(credit).not.toMatch(/nofollow|display:\s*none/);
    expect(script).toContain('e.origin!=="https://swiftfigure.com"');
    expect(script).toContain(RESIZE_MESSAGE);
  });
});
