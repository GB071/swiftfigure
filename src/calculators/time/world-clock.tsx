"use client";

import { useEffect, useState } from "react";
import { Select } from "@/components/controls";
import { useFormat } from "@/lib/currency";
import { PICKER_ZONES, WORLD_CLOCK_DEFAULT, clockDate, clockHHMMSS, zoneLabel } from "@/formulas/time";

const KEY = "worldclock";
const OPTIONS = PICKER_ZONES.map((z) => ({ value: z, label: zoneLabel(z) }));

function save(list: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* storage unavailable */
  }
}

/** Format, or the placeholder when the saved zone name is not valid. */
function safe(fn: () => string, fallback: string) {
  try {
    return fn();
  } catch {
    return fallback;
  }
}

export default function Calculator() {
  const { dateLocale } = useFormat();
  const [picked, setPicked] = useState<string[]>(WORLD_CLOCK_DEFAULT);
  const [addTz, setAddTz] = useState(PICKER_ZONES[0]);
  // null until mounted: the pre-rendered page shows the old placeholders.
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    let saved: unknown = null;
    try {
      saved = JSON.parse(localStorage.getItem(KEY) || "null");
    } catch {
      /* unreadable: use the default list */
    }
    /* eslint-disable react-hooks/set-state-in-effect -- saved list and clock are only available after mount */
    if (Array.isArray(saved)) setPicked(saved);
    setNow(Date.now());
    /* eslint-enable react-hooks/set-state-in-effect */
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const update = (list: string[]) => {
    setPicked(list);
    save(list);
    setNow(Date.now());
  };

  const t = now == null ? null : new Date(now);

  return (
    <>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "end", marginBottom: 20 }}>
        <div style={{ flex: 1, minWidth: 240 }}>
          <label className="form-label" htmlFor="addTz">
            Add city/zone
          </label>
          <Select id="addTz" value={addTz} onChange={setAddTz} options={OPTIONS} ariaLabel="Add city or zone" />
        </div>
        <button
          type="button"
          className="btn btn-primary"
          id="addBtn"
          onClick={() => {
            if (addTz && picked.indexOf(addTz) < 0) update([...picked, addTz]);
          }}
        >
          + Add
        </button>
      </div>
      <div id="clocks" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 14 }}>
        {picked.map((z, i) => (
          <div key={i + ":" + z} style={{ background: "var(--bg-soft)", padding: 16, borderRadius: 12, position: "relative" }}>
            <button
              type="button"
              data-rm={i}
              aria-label={"Remove " + z}
              onClick={() => update(picked.filter((_, j) => j !== i))}
              style={{ position: "absolute", top: 6, right: 8, background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: 18 }}
            >
              ×
            </button>
            <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 4 }}>{z}</div>
            <div className="ctime" data-tz={z} style={{ fontFamily: "monospace", fontSize: 28, fontWeight: 700, color: "var(--primary)", letterSpacing: -1 }}>
              {t ? safe(() => clockHHMMSS(t, z, dateLocale), "--:--:--") : "--:--:--"}
            </div>
            <div className="cdate" data-tz={z} style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>
              {t ? safe(() => clockDate(t, z, dateLocale), "--") : "--"}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
