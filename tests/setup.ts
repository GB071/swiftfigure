// jsdom has no canvas. Charts are drawn for looks only, so a no-op context
// is enough; the tests compare text output, not pixels.
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

export function noopContext(): unknown {
  const gradient = { addColorStop: () => {} };
  const returns: Record<string, () => unknown> = {
    measureText: () => ({ width: 0 }),
    createLinearGradient: () => gradient,
    createRadialGradient: () => gradient,
    createConicGradient: () => gradient,
    createPattern: () => ({}),
    getImageData: () => ({ data: new Uint8ClampedArray(4), width: 1, height: 1 }),
    createImageData: () => ({ data: new Uint8ClampedArray(4), width: 1, height: 1 }),
  };
  return new Proxy(
    {},
    {
      get: (_t, prop) => returns[prop as string] ?? (() => {}),
      set: () => true,
    },
  );
}

HTMLCanvasElement.prototype.getContext = function () {
  return noopContext();
} as unknown as typeof HTMLCanvasElement.prototype.getContext;

afterEach(() => {
  cleanup();
  localStorage.clear();
});
