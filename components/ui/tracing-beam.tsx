"use client";

import { useEffect, useRef } from "react";

/**
 * Progress rail for project pages (Aceternity tracing-beam): the gradient fill
 * grows with scroll through `targetId`, under a sticky glowing knob.
 */
export function TracingBeam({ targetId }: { targetId: string }) {
  const fill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const blocks = document.getElementById(targetId);
    const bar = fill.current;
    if (!blocks || !bar) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = blocks.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.55 - r.top) / r.height));
      bar.style.height = `${progress * (r.height - 8)}px`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
    };
  }, [targetId]);

  return (
    <div className="trace" aria-hidden="true">
      <div className="rail" />
      <div className="fill" ref={fill} />
      <div className="knob" />
    </div>
  );
}
