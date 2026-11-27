import { CALM_KEY } from "./constants";

/**
 * Calm mode: `html.calm` pauses every CSS animation, and every JS loop checks
 * `isCalm()` before it ticks. The class is restored before first paint by the
 * inline script in the root layout, so the DOM class is the source of truth.
 * The React hook lives in lib/hooks.ts (client only).
 */

const listeners = new Set<() => void>();

export const isCalm = (): boolean =>
  typeof document !== "undefined" && document.documentElement.classList.contains("calm");

export function setCalm(on: boolean): void {
  document.documentElement.classList.toggle("calm", on);
  try {
    localStorage.setItem(CALM_KEY, on ? "1" : "0");
  } catch {
    // Storage can be blocked (private mode, policies). Calm still works for this visit.
  }
  listeners.forEach((listener) => listener());
}

export function toggleCalm(): boolean {
  const next = !isCalm();
  setCalm(next);
  return next;
}

export function subscribeCalm(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
