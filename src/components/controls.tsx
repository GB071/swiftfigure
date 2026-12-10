"use client";

// Shared calculator controls. Markup and class names match the static site so
// the ported stylesheet applies unchanged.

import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { usePopover } from "./popover";
import { Check, Copy } from "lucide-react";
import { CURRENCIES, useCurrency, useFormat, type CurrencyCode } from "@/lib/currency";

/* ---------------------------------------------------------------- Select */

export type Option = { value: string; label: string; disabled?: boolean };

/**
 * Searchable dropdown (the static site's "chsel"). A hidden native <select>
 * carries the id and value so labels, forms and tests work as before.
 */
export function Select({
  id,
  value,
  onChange,
  options,
  ariaLabel,
  searchable = true,
}: {
  id?: string;
  value: string;
  onChange: (v: string) => void;
  options: Option[];
  ariaLabel?: string;
  searchable?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  const wrapRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  const q = query.trim().toLowerCase();
  const shown = options.filter((o) => !q || o.label.toLowerCase().includes(q));
  const current = options.find((o) => o.value === value);
  // A search box only helps on long lists; short ones (Yes/No, a few choices) show the options straight away.
  const showSearch = searchable && options.length > 8;

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      const t = e.target as Node;
      if (wrapRef.current && !wrapRef.current.contains(t) && !panelRef.current?.contains(t)) setOpen(false);
    };
    document.addEventListener("click", onDoc);
    const t = setTimeout(() => (searchRef.current ?? listRef.current)?.focus(), 50);
    listRef.current?.querySelector(".chsel-opt.selected")?.scrollIntoView({ block: "center" });
    return () => {
      document.removeEventListener("click", onDoc);
      clearTimeout(t);
    };
  }, [open]);

  // The open panel is rendered into document.body and placed by usePopover,
  // so nothing around the dropdown can clip it.
  usePopover(open, btnRef, panelRef, { shrink: true, deps: [shown.length] });

  useEffect(() => {
    if (active >= 0) listRef.current?.querySelectorAll(".chsel-opt")[active]?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const choose = (v: string) => {
    onChange(v);
    setOpen(false);
    setActive(-1);
  };

  const onKey = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(shown.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (active >= 0 && shown[active] && !shown[active].disabled) choose(shown[active].value);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div className="chsel" ref={wrapRef}>
      <button
        type="button"
        ref={btnRef}
        className="chsel-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={ariaLabel ? `${ariaLabel}: ${current?.label ?? ""}` : undefined}
        onClick={(e) => {
          e.stopPropagation();
          setQuery("");
          setActive(-1);
          setOpen((o) => !o);
        }}
      >
        <span className="chsel-label">{current?.label ?? ""}</span>
      </button>
      {open &&
        createPortal(
          <div ref={panelRef} className="chsel-panel open">
            {showSearch && (
              <div className="chsel-search">
                <input
                  ref={searchRef}
                  type="text"
                  placeholder="Search..."
                  autoComplete="off"
                  aria-label="Search options"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(-1);
                  }}
                  onKeyDown={onKey}
                />
              </div>
            )}
            <div className="chsel-list" role="listbox" id={listId} ref={listRef} tabIndex={-1} onKeyDown={showSearch ? undefined : onKey}>
              {shown.length ? (
                shown.map((o, i) => (
                  <div
                    key={o.value}
                    role="option"
                    aria-selected={o.value === value}
                    aria-disabled={o.disabled || undefined}
                    className={"chsel-opt" + (o.value === value ? " selected" : "") + (i === active ? " active" : "")}
                    onClick={() => !o.disabled && choose(o.value)}
                  >
                    {o.label}
                  </div>
                ))
              ) : (
                <div className="chsel-empty">No matches</div>
              )}
            </div>
          </div>,
          document.body,
        )}
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} style={{ display: "none" }} aria-hidden tabIndex={-1}>
        {options.map((o) => (
          <option key={o.value} value={o.value} disabled={o.disabled}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/* -------------------------------------------------------------- Currency */

const CURRENCY_OPTIONS: Option[] = (Object.keys(CURRENCIES) as CurrencyCode[]).map((c) => ({
  value: c,
  label: `${c} - ${CURRENCIES[c].symbol} ${CURRENCIES[c].name}`,
}));

export function CurrencyPicker() {
  const { code, setCode } = useCurrency();
  return (
    <div className="currency-picker-wrap">
      <span className="currency-label">Currency</span>
      <div>
        <Select value={code} onChange={(v) => setCode(v as CurrencyCode)} options={CURRENCY_OPTIONS} ariaLabel="Currency" />
      </div>
    </div>
  );
}

export function CurrencySymbol() {
  return <>{useCurrency().symbol}</>;
}

/** Formatted money in the visitor's currency and number format. */
export function Money({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const text = useFormat().money(value, decimals);
  // Keyed by the text, so a changed figure remounts and plays .value-anim.
  // Not on the first figure: a fade on page load repaints the result late,
  // which Chrome counted as the page's Largest Contentful Paint (tip calculator).
  const first = useRef(text);
  return (
    <span key={text} className={text !== first.current ? "value-anim" : undefined}>
      {text}
    </span>
  );
}

/* ----------------------------------------------------- Number + slider */

function paint(value: number, min: number, max: number) {
  const pct = ((Math.min(Math.max(value, min), max) - min) / (max - min)) * 100;
  return `linear-gradient(to right, var(--primary) 0%, var(--primary) ${pct}%, var(--surface-2) ${pct}%, var(--surface-2) 100%)`;
}

/**
 * A labelled number input paired with a range slider, as on every
 * calculator. `value` is the raw input string so partial typing ("1.") works.
 */
export function SliderField({
  id,
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  inputMin,
  inputMax,
  prefix,
  suffix,
  bounds,
  hint,
}: {
  id: string;
  label: ReactNode;
  value: string;
  onChange: (v: string) => void;
  min: number;
  max: number;
  step?: number;
  /** Limits on the typed number; default to the slider's. */
  inputMin?: number;
  inputMax?: number;
  /** "currency" shows the active currency symbol. */
  prefix?: "currency" | ReactNode;
  suffix?: ReactNode;
  bounds?: [ReactNode, ReactNode];
  hint?: ReactNode;
}) {
  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id} id={`${id}-label`}>
        {label}
      </label>
      <div className="input-wrap">
        {prefix != null && <span className="prefix">{prefix === "currency" ? <CurrencySymbol /> : prefix}</span>}
        <input type="number" id={id} value={value} min={inputMin ?? min} max={inputMax} step={step} onChange={(e) => onChange(e.target.value)} />
        {suffix != null && <span className="suffix">{suffix}</span>}
      </div>
      <div className="slider-wrap">
        <input
          type="range"
          className="slider"
          min={min}
          max={max}
          step={step}
          value={value === "" ? min : value}
          aria-labelledby={`${id}-label`}
          style={{ background: paint(+value || 0, min, max) }}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
      {bounds && (
        <div className="slider-bounds">
          <span>{bounds[0]}</span>
          <span>{bounds[1]}</span>
        </div>
      )}
      {hint && <div className="form-hint">{hint}</div>}
    </div>
  );
}

/* ------------------------------------------------------------ Mode tabs */

export function ModeTabs<M extends string>({
  modes,
  value,
  onChange,
  ariaLabel,
}: {
  modes: { value: M; label: ReactNode }[];
  value: M;
  onChange: (m: M) => void;
  ariaLabel: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <div className="mode-tabs" role="tablist" aria-label={ariaLabel} data-mode-tabs={value}>
      {modes.map((m, i) => (
        <button
          key={m.value}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="button"
          className="mode-tab"
          role="tab"
          data-mode={m.value}
          aria-selected={m.value === value}
          onClick={() => onChange(m.value)}
          onKeyDown={(e) => {
            if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
            e.preventDefault();
            const next = (i + (e.key === "ArrowRight" ? 1 : modes.length - 1)) % modes.length;
            refs.current[next]?.focus();
            onChange(modes[next].value);
          }}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}

/* ----------------------------------------------------------------- Copy */

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through */
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    /* unsupported */
  }
  document.body.removeChild(ta);
  return ok;
}

/** Button that copies `getText()` and flashes "Copied!" for 1.2 s. */
export function CopyButton({
  getText,
  className = "btn btn-secondary btn-sm",
  children = "Copy",
  id,
  disabled,
  style,
}: {
  getText: () => string;
  className?: string;
  children?: ReactNode;
  id?: string;
  disabled?: boolean;
  style?: CSSProperties;
}) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1200);
    return () => clearTimeout(t);
  }, [copied]);
  return (
    <button
      type="button"
      id={id}
      className={className}
      disabled={disabled}
      style={style}
      title={copied ? "Copied" : typeof children === "string" ? children : "Copy"}
      data-copied={copied || undefined}
      onClick={async () => {
        if (!disabled && (await copyText(getText()))) setCopied(true);
      }}
    >
      {copied ? <Check size={16} strokeWidth={2.4} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      <span className="copy-label">{copied ? "Copied!" : children}</span>
    </button>
  );
}

/* ---------------------------------------------------------- More options */

/**
 * Settings most visitors never change, folded away so a tool looks simple.
 * The fields stay in the page (labels, tests and shared links still reach
 * them) and keep their defaults until opened. `changed`: a value differs
 * from its default (for example from a shared link), so open the section
 * rather than hide something that affects the result.
 */
export function MoreOptions({ changed = false, children }: { changed?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(changed);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (changed) setOpen(true);
  }, [changed]);
  return (
    <details className="more-options" open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>More options</summary>
      <div className="more-options-body">{children}</div>
    </details>
  );
}
