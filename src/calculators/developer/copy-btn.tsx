"use client";

// Developer-tool helpers. CopyBtn is the shared CopyButton in the dark
// output box corner (placed by CSS grid; see "Copy icon placement" in globals.css).

import type { CSSProperties } from "react";
import { CopyButton } from "@/components/controls";

export function CopyBtn({ getText, id, style, label = "Copy" }: { getText: () => string; id?: string; style?: CSSProperties; label?: string }) {
  return (
    <CopyButton getText={getText} id={id} className="copy-btn" style={style}>
      {label}
    </CopyButton>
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

