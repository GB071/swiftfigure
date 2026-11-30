"use client";

import { useState } from "react";
import { Select } from "@/components/controls";
import { DateInput } from "@/components/date-input";
import { Notice } from "@/components/notice";
import { buildSchema, emptyForm, FIELDS, LISTS, SCHEMA_TYPES, type FieldDef, type SchemaForm, type SchemaType } from "@/formulas/schema";
import { OutputBox, TEXT_INPUT } from "./output-tools";

/** Example content so each type shows real output straight away. */
function sample(type: SchemaType): SchemaForm {
  const f = emptyForm(type);
  const set = (o: Record<string, string>) => Object.assign(f.fields, o);
  switch (type) {
    case "Article":
      set({ headline: "How to Read a Mortgage Amortization Table", description: "What each column means and why early payments are mostly interest.", authorName: "Jane Smith", publisherName: "Example Media", datePublished: "2026-11-02", url: "https://example.com/blog/amortization-table" });
      break;
    case "FAQPage":
      f.items = [
        { a: "Do you ship internationally?", b: "Yes. We ship to the US, UK and most of Europe." },
        { a: "How long does delivery take?", b: "Most orders arrive in 3 to 5 business days." },
      ];
      break;
    case "HowTo":
      set({ name: "How to Repot a Houseplant", totalTime: "20" });
      f.items = [
        { a: "Water the plant", b: "Water a day before so the root ball slides out easily." },
        { a: "Move it to the new pot", b: "Set it at the same depth and fill around it with fresh compost." },
      ];
      break;
    case "Product":
      set({ name: "Trail Running Shoe", brand: "Example Outdoors", sku: "TRS-200", price: "89.99", offerUrl: "https://example.com/shoes/trs-200" });
      break;
    case "LocalBusiness":
      set({ subtype: "CafeOrCoffeeShop", name: "Corner Coffee", telephone: "+1-555-0100", street: "12 High Street", locality: "Springfield", region: "IL", postalCode: "62701", country: "US", hours: "Mo-Fr 07:00-18:00\nSa,Su 08:00-16:00" });
      break;
    case "Organization":
      set({ name: "Example Media", url: "https://example.com", logo: "https://example.com/logo.png" });
      break;
    case "BreadcrumbList":
      f.items = [
        { a: "Home", b: "https://example.com/" },
        { a: "Blog", b: "https://example.com/blog/" },
        { a: "Amortization tables", b: "" },
      ];
      break;
    case "Event":
      set({ name: "Spring Book Fair", startDate: "2027-04-10T10:00", endDate: "2027-04-10T17:00", venue: "City Library", locality: "Springfield", country: "US" });
      break;
    case "Person":
      set({ name: "Jane Smith", jobTitle: "Editor", worksFor: "Example Media", url: "https://example.com/about/jane" });
      break;
  }
  return f;
}

const textArea = (kind: FieldDef["kind"]) => kind === "textarea" || kind === "urls" || kind === "lines";

export default function Calculator() {
  const [type, setType] = useState<SchemaType>("Article");
  const [forms, setForms] = useState<Partial<Record<SchemaType, SchemaForm>>>(() => ({ Article: sample("Article") }));
  const form = forms[type] ?? sample(type);
  const list = LISTS[type];
  const r = buildSchema(type, form);
  const blocked = r.errors.length > 0;

  const setForm = (next: SchemaForm) => setForms((fs) => ({ ...fs, [type]: next }));
  const setField = (k: string, v: string) => setForm({ ...form, fields: { ...form.fields, [k]: v } });
  const setItem = (i: number, k: "a" | "b", v: string) => setForm({ ...form, items: form.items.map((p, j) => (j === i ? { ...p, [k]: v } : p)) });

  const field = (d: FieldDef) => {
    const id = "f-" + d.key;
    const v = form.fields[d.key] ?? "";
    let control;
    if (d.kind === "select") control = <Select id={id} value={v} options={d.options ?? []} searchable={(d.options?.length ?? 0) > 8} onChange={(x) => setField(d.key, x)} ariaLabel={d.label} />;
    else if (d.kind === "date" || d.kind === "datetime") control = <DateInput id={id} value={v} withTime={d.kind === "datetime"} onChange={(x) => setField(d.key, x)} ariaLabel={d.label} />;
    else if (textArea(d.kind))
      control = <textarea id={id} className="tool-textarea" style={{ minHeight: 84 }} spellCheck={d.kind === "textarea"} placeholder={d.placeholder} value={v} onChange={(e) => setField(d.key, e.target.value)} />;
    else
      control = (
        <div className="input-wrap">
          <input type="text" inputMode={d.kind === "number" ? "decimal" : d.kind === "url" ? "url" : undefined} id={id} placeholder={d.placeholder ?? (d.kind === "url" ? "https://" : "")} value={v} onChange={(e) => setField(d.key, e.target.value)} style={TEXT_INPUT} />
        </div>
      );
    return (
      <div className="form-group" key={d.key} style={{ margin: 0, gridColumn: textArea(d.kind) ? "1 / -1" : undefined }}>
        <label className="form-label" htmlFor={id}>
          <span>
            {d.label}
            {d.required && <span className="text-danger"> *</span>}
          </span>
        </label>
        {control}
        {d.hint && <div className="form-hint">{d.hint}</div>}
      </div>
    );
  };

  return (
    <div className="tool-grid" style={{ alignItems: "start" }}>
      <div>
        <div className="form-group">
          <label className="form-label" htmlFor="type">
            Schema type
          </label>
          <Select id="type" value={type} options={SCHEMA_TYPES} searchable={false} onChange={(v) => setType(v as SchemaType)} ariaLabel="Schema type" />
        </div>

        {FIELDS[type].length > 0 && <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>{FIELDS[type].map(field)}</div>}

        {list && (
          <div className="mt-3">
            <div className="form-label">{list.label}</div>
            {form.items.map((p, i) => (
              <div key={i} data-item={i} style={{ background: "var(--bg-soft)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: 14, marginBottom: 10 }}>
                <div className="form-group" style={{ margin: "0 0 10px" }}>
                  <label className="form-label" htmlFor={`item-a-${i}`}>
                    {list.item} {i + 1}: {list.a.label}
                  </label>
                  <div className="input-wrap">
                    <input type="text" id={`item-a-${i}`} value={p.a} onChange={(e) => setItem(i, "a", e.target.value)} style={TEXT_INPUT} />
                  </div>
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label" htmlFor={`item-b-${i}`}>
                    {list.b.label}
                    {list.bOptional ? " (optional on the last level)" : ""}
                  </label>
                  {list.b.kind === "textarea" ? (
                    <textarea id={`item-b-${i}`} className="tool-textarea" style={{ minHeight: 70 }} value={p.b} onChange={(e) => setItem(i, "b", e.target.value)} />
                  ) : (
                    <div className="input-wrap">
                      <input type="text" id={`item-b-${i}`} placeholder={list.b.kind === "url" ? "https://" : ""} value={p.b} onChange={(e) => setItem(i, "b", e.target.value)} style={TEXT_INPUT} />
                    </div>
                  )}
                </div>
                {form.items.length > 1 && (
                  <button type="button" className="tool-action-btn" style={{ marginTop: 10 }} data-remove={i} onClick={() => setForm({ ...form, items: form.items.filter((_, j) => j !== i) })}>
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button type="button" id="add-item" className="tool-action-btn" onClick={() => setForm({ ...form, items: [...form.items, { a: "", b: "" }] })}>
              + Add {list.item.toLowerCase()}
            </button>
          </div>
        )}

        <div className="tool-actions">
          <button type="button" id="clear" className="tool-action-btn" onClick={() => setForm(emptyForm(type))}>
            Clear this form
          </button>
          <button type="button" id="example" className="tool-action-btn" onClick={() => setForm(sample(type))}>
            Load example
          </button>
        </div>
      </div>

      <div>
        <OutputBox id="out" label="JSON-LD script" value={r.script} disabled={blocked} minHeight={420} />
        {blocked && (
          <div className="mt-2">
            <Notice tone="error" id="schemaErrors">
              <div>Fix these before copying; the values are left out until then:</div>
              <ul style={{ margin: "6px 0 0", paddingLeft: 18, wordBreak: "break-word" }}>
                {r.errors.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </Notice>
          </div>
        )}
        {r.warnings.length > 0 && (
          <div className="mt-2">
            <Notice tone="warning" id="schemaWarnings">
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {r.warnings.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </Notice>
          </div>
        )}
        {!r.script && (
          <div className="mt-2">
            <Notice id="schemaEmpty">Fill in the form to generate the markup. Empty fields are left out.</Notice>
          </div>
        )}
        <p className="text-muted mt-2" style={{ fontSize: 13 }}>
          Paste the block into the page&apos;s HTML (the head or the body both work), then check it with a structured-data testing tool before publishing.
        </p>
      </div>
    </div>
  );
}
