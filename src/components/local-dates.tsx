"use client";

// Rewrites the dates marked by markDates (src/lib/article-dates.ts) into the
// visitor's locale once it is known: "6 April 2026" reads "April 6, 2026" in
// en-US and "6. April 2026" in de-DE. The pre-rendered HTML (what search
// engines index) keeps the date as written; if this never runs, the written
// date stays, which is still correct.

import { useEffect } from "react";
import { useFormat } from "@/lib/currency";
import { formatMarkedDate } from "@/lib/article-dates";

export function LocalDates() {
  const { dateLocale } = useFormat();
  useEffect(() => {
    if (!dateLocale) return;
    for (const el of Array.from(document.querySelectorAll<HTMLTimeElement>("time[data-d][datetime]"))) {
      try {
        const text = formatMarkedDate(el.dateTime, el.dataset.d ?? "", dateLocale);
        if (text) el.textContent = text;
      } catch {
        /* unsupported locale: keep the written date */
      }
    }
  }, [dateLocale]);
  return null;
}
