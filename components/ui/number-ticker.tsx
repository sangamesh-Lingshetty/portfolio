"use client";

import { useEffect, useRef, useState } from "react";

import { formatStat, type Stat } from "@/content/types";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Count-up number (Magic UI number-ticker). The server renders the final value,
 * so crawlers, no-JS and reduced-motion visitors always see the real number.
 * Ranges (e.g. 40–60%) stay static, as in the reference.
 */
export function NumberTicker({ stat }: { stat: Stat }) {
  const final = formatStat(stat);
  const [text, setText] = useState(final);
  const ref = useRef<HTMLElement>(null);
  const { value, prefix, suffix, decimals, rangeFrom, label } = stat;

  useEffect(() => {
    const el = ref.current;
    if (!el || rangeFrom !== undefined || value === 0 || prefersReducedMotion()) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const t0 = performance.now();
        const duration = 1600;
        const step = (now: number) => {
          const f = Math.min(1, (now - t0) / duration);
          const eased = 1 - (1 - f) ** 4;
          setText(formatStat({ value: value * eased, prefix, suffix, decimals, label }));
          if (f < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, prefix, suffix, decimals, rangeFrom, label]);

  return <b ref={ref}>{text}</b>;
}
