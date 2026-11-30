"use client";

// In-page messages. The site never uses alert(), confirm() or prompt():
// they look out of place and block the page. Use <Notice> for a message tied
// to a form, and useFlash() for one that should fade after a few seconds.

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { CircleAlert, CircleCheck, Info, X, type LucideIcon } from "lucide-react";

export type NoticeTone = "info" | "success" | "warning" | "error";

const ICON: Record<NoticeTone, LucideIcon> = { info: Info, success: CircleCheck, warning: CircleAlert, error: CircleAlert };

export function Notice({
  tone = "info",
  children,
  onClose,
  id,
}: {
  tone?: NoticeTone;
  children: ReactNode;
  onClose?: () => void;
  id?: string;
}) {
  return (
    <div id={id} className={`notice notice-${tone}`} role={tone === "error" || tone === "warning" ? "alert" : "status"}>
      <span className="notice-icon" aria-hidden="true">
        {(() => {
          const Icon = ICON[tone];
          return <Icon size={18} strokeWidth={2.2} />;
        })()}
      </span>
      <div className="notice-body">{children}</div>
      {onClose && (
        <button type="button" className="notice-close" aria-label="Dismiss" onClick={onClose}>
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

/**
 * A short-lived message: `flash("Copied")` shows it, it clears itself after
 * `ms`. Render `notice` where the message belongs.
 */
export function useFlash(ms = 4000) {
  const [msg, setMsg] = useState<{ text: ReactNode; tone: NoticeTone } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flash = useCallback(
    (text: ReactNode, tone: NoticeTone = "warning") => {
      if (timer.current) clearTimeout(timer.current);
      setMsg({ text, tone });
      timer.current = setTimeout(() => setMsg(null), ms);
    },
    [ms],
  );
  const clear = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    setMsg(null);
  }, []);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);
  const notice = msg ? (
    <Notice tone={msg.tone} onClose={clear}>
      {msg.text}
    </Notice>
  ) : null;
  return { flash, clear, notice, message: msg };
}
