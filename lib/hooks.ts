"use client";

import { useSyncExternalStore } from "react";

import { isCalm, subscribeCalm } from "./calm";
import { isMacLike, prefersReducedMotion } from "./motion";

export function useCalm(): boolean {
  return useSyncExternalStore(subscribeCalm, isCalm, () => false);
}

const noopSubscribe = () => () => {};

/** false during SSR and hydration, true afterwards. Avoids hydration mismatches for client-only values. */
export function useIsClient(): boolean {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

/** ⌘ on Apple platforms, Ctrl elsewhere. Server renders ⌘ (as the reference does). */
export function useIsMac(): boolean {
  return useSyncExternalStore(noopSubscribe, isMacLike, () => true);
}

const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => false);
}

const subscribeMinute = (cb: () => void) => {
  const id = window.setInterval(cb, 5000);
  return () => window.clearInterval(id);
};

/**
 * Current time floored to the minute; re-renders when the minute changes.
 * The server snapshot is `serverTime` so the first client render matches the static HTML.
 */
export function useMinuteClock(serverTime: number): number {
  return useSyncExternalStore(
    subscribeMinute,
    () => Math.floor(Date.now() / 60000) * 60000,
    () => serverTime,
  );
}

/** The visitor's IANA time zone, or null on the server. */
export function useVisitorZone(): string | null {
  return useSyncExternalStore(
    noopSubscribe,
    () => {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone || null;
      } catch {
        return null;
      }
    },
    () => null,
  );
}
