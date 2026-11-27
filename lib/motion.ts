/** Client-side motion helpers shared by the animated components. */

export const EASE = "cubic-bezier(.2,.8,.2,1)";

export const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const hasFinePointer = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

type IdleWindow = {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

/** Run `cb` when the browser is idle (or after `timeout` ms at the latest). Returns a cancel function. */
export function onIdle(cb: () => void, timeout = 2500): () => void {
  const w = window as unknown as IdleWindow;
  if (typeof w.requestIdleCallback === "function") {
    const id = w.requestIdleCallback(cb, { timeout });
    return () => w.cancelIdleCallback?.(id);
  }
  const id = window.setTimeout(cb, 1200);
  return () => window.clearTimeout(id);
}

export const isMacLike = (): boolean =>
  typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/**
 * Pointer position relative to the viewport centre, in -0.5..0.5, plus whether
 * a fine pointer is currently over the page. Written by the cursor glow, read
 * by the starfield (parallax and constellations) and the moon.
 */
export const pointer = { x: 0, y: 0, active: false };
