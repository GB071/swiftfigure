"use client";

import { useEffect, useState } from "react";
import { Select } from "@/components/controls";
import { Notice } from "@/components/notice";
import { DateInput } from "@/components/date-input";
import { useFormat } from "@/lib/currency";
import { CONVERTER_ZONES, PICKER_ZONES, clockHHMM, convertZonedInfo, isValidZone, nowInZone, zoneCity, zoneLabel, type WallKind } from "@/formulas/time";
import { ArrowLeftRight } from "lucide-react";

const BASE_OPTIONS = PICKER_ZONES.map((z) => ({ value: z, label: zoneLabel(z) }));
const FIELD = { textAlign: "left", padding: 14, fontSize: 16 } as const;

export default function Calculator() {
  const { dateLocale } = useFormat();
  const [tz1, setTz1] = useState("UTC");
  const [tz2, setTz2] = useState("Europe/London");
  const [dt1, setDt1] = useState("");
  // Kept, not derived: an empty date leaves the last result (old behaviour).
  // The inputs, not the text, so the result is shown in the visitor's locale once known.
  const [conv, setConv] = useState<{ v: string; a: string; b: string } | null>(null);
  const dt2 = conv ? convertZonedInfo(conv.v, conv.a, conv.b, dateLocale).text : "";
  // Whether the entered wall time was skipped or repeated by a clock change.
  const [kind, setKind] = useState<WallKind>("ok");
  // Clock time; null until mounted so pre-rendered markup has no clock.
  const [now, setNow] = useState<number | null>(null);
  // The picker list, plus the visitor's own zone when it is not in it.
  const [options, setOptions] = useState(BASE_OPTIONS);

  const calc = (v: string, a: string, b: string) => {
    if (!v) return;
    const r = convertZonedInfo(v, a, b);
    setConv({ v, a, b });
    setKind(r.kind);
  };
  const setToNow = (a: string, b: string) => {
    const s = nowInZone(new Date(), a);
    setDt1(s);
    calc(s, a, b);
  };

  useEffect(() => {
    // Start from the visitor's own zone. One outside the picker list is added
    // to it (the old page left the select empty and threw a RangeError); an
    // unusable zone name falls back to UTC.
    const local = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    const a = isValidZone(local) ? local : "UTC";
    /* eslint-disable react-hooks/set-state-in-effect -- defaults depend on the visitor's zone and clock */
    if (!PICKER_ZONES.includes(a)) setOptions([{ value: a, label: zoneLabel(a) + " - your zone" }, ...BASE_OPTIONS]);
    setTz1(a);
    // Default target: London, or New York for visitors already in London.
    setToNow(a, a === "Europe/London" ? "America/New_York" : "Europe/London");
    setNow(Date.now());
    /* eslint-enable react-hooks/set-state-in-effect */
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const clockDate = now == null ? null : new Date(now);

  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, alignItems: "end" }}>
        <div>
          <label className="form-label" htmlFor="tz1">
            From
          </label>
          <Select
            id="tz1"
            value={tz1}
            onChange={(v) => {
              setTz1(v);
              calc(dt1, v, tz2);
            }}
            options={options}
            ariaLabel="From time zone"
          />
          <div className="mt-2">
            <DateInput
              id="dt1"
              withTime
              value={dt1}
              onChange={(v) => {
                setDt1(v);
                calc(v, tz1, tz2);
              }}
              ariaLabel="Date and time"
            />
          </div>
        </div>
        <div>
          <label className="form-label" htmlFor="tz2">
            To
          </label>
          <Select
            id="tz2"
            value={tz2}
            onChange={(v) => {
              setTz2(v);
              calc(dt1, tz1, v);
            }}
            options={options}
            ariaLabel="To time zone"
          />
          <div className="input-wrap mt-2">
            <input type="text" id="dt2" readOnly value={dt2} style={{ ...FIELD, fontWeight: 600 }} aria-label="Converted time" />
          </div>
        </div>
      </div>
      {kind === "gap" && (
        <Notice tone="info" id="dst-notice">
          That time does not exist in {tz1}: the clocks go forward past it. It is moved forward by the change, so 02:30 on a one-hour change is read as 03:30.
        </Notice>
      )}
      {kind === "ambiguous" && (
        <Notice tone="info" id="dst-notice">
          That time happens twice in {tz1} because the clocks go back. The result uses the first occurrence (before the change).
        </Notice>
      )}
      <div style={{ textAlign: "center", marginTop: 14 }}>
        <button
          type="button"
          className="btn btn-outline"
          id="swap"
          onClick={() => {
            setTz1(tz2);
            setTz2(tz1);
            calc(dt1, tz2, tz1);
          }}
        >
          <ArrowLeftRight size={16} aria-hidden="true" /> Swap
        </button>{" "}
        <button type="button" className="btn btn-outline" id="now" onClick={() => setToNow(tz1, tz2)}>
          Use current time
        </button>
      </div>

      <h2 style={{ marginTop: 40, fontSize: 18 }}>World clock (now)</h2>
      <div id="clocks" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 12 }}>
        {/* The cards are in the page HTML with "--:--" until the clock starts, so nothing shifts. */}
        {CONVERTER_ZONES.map((z) => (
            <div className="tool-stat" key={z}>
              <div style={{ fontSize: 13, color: "var(--text-muted)", textAlign: "left" }}>{zoneCity(z)}</div>
              <div className="num" style={{ fontSize: 18, textAlign: "left" }}>
                {clockDate ? clockHHMM(clockDate, z, dateLocale) : "--:--"}
              </div>
            </div>
          ))}
      </div>
    </>
  );
}
