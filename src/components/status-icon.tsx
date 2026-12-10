import { CircleAlert, CircleCheck } from "lucide-react";

/** Inline success/error icon in front of a tool's status line. */
export function StatusIcon({ ok }: { ok: boolean | null | undefined }) {
  if (ok === null || ok === undefined) return null;
  const Icon = ok ? CircleCheck : CircleAlert;
  return <Icon size={15} strokeWidth={2.2} aria-hidden="true" style={{ display: "inline-block", verticalAlign: "-3px", marginRight: 6 }} />;
}
