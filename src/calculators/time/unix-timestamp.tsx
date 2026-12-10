"use client";

import { useEffect, useState } from "react";
import { CopyButton, Select } from "@/components/controls";
import { DateInput } from "@/components/date-input";
import { Notice } from "@/components/notice";
import { useFormat } from "@/lib/currency";
import { localDateTime, relTime } from "@/formulas/time";

const MONO = { fontFamily: "monospace", fontSize: 13 } as const;
const UNITS = [
  { value: "s", label: "Seconds (default)" },
  { value: "ms", label: "Milliseconds" },
];

// `ms` is kept so the local time is written in the visitor's locale once known.
type FromTs = { utc: string; local: string; iso: string; rel: string; ms?: number };
const DASHES: FromTs = { utc: "-", local: "-", iso: "-", rel: "-" };

export default function Calculator() {
  const { dateLocale } = useFormat();
  const [nowTs, setNowTs] = useState<number | null>(null);
  const [ts, setTs] = useState("");
  const [unit, setUnit] = useState("s");
  const [dt, setDt] = useState("");
  const [out, setOut] = useState<FromTs>(DASHES);
  const [tsOut, setTsOut] = useState({ s: "0", ms: "0" });
  const [tsProblem, setTsProblem] = useState(false);
  const [dtProblem, setDtProblem] = useState(false);
  // Seconds selected but the value is 1e11 or more (past the year 5138):
  // almost always a millisecond timestamp, so say so.
  const looksLikeMs = unit === "s" && ts.trim() !== "" && Math.abs(+ts) >= 1e11 && !tsProblem;

  // A timestamp outside the range a date can hold (about 275,000 years
  // either side of 1970) clears the results and shows a notice. (The old
  // page showed "Invalid Date" next to stale ISO and relative values.)
  const fromTs = (v: string, u: string) => {
    if (!v) {
      setTsProblem(false);
      setOut(DASHES);
      return;
    }
    const d = new Date(u === "ms" ? +v : +v * 1000);
    if (isNaN(d.getTime())) {
      setTsProblem(true);
      setOut(DASHES);
      return;
    }
    setTsProblem(false);
    setOut({ utc: d.toUTCString(), local: d.toLocaleString(), ms: d.getTime(), iso: d.toISOString(), rel: relTime(d, Date.now()) });
  };
  // An empty or invalid date keeps the last timestamp, with a notice.
  const fromDt = (v: string) => {
    const t = v ? new Date(v).getTime() : NaN;
    if (isNaN(t)) {
      setDtProblem(true);
      return;
    }
    setDtProblem(false);
    setTsOut({ s: String(Math.floor(t / 1000)), ms: String(t) });
  };

  useEffect(() => {
    const tick = () => setNowTs(Math.floor(Date.now() / 1000));
    const v = String(Math.floor(Date.now() / 1000));
    // The visitor's local date and time (the field is local wall time).
    const d = localDateTime(new Date());
    /* eslint-disable react-hooks/set-state-in-effect -- defaults depend on the current time */
    tick();
    setTs(v);
    fromTs(v, "s");
    setDt(d);
    fromDt(d);
    /* eslint-enable react-hooks/set-state-in-effect */
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
     
  }, []);

  return (
    <>
      <p style={{ marginBottom: 16 }}>
        Now:{" "}
        <span id="nowTs" style={{ fontFamily: "monospace", fontWeight: 700, color: "var(--primary)" }}>
          {nowTs ?? ""}
        </span>
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, alignItems: "start" }}>
        <div>
          <label className="form-label" htmlFor="ts">
            Timestamp to Date
          </label>
          <div className="input-wrap">
            <input
              type="number"
              id="ts"
              placeholder="1700000000"
              value={ts}
              onChange={(e) => {
                setTs(e.target.value);
                fromTs(e.target.value, unit);
              }}
              style={{ fontFamily: "monospace", fontSize: 16, textAlign: "left", padding: 14 }}
            />
          </div>
          <div className="mt-2">
            <Select
              id="unit"
              value={unit}
              onChange={(v) => {
                setUnit(v);
                fromTs(ts, v);
              }}
              options={UNITS}
              ariaLabel="Unit"
              searchable={false}
            />
          </div>
          {tsProblem && (
            <Notice tone="warning" id="ts-notice">
              That timestamp is outside the range a date can show. Check the unit: seconds or milliseconds.
            </Notice>
          )}
          {looksLikeMs && (
            <Notice tone="info" id="ts-ms-notice">
              This looks like a timestamp in milliseconds (13 digits for today&apos;s dates). Choose Milliseconds to read it that way.
            </Notice>
          )}
          <div className="result-breakdown mt-3">
            <div className="result-row principal">
              <div className="key">UTC</div>
              <div className="value" id="utc" style={MONO}>
                {out.utc}
              </div>
            </div>
            <div className="result-row interest">
              <div className="key">Local</div>
              <div className="value" id="local" style={MONO}>
                {out.ms === undefined ? out.local : new Date(out.ms).toLocaleString(dateLocale)}
              </div>
            </div>
            <div className="result-row tax">
              <div className="key">ISO 8601</div>
              <div className="value" id="iso" style={MONO}>
                {out.iso}
              </div>
            </div>
            <div className="result-row total">
              <div className="key">Relative</div>
              <div className="value" id="rel">
                {out.rel}
              </div>
            </div>
          </div>
        </div>
        <div>
          <label className="form-label" htmlFor="dt">
            Date to Timestamp
          </label>
          <DateInput
            id="dt"
            withTime
            value={dt}
            onChange={(v) => {
              setDt(v);
              fromDt(v);
            }}
            ariaLabel="Date and time"
          />
          {dtProblem && (
            <Notice tone="warning" id="dt-notice">
              Pick a date and time to convert.
            </Notice>
          )}
          <div className="result-breakdown mt-3">
            <div className="result-row principal">
              <div className="key">Seconds</div>
              <div className="value io-block">
                <CopyButton className="copy-btn" getText={() => tsOut.s} />
                <span id="tsOutS" style={{ fontFamily: "monospace" }}>
                  {tsOut.s}
                </span>
              </div>
            </div>
            <div className="result-row interest">
              <div className="key">Milliseconds</div>
              <div className="value io-block">
                <CopyButton className="copy-btn" getText={() => tsOut.ms} />
                <span id="tsOutMs" style={{ fontFamily: "monospace" }}>
                  {tsOut.ms}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
