// A short grid of labelled figures shown under a calculator's result table
// ("Taxable income $59,435.00", "Income tax on your next $1 28.1%"). Used
// instead of running the figures together in a sentence. Items with
// show: false are left out, so zero-value parts need not be listed.

import type { ReactNode } from "react";

export type Fact = { label: ReactNode; value: ReactNode; id?: string; show?: boolean };

export function Facts({ items, id }: { items: Fact[]; id?: string }) {
  const shown = items.filter((f) => f.show !== false);
  if (!shown.length) return null;
  return (
    <dl className="calc-facts" id={id}>
      {shown.map((f, i) => (
        <div key={f.id ?? i}>
          <dt>{f.label}</dt>
          <dd id={f.id}>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
