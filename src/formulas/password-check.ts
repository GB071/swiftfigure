// Password strength from zxcvbn-ts (MIT, https://zxcvbn-ts.github.io/zxcvbn/):
// it estimates how many guesses an attacker needs by looking for the patterns
// people use (common passwords, English words, names, dates, keyboard walks,
// sequences, repeats, l33t swaps) instead of only counting character types.
// Shared by the password strength checker and
// tools/figures/password-strength.mts. Everything runs in the browser; the
// password is never sent anywhere.
//
// The library and its word lists are large, so they load on demand
// (loadPasswordChecker) and only on the checker page.

import type { ZxcvbnResult } from "@zxcvbn-ts/core";

export type Score = 0 | 1 | 2 | 3 | 4;

/** zxcvbn's score bands: fewer guesses than 10^3, 10^6, 10^8, 10^10, or more. */
export const SCORE_LABELS: Record<Score, string> = { 0: "Very weak", 1: "Weak", 2: "Fair", 3: "Strong", 4: "Very strong" };
export const SCORE_COLORS: Record<Score, string> = {
  0: "var(--danger)",
  1: "var(--danger)",
  2: "var(--warning)",
  3: "var(--success)",
  4: "var(--success)",
};

export type PasswordResult = {
  score: Score;
  label: string;
  color: string;
  /** Meter width: 20% per score step, so a score of 4 fills it. */
  pct: number;
  length: number;
  /** Estimated guesses needed, and the same in bits (log2). */
  guesses: number;
  bits: number;
  /** zxcvbn's attack scenarios, in seconds to try that many guesses. */
  /** Online, against a site that limits attempts to 100 an hour. */
  onlineThrottledSeconds: number;
  /** Leaked database, slow hash such as bcrypt: 10,000 guesses a second. */
  offlineSlowSeconds: number;
  /** Leaked database, fast hash such as SHA-256: 10 billion guesses a second. */
  offlineFastSeconds: number;
  warning: string | null;
  tips: string[];
};

export type PasswordChecker = (password: string) => PasswordResult;

/**
 * Guesses for display: an exact count below a million, otherwise the power of
 * ten (rounded down), shown as 10^exp.
 */
export function guessesDisplay(guesses: number): { exact: string } | { exp: number } {
  if (guesses < 1e6) return { exact: Math.round(guesses).toLocaleString("en-US") };
  return { exp: Math.floor(Math.log10(guesses)) };
}

/** Turns a zxcvbn result into what the page shows. */
export function summarize(r: ZxcvbnResult, password: string): PasswordResult {
  const score = r.score as Score;
  return {
    score,
    label: SCORE_LABELS[score],
    color: SCORE_COLORS[score],
    pct: (score + 1) * 20,
    length: password.length,
    guesses: r.guesses,
    bits: r.guessesLog10 * Math.log2(10),
    onlineThrottledSeconds: r.crackTimes.onlineThrottlingXPerHour.seconds,
    offlineSlowSeconds: r.crackTimes.offlineSlowHashingXPerSecond.seconds,
    offlineFastSeconds: r.crackTimes.offlineFastHashingXPerSecond.seconds,
    warning: r.feedback.warning || null,
    tips: r.feedback.suggestions,
  };
}

/** Loads zxcvbn with the common and English word lists and returns a checker. */
export async function loadPasswordChecker(): Promise<PasswordChecker> {
  const [{ ZxcvbnFactory }, common, en] = await Promise.all([
    import("@zxcvbn-ts/core"),
    import("@zxcvbn-ts/language-common"),
    import("@zxcvbn-ts/language-en"),
  ]);
  const z = new ZxcvbnFactory({
    translations: en.translations,
    graphs: common.adjacencyGraphs,
    dictionary: { ...common.dictionary, ...en.dictionary },
    useLevenshteinDistance: true,
  });
  return (password) => summarize(z.check(password), password);
}
