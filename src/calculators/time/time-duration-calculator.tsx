"use client";

import { useFormat } from "@/lib/currency";
import { useState, type ReactNode } from "react";
import { ModeTabs, Select } from "@/components/controls";
import { Notice } from "@/components/notice";
import {
  dayOffsetLabel,
  decimalHours,
  durationBetween,
  formatDuration,
  formatTime12,
  formatTime24,
  parseTime,
  readDuration,
  shiftTime,
  sumDurations,
} from "@/formulas/duration";

type Mode = "between" | "shift" | "sum";
type Row = { h: string; m: string };

const GRID = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 } as const;
const TOGGLE = { display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 14 } as const;
const MAX_ROWS = 20;

function TimeField({ id, label, value, onChange }: { id: string; label: ReactNode; value: string; onChange: (v: string) => void }) {
  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>
        {label}
      </label>
      <div className="input-wrap">
        <input type="time" id={id} value={value} step={60} onChange={(e) => onChange(e.target.value)} />
      </div>
    </div>
  );
}

function NumField({
  id,
  label,
  value,
  onChange,
  suffix,
}: {
  id: string;
  label: ReactNode;
  value: string;
  onChange: (v: string) => void;
  suffix: string;
}) {
  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>
        {label}
      </label>
      <div className="input-wrap">
        <input type="number" id={id} value={value} min={0} step={1} onChange={(e) => onChange(e.target.value)} />
        <span className="suffix">{suffix}</span>
      </div>
    </div>
  );
}

function ResultRow({ cls, label, id, children }: { cls: string; label: string; id: string; children: ReactNode }) {
  return (
    <div className={"result-row " + cls}>
      <div className="key">{label}</div>
      <div className="value" id={id}>
        {children}
      </div>
    </div>
  );
}

const OPS = [
  { value: "add", label: "Add" },
  { value: "subtract", label: "Subtract" },
];

export default function Calculator() {
  const { num: fmtInt } = useFormat();
  const [mode, setMode] = useState<Mode>("between");

  // Duration between two times.
  const [start, setStart] = useState("09:00");
  const [end, setEnd] = useState("17:30");
  const [nextDay, setNextDay] = useState(false);

  // Add or subtract a duration.
  const [base, setBase] = useState("22:15");
  const [op, setOp] = useState<"add" | "subtract">("add");
  const [addH, setAddH] = useState("3");
  const [addM, setAddM] = useState("50");

  // Add up several durations.
  const [rows, setRows] = useState<Row[]>([
    { h: "7", m: "45" },
    { h: "8", m: "30" },
    { h: "6", m: "50" },
  ]);

  /* ---- derived results ---- */
  let problem: string | null = null;
  let panel: ReactNode = null;

  if (mode === "between") {
    const s = parseTime(start);
    const e = parseTime(end);
    const r = s === null || e === null ? null : durationBetween(s, e, nextDay);
    if (s === null || e === null) problem = "Enter both a start time and an end time.";
    else if (r && !r.ok) problem = r.problem;
    const mins = r && r.ok ? r.minutes : null;
    panel = (
      <>
        <div className="result-summary">
          <div className="label">Duration</div>
          <div className="value" id="dur-value">
            {mins === null ? "-" : formatDuration(mins)}
          </div>
        </div>
        <div className="result-breakdown">
          <ResultRow cls="principal" label="Decimal hours" id="dec-value">
            {mins === null ? "-" : decimalHours(mins).toFixed(2)}
          </ResultRow>
          <ResultRow cls="interest" label="Total minutes" id="mins-value">
            {mins === null ? "-" : fmtInt(mins)}
          </ResultRow>
        </div>
      </>
    );
  } else if (mode === "shift") {
    const t = parseTime(base);
    const d = readDuration(addH, addM);
    if (t === null) problem = "Enter a start time.";
    else if (!d.ok) problem = d.problem;
    const r = t !== null && d.ok ? shiftTime(t, d.minutes, op) : null;
    panel = (
      <>
        <div className="result-summary">
          <div className="label">Resulting time</div>
          <div className="value" id="shift-value">
            {r ? formatTime24(r.time) : "-"}
          </div>
        </div>
        <div className="result-breakdown">
          <ResultRow cls="principal" label="12-hour clock" id="shift12-value">
            {r ? formatTime12(r.time) : "-"}
          </ResultRow>
          <ResultRow cls="interest" label="Day" id="day-value">
            {r ? dayOffsetLabel(r.dayOffset) || "same day" : "-"}
          </ResultRow>
          <ResultRow cls="total" label={op === "add" ? "Duration added" : "Duration subtracted"} id="amount-value">
            {d.ok ? formatDuration(d.minutes) : "-"}
          </ResultRow>
        </div>
      </>
    );
  } else {
    const read = rows.map((r) => readDuration(r.h, r.m));
    const bad = read.findIndex((r) => !r.ok);
    if (bad >= 0) problem = `Row ${bad + 1}: enter hours and minutes as whole numbers of zero or more.`;
    const total = bad >= 0 ? null : sumDurations(read.map((r) => (r.ok ? r.minutes : 0)));
    panel = (
      <>
        <div className="result-summary">
          <div className="label">Total time</div>
          <div className="value" id="sum-value">
            {total === null ? "-" : formatDuration(total)}
          </div>
        </div>
        <div className="result-breakdown">
          <ResultRow cls="principal" label="Decimal hours" id="sum-dec-value">
            {total === null ? "-" : decimalHours(total).toFixed(2)}
          </ResultRow>
          <ResultRow cls="interest" label="Total minutes" id="sum-mins-value">
            {total === null ? "-" : fmtInt(total)}
          </ResultRow>
          <ResultRow cls="total" label="Entries" id="sum-count">
            {rows.length}
          </ResultRow>
        </div>
      </>
    );
  }

  const setRow = (i: number, patch: Partial<Row>) => setRows((rs) => rs.map((r, j) => (j === i ? { ...r, ...patch } : r)));

  return (
    <div className="calc-layout">
      <div className="calc-form">
        <ModeTabs<Mode>
          ariaLabel="Calculation"
          value={mode}
          onChange={setMode}
          modes={[
            { value: "between", label: "Between two times" },
            { value: "shift", label: "Add or subtract" },
            { value: "sum", label: "Add up times" },
          ]}
        />

        {mode === "between" && (
          <>
            <div style={GRID}>
              <TimeField id="start" label="Start time" value={start} onChange={setStart} />
              <TimeField id="end" label="End time" value={end} onChange={setEnd} />
            </div>
            <label style={TOGGLE}>
              <input type="checkbox" id="next-day" checked={nextDay} onChange={(e) => setNextDay(e.target.checked)} /> Ends the next day (runs past
              midnight)
            </label>
          </>
        )}

        {mode === "shift" && (
          <>
            <div style={GRID}>
              <TimeField id="base" label="Start time" value={base} onChange={setBase} />
              <div className="form-group">
                <label className="form-label" htmlFor="op">
                  Add or subtract
                </label>
                <Select id="op" value={op} onChange={(v) => setOp(v as "add" | "subtract")} options={OPS} ariaLabel="Add or subtract" searchable={false} />
              </div>
            </div>
            <div style={GRID}>
              <NumField id="add-h" label="Hours" value={addH} onChange={setAddH} suffix="h" />
              <NumField id="add-m" label="Minutes" value={addM} onChange={setAddM} suffix="min" />
            </div>
          </>
        )}

        {mode === "sum" && (
          <>
            {rows.map((r, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 10, alignItems: "end" }}>
                <NumField id={`row-h-${i}`} label={`Entry ${i + 1}: hours`} value={r.h} onChange={(v) => setRow(i, { h: v })} suffix="h" />
                <NumField id={`row-m-${i}`} label="Minutes" value={r.m} onChange={(v) => setRow(i, { m: v })} suffix="min" />
                <div className="form-group">
                  <button
                    type="button"
                    className="tool-action-btn"
                    id={`remove-${i}`}
                    aria-label={`Remove entry ${i + 1}`}
                    disabled={rows.length <= 1}
                    onClick={() => setRows((rs) => rs.filter((_, j) => j !== i))}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              className="tool-action-btn"
              id="add-row"
              disabled={rows.length >= MAX_ROWS}
              onClick={() => setRows((rs) => [...rs, { h: "0", m: "0" }])}
            >
              + Add entry
            </button>
          </>
        )}

        {problem && (
          <Notice tone="warning" id="problem">
            {problem}
          </Notice>
        )}
      </div>

      <aside className="calc-result">{panel}</aside>
    </div>
  );
}
