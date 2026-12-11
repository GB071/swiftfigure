"use client";

// Cloudflare Turnstile (the anti-spam check) for the contact form and the
// Report a mistake panel. The script loads only once a visitor starts on a
// form, so pages stay light.

import { useCallback, useEffect, useRef, useState } from "react";
import { SITE } from "@/site/config";

type Turnstile = {
  render(el: HTMLElement, opts: { sitekey: string; callback: (t: string) => void; "expired-callback": () => void; "error-callback": () => void }): string;
  reset(id: string): void;
  remove?(id: string): void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

const TURNSTILE_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

/** Loads the Turnstile script once; resolves when window.turnstile exists. */
function loadTurnstile(): Promise<Turnstile> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  return new Promise((resolve, reject) => {
    let s = document.querySelector<HTMLScriptElement>(`script[src="${TURNSTILE_SRC}"]`);
    if (!s) {
      s = document.createElement("script");
      s.src = TURNSTILE_SRC;
      s.async = true;
      document.head.appendChild(s);
    }
    s.addEventListener("load", () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("turnstile"))));
    s.addEventListener("error", () => reject(new Error("turnstile")));
  });
}

/**
 * The check widget, rendered into `boxRef` once `want` is true.
 * siteKey is null when the site has no Turnstile key (forms then fall back).
 */
export function useTurnstile(want: boolean) {
  const siteKey = SITE.turnstileSiteKey || null;
  const [token, setToken] = useState("");
  const [failed, setFailed] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<string | null>(null);

  useEffect(() => {
    if (!siteKey || !want || widgetRef.current !== null) return;
    let cancelled = false;
    loadTurnstile()
      .then((ts) => {
        if (cancelled || !boxRef.current || widgetRef.current !== null) return;
        widgetRef.current = ts.render(boxRef.current, {
          sitekey: siteKey,
          callback: setToken,
          "expired-callback": () => setToken(""),
          "error-callback": () => setToken(""),
        });
      })
      .catch(() => setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [siteKey, want]);

  // A widget belongs to one element: remove it when the form unmounts (the
  // report panel closes), so the next opening renders a fresh one.
  useEffect(
    () => () => {
      if (widgetRef.current !== null) window.turnstile?.remove?.(widgetRef.current);
      widgetRef.current = null;
    },
    [],
  );

  const reset = useCallback(() => {
    setToken("");
    if (widgetRef.current !== null) window.turnstile?.reset(widgetRef.current);
  }, []);

  return { siteKey, token, failed, boxRef, reset };
}
