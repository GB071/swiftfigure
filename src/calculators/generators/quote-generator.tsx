"use client";

import { useEffect, useState } from "react";
import { CopyButton } from "@/components/controls";
import { nextQuote, quoteText } from "@/formulas/generators";
import { RefreshCw } from "lucide-react";

export default function Calculator() {
  // Picked after mount so pre-rendered markup does not depend on chance.
  const [quote, setQuote] = useState<[string, string] | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- random first quote, client only
    setQuote(nextQuote(null));
  }, []);

  return (
    <>
      <div
        id="quote"
        style={{
          background: "linear-gradient(135deg,var(--primary-light),var(--accent-light))",
          padding: "48px 32px",
          borderRadius: 14,
          textAlign: "center",
          maxWidth: 720,
          margin: "0 auto",
          minHeight: 300,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {quote && (
          <>
            <div style={{ fontSize: 24, fontWeight: 600, lineHeight: 1.4, color: "var(--text)", marginBottom: 20 }}>&quot;{quote[0]}&quot;</div>
            <div style={{ color: "var(--text-muted)", fontSize: 14 }}>- {quote[1]}</div>
          </>
        )}
      </div>
      <div style={{ textAlign: "center", marginTop: 20, display: "flex", justifyContent: "center", gap: 8 }}>
        <button type="button" className="btn btn-primary" id="next" onClick={() => setQuote((q) => nextQuote(q))}>
          <RefreshCw size={16} aria-hidden="true" /> Next quote
        </button>{" "}
        <CopyButton id="copy" className="btn btn-outline" getText={() => (quote ? quoteText(quote) : "")} />
      </div>
    </>
  );
}
