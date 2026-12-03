"use client";

import { useState } from "react";
import { Select, type Option } from "@/components/controls";
import { num } from "@/lib/format";
import { Notice } from "@/components/notice";
import { sdtProblem, speedDistanceTime, type SdtMode } from "@/formulas/units";

const MODES: [SdtMode, string][] = [
  ["speed", "Find Speed"],
  ["distance", "Find Distance"],
  ["time", "Find Time"],
];

function Row({
  id,
  label,
  value,
  onChange,
  unitId,
  unit,
  onUnit,
  units,
  dimmed,
  min,
}: {
  id: SdtMode;
  label: string;
  value: string;
  onChange: (v: string) => void;
  unitId: string;
  unit: string;
  onUnit: (v: string) => void;
  units: Option[];
  dimmed: boolean;
  min?: number;
}) {
  return (
    <div id={"row-" + id} className="form-group" style={{ opacity: dimmed ? 0.7 : 1 }}>
      <label className="form-label" htmlFor={id}>
        {label}
      </label>
      <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 8 }}>
        <div className="input-wrap">
          <input type="number" id={id} value={value} min={min} step="any" onChange={(e) => onChange(e.target.value)} />
        </div>
        <Select id={unitId} value={unit} onChange={onUnit} options={units} ariaLabel={label + " unit"} searchable={false} />
      </div>
    </div>
  );
}

export default function Calculator() {
  const [mode, setMode] = useState<SdtMode>("speed");
  const [distance, setDistance] = useState("100");
  const [dUnit, setDUnit] = useState("km");
  const [time, setTime] = useState("2");
  const [tUnit, setTUnit] = useState("h");
  const [speed, setSpeed] = useState("0");
  const [sUnit, setSUnit] = useState("kmh");

  const r = speedDistanceTime(mode, num(distance), dUnit, num(time), tUnit, num(speed), sUnit);
  const problem = sdtProblem(mode, num(distance), num(time), num(speed));

  return (
    <>
      <div className="tool-actions">
        {MODES.map(([m, label]) => (
          <button key={m} type="button" className={"tool-action-btn" + (m === mode ? " active" : "")} data-c={m} onClick={() => setMode(m)}>
            {label}
          </button>
        ))}
      </div>
      <div className="calc-form mt-3">
        <Row
          id="distance"
          label="Distance"
          value={distance}
          onChange={setDistance}
          min={0}
          unitId="dUnit"
          unit={dUnit}
          onUnit={setDUnit}
          dimmed={mode === "distance"}
          units={[
            { value: "km", label: "km" },
            { value: "mi", label: "miles" },
            { value: "m", label: "m" },
            { value: "ft", label: "ft" },
          ]}
        />
        <Row
          id="time"
          label="Time"
          value={time}
          onChange={setTime}
          min={0}
          unitId="tUnit"
          unit={tUnit}
          onUnit={setTUnit}
          dimmed={mode === "time"}
          units={[
            { value: "h", label: "hours" },
            { value: "min", label: "minutes" },
            { value: "s", label: "seconds" },
          ]}
        />
        <Row
          id="speed"
          label="Speed"
          value={speed}
          onChange={setSpeed}
          min={0}
          unitId="sUnit"
          unit={sUnit}
          onUnit={setSUnit}
          dimmed={mode === "speed"}
          units={[
            { value: "kmh", label: "km/h" },
            { value: "mph", label: "mph" },
            { value: "ms", label: "m/s" },
          ]}
        />
        {problem && (
          <Notice tone="warning" id="sdt-notice">
            {problem}
          </Notice>
        )}
      </div>
      <aside className="calc-result mt-3">
        <div className="result-summary">
          <div className="label" id="rLbl">
            {r.label}
          </div>
          <div className="value" id="rVal">
            {r.text}
          </div>
        </div>
      </aside>
    </>
  );
}
