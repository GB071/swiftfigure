import { createHash, webcrypto } from "node:crypto";
import { describe, expect, it } from "vitest";
import { waitFor } from "@testing-library/react";
import type { Case, Step } from "./harness";
import { expectValueParity, legacySide, reactSide, runSteps, type BeforeParse } from "./security-seo-helpers";
import Base64 from "@/calculators/security/base64";
import HashGenerator from "@/calculators/security/hash-generator";
import JwtDecoder from "@/calculators/security/jwt-decoder";
import PasswordGenerator from "@/calculators/security/password-generator";
import PasswordStrength from "@/calculators/security/password-strength";
import PinGenerator from "@/calculators/security/pin-generator";
import RandomString from "@/calculators/security/random-string";
import UuidGenerator from "@/calculators/security/uuid-generator";
import {
  base64Convert,
  b64urlDecode,
  decodeJwt,
  formatUuid,
  generatedStrength,
  generatePassword,
  generatePin,
  generateStrings,
  isWeakPin,
  md5,
  passwordPool,
  shaHex,
  STRING_SETS,
  uuidV4,
} from "@/formulas/security";

const set = (id: string, value: string): Step => ({ set: id, value });
const click = (s: string): Step => ({ click: s });
const b64url = (s: string) => Buffer.from(s, "utf8").toString("base64url");
const lines = (s: string) => (s === "" ? [] : s.split("\n"));

/** Runs steps on the new component only; for behavior that deliberately differs from the old page. */
function reactOnly(Component: Parameters<typeof reactSide>[0], steps: Step[], outputs: string[] = ["out"]) {
  const d = reactSide(Component);
  runSteps(d, steps, "react");
  const values = outputs.map((o) => d.read(o));
  const notice = document.querySelector("#problem .notice-body")?.textContent ?? null;
  const disabled = (document.querySelector("#gen") as HTMLButtonElement).disabled;
  d.close();
  return { values, notice, disabled };
}

/* ------------------------------------------------------------------ Base64 */

describe("base64", () => {
  it("matches security/base64.html", () => {
    const ENC = click('[data-m="enc"]');
    const DEC = click('[data-m="dec"]');
    const enc = ["", "Hello World", "a", "ab", "abc", "café ☕ 日本語 😀", "line1\nline2\ttab", "<script>&amp;</script>", "x".repeat(2000), "\ud800 lone surrogate"];
    const dec = [
      "SGVsbG8gV29ybGQ=",
      Buffer.from("café ☕ 😀", "utf8").toString("base64"),
      "SGVsbG8", // missing padding
      "  SGVs bG8g\nV29y bGQ= ", // whitespace
      "SGVsbG8-V29ybGQ_", // URL-safe alphabet is not accepted
      "!!!",
      "A",
      "/w==", // byte 0xFF is not UTF-8
      "",
    ];
    const cases: Case[] = [
      ...enc.map((v) => ({ name: "enc " + JSON.stringify(v.slice(0, 40)), steps: [ENC, set("in", v)] })),
      ...dec.map((v) => ({ name: "dec " + JSON.stringify(v), steps: [DEC, set("in", v)] })),
      { name: "type then switch to decode", steps: [ENC, set("in", "SGk="), DEC] },
      { name: "decode then back to encode", steps: [DEC, set("in", "SGk="), ENC] },
    ];
    expectValueParity({
      legacy: "security/base64.html",
      Component: Base64,
      outputs: ["out", "inLbl", "outLbl", "in@placeholder", '[data-m="enc"]@class', '[data-m="dec"]@class'],
      cases,
      // atob's error text comes from the environment (JSDOM vs Node vs each
      // browser), so invalid-Base64 messages are compared by kind only.
      normalize: (v) => (v.startsWith("Error: ") && v !== "Error: URI malformed" ? "Error: <invalid base64>" : v),
    });
  });

  it("round-trips unicode", () => {
    for (const s of ["", "café", "😀👍", "日本"]) expect(base64Convert("dec", base64Convert("enc", s))).toBe(s);
    expect(base64Convert("enc", "Hello")).toBe(Buffer.from("Hello").toString("base64"));
    expect(base64Convert("dec", "/w==")).toBe("Error: URI malformed");
  });
});

/* ---------------------------------------------------------- Hash generator */

const nodeHash = (alg: string, s: string) => createHash(alg).update(s, "utf8").digest("hex");
const withSubtle: BeforeParse = (w) => Object.defineProperty(w.crypto, "subtle", { value: webcrypto.subtle, configurable: true });

describe("hash generator", () => {
  it("md5 helper matches known vectors and Node", () => {
    expect(md5("")).toBe("d41d8cd98f00b204e9800998ecf8427e");
    expect(md5("The quick brown fox jumps over the lazy dog")).toBe("9e107d9d372bb6826bd81d3542a419d6");
    for (const s of ["a", "abc", "Hello World", "café 😀", "x".repeat(55), "x".repeat(56), "x".repeat(64), "y".repeat(1000)]) expect(md5(s)).toBe(nodeHash("md5", s));
  });

  it("sha helper matches known vectors", async () => {
    expect(await shaHex("SHA-256", "abc")).toBe("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
    expect(await shaHex("SHA-1", "abc")).toBe("a9993e364706816aba3e25717850c26c9cd0d89d");
    for (const s of ["", "café 😀"]) for (const [a, n] of [["SHA-1", "sha1"], ["SHA-256", "sha256"], ["SHA-512", "sha512"]] as const) expect(await shaHex(a, s)).toBe(nodeHash(n, s));
  });

  it("matches security/hash-generator.html (async output)", async () => {
    // The old page runs in a JSDOM without crypto.subtle; Node's Web Crypto is
    // installed before its script runs. Both sides are awaited until all four
    // fields hold the expected digests, then compared with each other.
    const ids = ["md5", "sha1", "sha256", "sha512"];
    const inputs = ["Hello World", "", "abc", "The quick brown fox jumps over the lazy dog", "café ☕ 😀", "multi\nline\ntext", "z".repeat(5000)];
    for (const input of inputs) {
      const want = [nodeHash("md5", input), nodeHash("sha1", input), nodeHash("sha256", input), nodeHash("sha512", input)];
      const got: Record<string, string[]> = {};
      for (const side of ["legacy", "react"] as const) {
        const d = side === "legacy" ? legacySide("security/hash-generator.html", withSubtle) : reactSide(HashGenerator);
        // Let the on-load hash of the default text finish first: the old
        // script has no cancellation, so a late result could overwrite.
        await waitFor(() => expect(d.read("sha512")).toBe(nodeHash("sha512", "Hello World")));
        runSteps(d, [set("t", input)], side);
        await waitFor(() => expect(ids.map((i) => d.read(i))).toEqual(want));
        got[side] = ids.map((i) => d.read(i));
        d.close();
      }
      expect(got.react, JSON.stringify(input.slice(0, 30))).toEqual(got.legacy);
    }
  });
});

/* ------------------------------------------------------------- JWT decoder */

describe("jwt decoder", () => {
  const tok = (head: string, pay: string, sig = "c2lnbmF0dXJl") => `${b64url(head)}.${b64url(pay)}.${sig}`;
  const H = JSON.stringify({ alg: "HS256", typ: "JWT" });
  const SAMPLE =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";
  // A payload whose standard Base64 contains "+" and "/" (and so its base64url "-" and "_").
  const plusSlash = JSON.stringify({ d: "ûÿþ>?" });

  it("matches security/jwt-decoder.html", () => {
    const tokens: [string, string][] = [
      ["sample", SAMPLE],
      ["empty", ""],
      ["whitespace", "   \n "],
      ["two parts", "abc.def"],
      ["four parts", "a.b.c.d"],
      ["one part", "eyJhbGciOiJIUzI1NiJ9"],
      ["expired exp + iat + sub + iss", tok(H, JSON.stringify({ exp: 1000000000, iat: 999990000, sub: "user-1", iss: "https://issuer.example" }))],
      ["array sub", tok(H, JSON.stringify({ sub: [1, 2] }))],
      ["unicode payload", tok(JSON.stringify({ alg: "RS256" }), JSON.stringify({ name: "José 日本 😀", sub: "ü" }))],
      ["base64url - and _", tok(H, plusSlash)],
      ["standard base64 + and /", `${b64url(H)}.${Buffer.from(plusSlash).toString("base64")}.sig`],
      ["padded parts", `${Buffer.from(H).toString("base64")}.${Buffer.from('{"a":1}').toString("base64")}.x`],
      ["leading/trailing whitespace", "  " + tok(H, '{"sub":"t"}') + "\n"],
      ["bad base64", "!!!.e30.sig"],
      ["empty header", ".e30.sig"],
      ["empty payload", `${b64url(H)}..sig`],
      ["invalid JSON header", tok("{not json", "{}")],
      ["invalid JSON payload", tok(H, '{"a":')],
      ["no alg", tok('{"typ":"JWT"}', "{}")],
      ["empty signature", tok(H, '{"sub":"s"}', "")],
      ["non-UTF-8 bytes", `${b64url(H)}.${Buffer.from([0xff, 0xfe]).toString("base64url")}.x`],
    ];
    expectValueParity({
      legacy: "security/jwt-decoder.html",
      Component: JwtDecoder,
      outputs: ["status", "head", "pay", "sig", "info"],
      cases: tokens.map(([name, t]) => ({ name, steps: [set("jwt", t)] })),
    });
  });

  it("shows NumericDate 0 and explains non-object parts", () => {
    // Fixed: the old page dropped iat/exp of 0 (falsy) and reported a null
    // payload as "Invalid JSON ... Cannot read properties of null".
    const d = reactSide(JwtDecoder);
    d.set("jwt", tok(H, JSON.stringify({ sub: 42, iss: { a: 1 }, iat: 0 })));
    expect(d.read("status")).toBe("Decoded successfully");
    expect(d.read("info")).toMatch(/^Issued: .+Subject: 42Issuer: \[object Object\]Algorithm: HS256$/);
    d.set("jwt", tok(H, "null"));
    expect(d.read("status")).toBe("Decoded, but the payload is not a JSON object, so this is not a valid JWT");
    d.set("jwt", tok("null", '{"sub":"x"}'));
    expect(d.read("status")).toBe("Decoded, but the header is not a JSON object, so this is not a valid JWT");
    d.set("jwt", tok(H, "123"));
    expect(d.read("status")).toBe("Decoded, but the payload is not a JSON object, so this is not a valid JWT");
    // "(not expired)" rather than the old "(valid)", which read like a verified signature.
    d.set("jwt", tok(H, JSON.stringify({ exp: 4102444800, sub: "abc" })));
    expect(d.read("info")).toMatch(/^Expires: .+ \(not expired\)Subject: abcAlgorithm: HS256$/);
    d.set("jwt", tok(H, '{"exp":0}'));
    expect(d.read("info")).toMatch(/^Expires: .+\(expired\)/);
    d.close();
  });

  it("shows claim values as text, never markup", () => {
    // The old page put sub/iss into innerHTML; the port renders them as text.
    const d = reactSide(JwtDecoder);
    d.set("jwt", tok(H, JSON.stringify({ sub: "<img src=x onerror=alert(1)>" })));
    expect(d.read("info")).toContain("Subject: <img src=x onerror=alert(1)>");
    d.close();
  });

  it("helpers", () => {
    expect(b64urlDecode("eyJhIjoxfQ")).toBe('{"a":1}');
    expect(b64urlDecode("!!")).toBeNull();
    const r = decodeJwt(tok(H, '{"exp":100}'), 200000);
    expect(r.info[0]).toMatchObject({ label: "Expires", expired: true });
    expect(decodeJwt(tok(H, '{"exp":100}'), 50000).info[0].expired).toBe(false);
  });
});

/* ------------------------------------------------------ Password generator */

describe("password generator", () => {
  const FLAGS = ["upper", "lower", "num", "sym", "amb", "similar"] as const;
  const DEFAULT: Record<string, boolean> = { upper: true, lower: true, num: true, sym: true, amb: false, similar: false };

  it("matches security/password-generator.html", () => {
    // Values of the password differ run to run; compare the deterministic
    // outputs (length label, strength label and meter) and check the password
    // itself on both sides: length, character set and no repeats when asked.
    const lengths = ["4", "16", "64", "33", "100", "2", ""];
    const cases: Case[] = [];
    const meta = new Map<Case, Record<string, boolean>>();
    for (let mask = 0; mask < 64; mask++) {
      // No character type ticked differs from the old page by design (tested below).
      if ((mask & 15) === 0) continue;
      // "No repeated chars" differs from the old page by design (tested below).
      if (mask & 32) continue;
      const want: Record<string, boolean> = {};
      const steps: Step[] = [set("len", lengths[mask % lengths.length])];
      FLAGS.forEach((f, i) => {
        want[f] = !!(mask & (1 << i));
        if (want[f] !== DEFAULT[f]) steps.push(click("#" + f));
      });
      const c = { name: `len ${lengths[mask % lengths.length]} ${JSON.stringify(want)}`, steps };
      meta.set(c, want);
      cases.push(c);
    }
    const regen: Case = { name: "generate button", steps: [set("len", "12"), click("#gen"), click("#gen")] };
    meta.set(regen, DEFAULT);
    cases.push(regen);

    expectValueParity({
      legacy: "security/password-generator.html",
      Component: PasswordGenerator,
      outputs: ["len", "lenV", "strengthLbl", "strength@width"],
      cases,
      random: {
        outputs: ["out", "len"],
        check: ([out, len], c) => {
          const f = meta.get(c)!;
          const pool = passwordPool({ length: 0, upper: f.upper, lower: f.lower, num: f.num, sym: f.sym, amb: f.amb, similar: f.similar });
          expect(out.length).toBe(+len);
          for (const ch of out) expect(pool).toContain(ch);
          if (f.similar && pool.length >= 4 * +len) expect(new Set(out).size).toBe(out.length);
        },
      },
    });
  });

  it("no repeated chars: always distinct, entropy without replacement, notice when impossible", () => {
    // Fixed: the old page retried and then silently fell back to a password
    // with repeats, and showed entropy as if characters could repeat.
    const OUT = ["out", "strengthLbl"];
    const digits = [click("#upper"), click("#lower"), click("#sym"), click("#similar")];
    const ok = reactOnly(PasswordGenerator, [set("len", "10"), ...digits], OUT);
    expect(new Set(ok.values[0]).size).toBe(10);
    // log2(10!) = 21.79 bits.
    expect(ok.values[1]).toBe("Very weak | 22 bits of entropy");
    const bad = reactOnly(PasswordGenerator, [set("len", "16"), ...digits], OUT);
    expect(bad.values[0]).toBe("");
    expect(bad.notice).toContain("at most 10 characters");
    expect(bad.disabled).toBe(true);
  });

  it("with no character type, asks for one and keeps the length label updating", () => {
    // Deliberate change: the old page froze the length label and meter and wrote a message into the output.
    const OUT = ["out", "lenV", "strengthLbl", "strength@width"];
    const none = [set("len", "30"), click("#upper"), click("#lower"), click("#num"), click("#sym"), set("len", "50")];
    expect(reactOnly(PasswordGenerator, none, OUT)).toEqual({ values: ["", "50", "", ""], notice: "Select at least one character type.", disabled: true });
    const back = reactOnly(PasswordGenerator, [...none, click("#num")], OUT);
    expect(back.notice).toBeNull();
    expect(back.disabled).toBe(false);
    expect(back.values[0]).toMatch(/^\d{50}$/);
    expect(back.values[1]).toBe("50");
    expect(back.values[2]).toMatch(/bits of entropy$/);
  });

  it("generator helper with a fixed random source", () => {
    const o = { length: 5, upper: true, lower: false, num: false, sym: false, amb: false, similar: false };
    const seq = (n: number) => Array.from({ length: n }, (_, i) => i);
    expect(generatePassword(o, seq)!.pw).toBe("ABCDE");
    // Fixed: with "no repeats" the old page retried and then fell back to a
    // draw that could repeat. Now a partial Fisher-Yates shuffle: always
    // distinct, even when every random value is the same.
    expect(generatePassword({ ...o, similar: true }, (n) => new Array(n).fill(0))!.pw).toBe("ABCDE");
    expect(generatePassword({ ...o, similar: true }, (n) => Array.from({ length: n }, (_, i) => i % 2))!.pw).toBe("ACBED");
    // A pool smaller than the length cannot avoid repeats: no password.
    expect(generatePassword({ ...o, length: 27, similar: true })).toBeNull();
    expect(generatePassword({ ...o, upper: false })).toBeNull();
    expect(passwordPool({ ...o, num: true, amb: true })).toBe("ABCDEFGHJKLMNPQRSTUVWXYZ23456789");
    expect(generatedStrength("x".repeat(16), 94).label).toBe("Strong");
    expect(generatedStrength("x".repeat(4), 10).label).toBe("Very weak");
  });
});

/* ------------------------------------------------------- Password strength */

describe("password strength", () => {
  it("matches security/password-strength.html", () => {
    const pws = [
      "",
      "a",
      "aaa",
      "password",
      "PASSWORD",
      "123456",
      "Password1",
      "P@ssw0rd!",
      "Tr0ub4dor&3",
      "correct horse battery staple",
      "aaaaaaaaaaaaaaaaaaaaaaaa",
      "   ",
      "pässwörd😀",
      "Ab1!".repeat(25),
      "Zx9#".repeat(80), // 2^entropy overflows to Infinity
    ];
    // Lengths 1..24 of two character mixes walk through every crack-time unit.
    for (let n = 1; n <= 24; n++) pws.push("a1B2c3D4e5F6g7H8i9J0k1L2".slice(0, n), "abcdefghijklmnopqrstuvwx".slice(0, n));
    expectValueParity({
      legacy: "security/password-strength.html",
      Component: PasswordStrength,
      outputs: ["m@width", "lbl", "len", "entropy", "pool", "time", "tips"],
      cases: pws.map((p) => ({ name: JSON.stringify(p), steps: [set("pw", p)] })),
    });
  });
});

/* ----------------------------------------------------------- PIN generator */

const OLD_WEAK = ["0000", "1111", "2222", "3333", "4444", "5555", "6666", "7777", "8888", "9999", "1234", "4321", "1212", "1004", "2000", "6969", "1313", "2001", "1010", "0001"];

describe("pin generator", () => {
  it("matches security/pin-generator.html", () => {
    // PIN values are random. Checked on both sides: number of lines, digits
    // only, the chosen length, and no weak pattern when that box is ticked.
    const cases: Case[] = [];
    for (const len of ["4", "6", "8", "10", "12"])
      for (const count of ["1", "5", "100", "1000"])
        for (const avoid of [true, false]) cases.push({ name: `len ${len} count ${count} avoid ${avoid}`, steps: [set("len", len), set("count", count), ...(avoid ? [] : [click("#avoidWeak")])] });
    cases.push({ name: "generate button", steps: [set("len", "4"), set("count", "20"), click("#gen")] });
    expectValueParity({
      legacy: "security/pin-generator.html",
      Component: PinGenerator,
      outputs: ["len", "count"],
      cases,
      random: {
        outputs: ["out", "len", "count"],
        check: ([out, len, count], c) => {
          const n = +count > 0 ? Math.ceil(+count) : 0;
          const avoid = !c.steps.some((s) => "click" in s && s.click === "#avoidWeak");
          const ls = lines(out);
          expect(ls.length).toBe(n);
          for (const l of ls) {
            expect(l).toMatch(new RegExp(`^\\d{${len}}$`));
            // Both sides avoid the old page's weak list; the new list is
            // stricter (runs and repeated blocks, tested in "pin helpers").
            if (avoid) expect(OLD_WEAK.includes(l) || /^(\d)\1+$/.test(l)).toBe(false);
          }
        },
      },
    });
  });

  it("rejects counts that are not whole numbers from 1 to 1,000", () => {
    // Deliberate change: the old page accepted fractional and negative counts.
    const ASK = "How many PINs? Enter a whole number of 1 or more.";
    for (const count of ["0", "", "2.5", "-1"]) {
      const r = reactOnly(PinGenerator, [set("len", "4"), set("count", "3"), set("count", count)]);
      expect(r.notice, count).toBe(ASK);
      expect(r.disabled, count).toBe(true);
      // The last valid output stays.
      expect(lines(r.values[0]).length, count).toBe(3);
    }
    expect(reactOnly(PinGenerator, [set("count", "1001")]).notice).toBe("You can generate up to 1,000 PINs at a time.");
    const ok = reactOnly(PinGenerator, [set("count", "7")]);
    expect(ok.notice).toBeNull();
    expect(ok.disabled).toBe(false);
  });

  it("pin helpers", () => {
    for (const p of ["0000", "1234", "6969", "0001", "999999", "11"]) expect(isWeakPin(p)).toBe(true);
    // Fixed: runs (123456, 9876) and repeated blocks (1212, 123123) of any
    // length are weak too; the old list only knew a few 4-digit PINs.
    for (const p of ["123456", "9876", "123123", "121212", "4567"]) expect(isWeakPin(p)).toBe(true);
    for (const p of ["1235", "0002", "1123", "8341", "135790"]) expect(isWeakPin(p)).toBe(false);
    const seq = [1, 1, 1, 1, 11, 22, 33, 45];
    let i = 0;
    expect(generatePin(4, true, () => seq[i++])).toBe("1235");
    i = 0;
    expect(generatePin(4, false, () => seq[i++])).toBe("1111");
  });
});

/* ----------------------------------------------------------- Random string */

describe("random string", () => {
  it("matches security/random-string.html", () => {
    // Strings are random. Checked on both sides: number of lines, length and
    // character set, including the old script's quirks (see below).
    type Want = { L: number; N: number; pool: string; tail?: string };
    const cases: Case[] = [];
    const meta = new Map<Case, Want>();
    const add = (name: string, steps: Step[], want: Want) => {
      const c = { name, steps };
      meta.set(c, want);
      cases.push(c);
    };
    // "urlsafe" is new (the old page had no URL-safe set; tested below).
    for (const cs of Object.keys(STRING_SETS).filter((k) => k !== "urlsafe"))
      for (const [len, count] of [["1", "1"], ["32", "3"], ["100", "1"], ["10000", "1"]])
        add(`${cs} ${len}x${count}`, [set("len", len), set("count", count), set("charset", cs)], { L: +len, N: +count, pool: STRING_SETS[cs] });
    add("custom set", [set("len", "20"), set("count", "4"), set("charset", "custom"), set("custom", "xyz!")], { L: 20, N: 4, pool: "xyz!" });
    // An empty custom set keeps the previous output (made with the default custom set).
    add("empty custom keeps output", [set("len", "8"), set("count", "2"), set("charset", "custom"), set("custom", "")], { L: 8, N: 2, pool: "abcdef0123456789" });
    // A negative length (old script threw) and too many characters both keep the previous output.
    add("negative length keeps output", [set("count", "2"), set("charset", "hex"), set("len", "5"), set("len", "-1")], { L: 5, N: 2, pool: STRING_SETS.hex });
    add("too many characters keeps output", [set("charset", "num"), set("count", "1"), set("len", "1024"), set("count", "100")], { L: 1024, N: 1, pool: STRING_SETS.num });

    expectValueParity({
      legacy: "security/random-string.html",
      Component: RandomString,
      outputs: ["customWrap@class", "charset"],
      cases,
      random: {
        outputs: ["out"],
        check: ([out], c) => {
          const w = meta.get(c)!;
          const ls = w.L === 0 && w.N > 0 ? out.split("\n") : lines(out);
          expect(ls.length).toBe(w.N);
          for (let l of ls) {
            if (w.tail) {
              expect(l.endsWith(w.tail)).toBe(true);
              l = l.slice(0, -w.tail.length);
            }
            expect(l.length).toBe(w.L);
            for (const ch of l) expect(w.pool).toContain(ch);
          }
        },
      },
    });
  });

  it("rejects invalid sizes with a notice and keeps the last output", () => {
    // Deliberate change: the old page appended "undefined" for fractional lengths and threw on others.
    const base = [set("charset", "upper"), set("len", "6"), set("count", "2")];
    const LEN = "Length must be a whole number of 1 or more.";
    const cases: [Step[], string][] = [
      [[set("len", "2.5")], LEN],
      [[set("len", "0")], LEN],
      [[set("len", "-1")], LEN],
      [[set("len", "")], LEN],
      [[set("count", "1.5")], "How many strings? Enter a whole number of 1 or more."],
      [[set("count", "0")], "How many strings? Enter a whole number of 1 or more."],
      [[set("count", "1001")], "You can generate up to 1,000 strings at a time."],
      [[set("len", "10001"), set("count", "1")], "That is 10,001 characters in total. The limit is 10,000, so lower the length or quantity."],
      [[set("len", "5001")], "That is 10,002 characters in total. The limit is 10,000, so lower the length or quantity."],
      [[set("charset", "custom"), set("custom", "")], "Enter at least one character for the custom set."],
    ];
    for (const [steps, msg] of cases) {
      const r = reactOnly(RandomString, [...base, ...steps]);
      expect(r.notice, msg).toBe(msg);
      expect(r.disabled, msg).toBe(true);
      // The last valid output stays (the custom case regenerates once with the default custom set).
      expect(r.values[0], msg).toMatch(/^\S{6}\n\S{6}$/);
    }
    const ok = reactOnly(RandomString, [...base, set("len", "10"), set("count", "1000")]);
    expect(ok.notice).toBeNull();
    expect(lines(ok.values[0]).length).toBe(1000);
  });

  it("URL-safe set and multi-code-point custom characters", () => {
    expect(STRING_SETS.urlsafe).toMatch(/^[A-Za-z0-9_-]{64}$/);
    expect(new Set(STRING_SETS.urlsafe).size).toBe(64);
    // Fixed: the old script indexed UTF-16 code units, splitting emoji.
    const out = generateStrings(12, 1, "\u{1F600}e\u0301", (n) => Array.from({ length: n }, (_, i) => i));
    expect(out).toBe("\u{1F600}e\u0301".repeat(6));
  });

  it("generateStrings with a fixed random source", () => {
    expect(generateStrings(3, 2, "ab", (n) => Array.from({ length: n }, (_, i) => i))).toBe("aba\nbab");
    expect(() => generateStrings(-1, 1, "ab")).toThrow();
  });
});

/* ---------------------------------------------------------- UUID generator */

describe("uuid generator", () => {
  const RE: Record<string, RegExp> = {
    standard: /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
    upper: /^[0-9A-F]{8}-[0-9A-F]{4}-4[0-9A-F]{3}-[89AB][0-9A-F]{3}-[0-9A-F]{12}$/,
    braces: /^\{[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\}$/,
    nohyphen: /^[0-9a-f]{12}4[0-9a-f]{3}[89ab][0-9a-f]{15}$/,
  };

  it("matches security/uuid-generator.html", () => {
    // UUIDs are random. Checked on both sides: count and v4 format per style.
    const cases: Case[] = [];
    for (const fmt of Object.keys(RE))
      for (const [count, n] of [["1", 1], ["5", 5], ["500", 500]] as const)
        cases.push({ name: `${fmt} ${count} -> ${n}`, steps: [set("count", count), set("fmt", fmt)] });
    cases.push({ name: "generate button", steps: [set("count", "3"), set("fmt", "upper"), click("#gen")] });
    expectValueParity({
      legacy: "security/uuid-generator.html",
      Component: UuidGenerator,
      outputs: ["count", "fmt"],
      cases,
      random: {
        outputs: ["out", "fmt"],
        check: ([out, fmt], c) => {
          const n = +c.name!.split("-> ")[1] || (c.name === "generate button" ? 3 : 0);
          const ls = lines(out);
          expect(ls.length).toBe(n);
          for (const l of ls) expect(l).toMatch(RE[fmt]);
          if (ls.length > 1) expect(new Set(ls).size).toBe(ls.length);
        },
      },
    });
  });

  it("rejects counts that are not whole numbers from 1 to 1,000", () => {
    // Deliberate change: the old page silently turned 0 or empty into 1, capped at 500 and accepted fractions.
    const ASK = "How many UUIDs? Enter a whole number of 1 or more.";
    for (const count of ["0", "", "-3", "2.5"]) {
      const r = reactOnly(UuidGenerator, [set("count", "2"), set("count", count)]);
      expect(r.notice, count).toBe(ASK);
      expect(r.disabled, count).toBe(true);
      expect(lines(r.values[0]).length, count).toBe(2);
    }
    expect(reactOnly(UuidGenerator, [set("count", "1001")]).notice).toBe("You can generate up to 1,000 UUIDs at a time.");
    const ok = reactOnly(UuidGenerator, [set("count", "1000")]);
    expect(ok.notice).toBeNull();
    expect(lines(ok.values[0]).length).toBe(1000);
  });

  it("fallback without crypto.randomUUID is still v4", () => {
    const orig = crypto.randomUUID;
    Object.defineProperty(crypto, "randomUUID", { value: undefined, configurable: true });
    try {
      for (let i = 0; i < 50; i++) expect(uuidV4()).toMatch(RE.standard);
    } finally {
      Object.defineProperty(crypto, "randomUUID", { value: orig, configurable: true });
    }
    expect(formatUuid("ab-cd", "nohyphen")).toBe("abcd");
    expect(formatUuid("ab", "braces")).toBe("{ab}");
  });
});
