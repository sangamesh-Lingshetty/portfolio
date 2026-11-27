"use client";

import { useEffect, useState } from "react";

import { isCalm } from "@/lib/calm";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Rotating accent phrase that blurs out and back in (Magic UI word-rotate).
 * Server HTML holds the first phrase. Pauses in calm mode, off with reduced motion.
 */
export function WordRotate({
  words,
  className = "",
  delay = 2200,
  interval = 3200,
}: {
  words: readonly string[];
  className?: string;
  delay?: number;
  interval?: number;
}) {
  const [index, setIndex] = useState(0);
  const [out, setOut] = useState(false);
  const key = words.join("|");

  useEffect(() => {
    const list = key.split("|");
    if (list.length < 2 || prefersReducedMotion()) return;
    let tick: number | undefined;
    let swap: number | undefined;
    const start = window.setTimeout(() => {
      tick = window.setInterval(() => {
        if (isCalm() || document.hidden) return;
        setOut(true);
        swap = window.setTimeout(() => {
          setIndex((i) => (i + 1) % list.length);
          setOut(false);
        }, 450);
      }, interval);
    }, delay);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(tick);
      window.clearTimeout(swap);
    };
  }, [key, delay, interval]);

  return <span className={`${className} rot${out ? " out" : ""}`.trim()}>{words[index]}</span>;
}
