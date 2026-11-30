"use client";

// Shared pieces for the generator-style SEO tools: a dark output box with a
// copy button that can be disabled, and a Blob download. Nothing leaves the
// browser.

import type { CSSProperties, ReactNode } from "react";
import { CopyButton } from "@/components/controls";

/** .tool-action-btn and .copy-btn have no :disabled rule in globals.css yet. */
export const DISABLED: CSSProperties = { opacity: 0.5, cursor: "not-allowed" };

export const TEXT_INPUT: CSSProperties = { textAlign: "left", padding: 14 };

/** Save text as a local file through a Blob URL. */
export function downloadText(text: string, type: string, name: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function CopyBtn({ getText, id, disabled, label = "Copy" }: { getText: () => string; id?: string; disabled?: boolean; label?: string }) {
  return (
    <CopyButton getText={getText} id={id} className="copy-btn" disabled={disabled}>
      {label}
    </CopyButton>
  );
}

/** Labelled read-only output with a copy button in its corner. */
export function OutputBox({
  id,
  label,
  value,
  disabled,
  minHeight = 280,
  copyId = "copy",
  children,
}: {
  id: string;
  label: ReactNode;
  value: string;
  disabled?: boolean;
  minHeight?: number;
  copyId?: string;
  children?: ReactNode;
}) {
  return (
    <div>
      <label className="form-label" htmlFor={id}>
        {label}
      </label>
      <div className="io-block">
        <CopyBtn id={copyId} getText={() => value} disabled={disabled || !value} />
        <textarea id={id} className="tool-output" readOnly spellCheck={false} wrap="off" value={value} style={{ minHeight, fontSize: 13 }} />
      </div>
      {children}
    </div>
  );
}
