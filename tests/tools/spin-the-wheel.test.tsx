// Spin the Wheel: the unbiased pick, wheel geometry and probabilities checked
// against hand-worked values, plus render tests with the random source fixed.
import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import SpinTheWheel from "@/calculators/generators/spin-the-wheel";
import { playTick, playWin } from "@/lib/wheel-sound";

// No audio in tests: count the sounds instead.
vi.mock("@/lib/wheel-sound", () => ({ playTick: vi.fn(), playWin: vi.fn(), unlockWheelSound: vi.fn() }));
import {
  NAMES_PATTERN,
  boundariesCrossed,
  chanceAtLeastOnce,
  chancePerSpin,
  chanceWithCopies,
  chanceWithRemoval,
  easeOut,
  parseEntries,
  randomIndex,
  removeEntry,
  segmentAt,
  shuffleEntries,
  spinTarget,
  wheelLabel,
} from "@/formulas/spin-the-wheel";

const seq = (...values: number[]) => () => {
  const v = values.shift();
  if (v === undefined) throw new Error("ran out of random values");
  return v;
};

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
  window.history.replaceState({}, "", "/");
});

describe("random pick", () => {
  it("maps values below the limit with modulo", () => {
    expect(randomIndex(6, seq(0))).toBe(0);
    expect(randomIndex(6, seq(13))).toBe(1);
    expect(randomIndex(1, seq(4294967295))).toBe(0);
  });

  it("rejects the biased tail and draws again", () => {
    // 2^32 = 4294967296 = 3 x 1431655765 + 1, so 4294967295 is the one value thrown away for n = 3.
    expect(randomIndex(3, seq(4294967295, 7))).toBe(1);
    // For n = 6: 2^32 mod 6 = 4, so values 4294967292..4294967295 are thrown away.
    expect(randomIndex(6, seq(4294967292, 4294967291))).toBe(4294967291 % 6);
    expect(() => randomIndex(0)).toThrow();
  });

  it("uses crypto by default and stays in range", () => {
    for (let i = 0; i < 200; i++) {
      const v = randomIndex(7);
      expect(Number.isInteger(v) && v >= 0 && v < 7).toBe(true);
    }
  });

  it("shuffle keeps every entry", () => {
    const list = ["a", "b", "c", "d", "e"];
    expect(shuffleEntries(list).sort()).toEqual(list);
  });
});

describe("wheel geometry", () => {
  it("segment under the pointer", () => {
    expect(segmentAt(0, 4)).toBe(0);
    expect(segmentAt(-100, 4)).toBe(1); // wheel angle 100 deg is in [90, 180)
    expect(segmentAt(45, 4)).toBe(3); // turned 45 deg clockwise: 315 deg under the pointer
    expect(segmentAt(720 + 45, 4)).toBe(3);
  });

  it("spin target: 5 turns then the middle of segment 0 of 4", () => {
    // Middle of segment 0 is 45 deg; bringing it to the top needs 315 deg mod 360.
    expect(spinTarget(0, 0, 4, 5, 0.5)).toBe(5 * 360 + 315);
  });

  it("every target lands on its segment, at least the full turns ahead", () => {
    for (const n of [1, 2, 3, 6, 7, 40, 100]) {
      for (const start of [0, 37.5, 359, 1234]) {
        for (const offset of [0, 0.3, 1]) {
          for (let i = 0; i < n; i += Math.max(1, Math.floor(n / 7))) {
            const to = spinTarget(start, i, n, 5, offset);
            expect(segmentAt(to, n)).toBe(i);
            expect(to - start).toBeGreaterThanOrEqual(5 * 360);
            expect(to - start).toBeLessThan(6 * 360);
          }
        }
      }
    }
  });

  it("easing runs from 0 to 1", () => {
    expect(easeOut(0)).toBe(0);
    expect(easeOut(1)).toBe(1);
    expect(easeOut(0.5)).toBeCloseTo(1 - 0.0625, 10);
    expect(easeOut(2)).toBe(1);
  });
});

describe("tick sounds", () => {
  it("one tick per dividing line passing the pointer", () => {
    // 6 slices of 60 degrees: lines at 0, 60, 120, ...
    expect(boundariesCrossed(0, 59, 6)).toBe(0);
    expect(boundariesCrossed(59, 61, 6)).toBe(1);
    expect(boundariesCrossed(0, 360, 6)).toBe(6);
    expect(boundariesCrossed(10, 1950, 6)).toBe(32); // 5 turns and 150 degrees more
    expect(boundariesCrossed(0, 720, 1)).toBe(0); // one slice has no lines
  });
});

describe("list handling", () => {
  it("trims, drops blank lines and caps at 100", () => {
    expect(parseEntries("  Ann \n\n Bob\n   \n")).toEqual({ entries: ["Ann", "Bob"], dropped: 0 });
    const many = Array.from({ length: 105 }, (_, i) => "n" + i).join("\n");
    const r = parseEntries(many);
    expect(r.entries.length).toBe(100);
    expect(r.entries[99]).toBe("n99");
    expect(r.dropped).toBe(5);
  });

  it("removes only the first matching line", () => {
    expect(removeEntry("Ann\nBob\nAnn", "Ann")).toBe("Bob\nAnn");
    expect(removeEntry("Ann\n  Bob  \nCy", "Bob")).toBe("Ann\nCy");
    expect(removeEntry("Ann", "Zed")).toBe("Ann");
  });

  it("shortens long labels", () => {
    expect(wheelLabel("Short", 6)).toBe("Short");
    expect(wheelLabel("A very long option name", 6)).toBe("A very long opt...");
  });

  it("share pattern allows line breaks only", () => {
    expect(NAMES_PATTERN.test("Ann\nBob")).toBe(true);
    expect(NAMES_PATTERN.test("Renée & Ana")).toBe(true);
    expect(NAMES_PATTERN.test("")).toBe(false);
    expect(NAMES_PATTERN.test("Ann\tBob")).toBe(false);
    expect(NAMES_PATTERN.test("Ann\rBob")).toBe(false);
    expect(NAMES_PATTERN.test("Ann\u0000")).toBe(false);
    expect(NAMES_PATTERN.test("x".repeat(3000))).toBe(true);
    expect(NAMES_PATTERN.test("x".repeat(3001))).toBe(false);
  });
});

describe("probabilities", () => {
  it("hand-worked values", () => {
    expect(chancePerSpin(6)).toBeCloseTo(1 / 6, 12);
    expect(chanceWithCopies(2, 6)).toBeCloseTo(1 / 3, 12);
    // 1 - (5/6)^5 = 1 - 3125/7776 = 4651/7776 = 0.59812...
    expect(chanceAtLeastOnce(6, 5)).toBeCloseTo(4651 / 7776, 12);
    // 1 - (29/30)^30 = 0.6383... (never picked: 36.2%)
    expect(1 - chanceAtLeastOnce(30, 30)).toBeCloseTo(0.3616, 3);
    expect(chanceWithRemoval(30, 10)).toBeCloseTo(1 / 3, 12);
    expect(chanceWithRemoval(6, 9)).toBe(1);
  });
});

describe("spin the wheel component", () => {
  // Fixes the crypto values: the first is the pick, the second the stopping point.
  function fixRandom(...values: number[]) {
    vi.spyOn(crypto, "getRandomValues").mockImplementation(<T extends ArrayBufferView | null>(arr: T): T => {
      const v = values.shift();
      if (v === undefined) throw new Error("ran out of random values");
      (arr as unknown as Uint32Array)[0] = v;
      return arr;
    });
  }

  function mount() {
    const { container } = render(<SpinTheWheel />);
    const q = (s: string) => container.querySelector(s) as HTMLElement | null;
    const text = (s: string) => (q(s)?.textContent ?? "").replace(/\s+/g, " ").trim();
    return { container, q, text };
  }

  it("defaults: six names, six slices, no winner yet", () => {
    const d = mount();
    expect(d.text("#entry-count")).toBe("6 entries on the wheel");
    expect(d.container.querySelectorAll("#wheel path").length).toBe(6 + 1); // slices plus the pointer
    expect(d.text("#winner")).toBe("-");
    expect(d.q("#winner")!.getAttribute("role")).toBe("status");
  });

  it("spins and shows the picked entry when the wheel stops", () => {
    vi.useFakeTimers();
    const d = mount();
    fixRandom(2, 0); // index 2 of Olivia, Noah, Amelia, ...
    act(() => {
      fireEvent.click(d.q("#spin")!);
    });
    expect(d.text("#winner")).toBe("Spinning...");
    expect((d.q("#spin") as HTMLButtonElement).disabled).toBe(true);
    act(() => {
      vi.advanceTimersByTime(4500);
    });
    expect(d.text("#winner")).toBe("Amelia");
    expect((d.q("#spin") as HTMLButtonElement).disabled).toBe(false);
  });

  it("ticks while spinning and plays the chime once when it stops", () => {
    vi.useFakeTimers();
    localStorage.clear();
    vi.mocked(playTick).mockClear();
    vi.mocked(playWin).mockClear();
    const d = mount();
    fixRandom(2, 0);
    act(() => {
      fireEvent.click(d.q("#spin")!);
    });
    act(() => {
      vi.advanceTimersByTime(4600);
    });
    // 5 turns of 6 slices is at least 30 lines; ticks are spaced 35 ms or more
    // apart, so fast stretches play fewer.
    expect(vi.mocked(playTick).mock.calls.length).toBeGreaterThan(5);
    expect(vi.mocked(playTick).mock.calls.length).toBeLessThanOrEqual(36);
    expect(playWin).toHaveBeenCalledTimes(1);
  });

  it("sound off is silent and remembered", () => {
    vi.useFakeTimers();
    localStorage.clear();
    vi.mocked(playTick).mockClear();
    vi.mocked(playWin).mockClear();
    const d = mount();
    expect(d.text("#sound")).toBe("Sound on");
    act(() => {
      fireEvent.click(d.q("#sound")!);
    });
    expect(d.text("#sound")).toBe("Sound off");
    expect(localStorage.getItem("sf_wheel_sound")).toBe("off");
    fixRandom(1, 0);
    act(() => {
      fireEvent.click(d.q("#spin")!);
    });
    act(() => {
      vi.advanceTimersByTime(4600);
    });
    expect(playTick).not.toHaveBeenCalled();
    expect(playWin).not.toHaveBeenCalled();
    d.container.remove();
    const again = mount();
    expect(again.text("#sound")).toBe("Sound off");
    localStorage.clear();
  });

  it("a shared link with remove-the-winner takes each winner off before the next spin", () => {
    vi.useFakeTimers();
    window.history.replaceState({}, "", "/generators/spin-the-wheel?names=Ann%0ABob%0ACy&remove=1");
    const d = mount();
    expect(d.text("#entry-count")).toBe("3 entries on the wheel");
    expect((d.q("#remove-winner") as HTMLInputElement).checked).toBe(true);
    fixRandom(0, 0, 1, 0);
    act(() => {
      fireEvent.click(d.q("#spin")!);
    });
    act(() => {
      vi.advanceTimersByTime(4500);
    });
    expect(d.text("#winner")).toBe("Ann");
    expect(d.text("#pending-note")).toContain("Ann");
    act(() => {
      fireEvent.click(d.q("#spin")!);
    });
    expect((d.q("#names") as HTMLTextAreaElement).value).toBe("Bob\nCy");
    act(() => {
      vi.advanceTimersByTime(4500);
    });
    expect(d.text("#winner")).toBe("Cy"); // index 1 of Bob, Cy
    expect(d.text("#history")).toContain("Ann, Cy");
  });

  it("a link with control characters is ignored", () => {
    window.history.replaceState({}, "", "/generators/spin-the-wheel?names=Ann%09Bob");
    const d = mount();
    expect(d.text("#entry-count")).toBe("6 entries on the wheel");
  });

  it("an empty list shows a notice and disables Spin", () => {
    const d = mount();
    act(() => {
      fireEvent.change(d.q("#names")!, { target: { value: "  \n " } });
    });
    expect(d.text("#problem")).toMatch(/at least one/);
    expect((d.q("#spin") as HTMLButtonElement).disabled).toBe(true);
    expect(d.text("#winner")).toBe("-");
  });
});
