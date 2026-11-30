"use client";

// The static developer pages place the absolute-positioned ".copy-btn" with an
// inline offset (top:34px) to clear the label. The shared CopyButton takes no
// style prop, so this thin wrapper over copyText keeps the old placement.

import { useEffect, useState, type CSSProperties } from "react";
import { copyText } from "@/components/controls";

export function CopyBtn({ getText, id, style, label = "Copy" }: { getText: () => string; id?: string; style?: CSSProperties; label?: string }) {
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
      className="copy-btn"
      style={style}
      onClick={async () => {
        if (await copyText(getText())) setCopied(true);
      }}
    >
      {copied ? "Copied!" : label}
    </button>
  );
}

/** Save text as a local file (Blob URL); nothing leaves the browser. */
export function download(text: string, type: string, name: string) {
  const b = new Blob([text], { type }),
    a = document.createElement("a");
  a.href = URL.createObjectURL(b);
  a.download = name;
  a.click();
}

export const TOP34: CSSProperties = { top: 34 };
