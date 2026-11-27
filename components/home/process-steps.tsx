"use client";

import { useEffect, useRef, useState } from "react";

import type { steps as Steps } from "@/content/process";
import { isCalm } from "@/lib/calm";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Four numbered steps on a line. While visible, a glowing runner travels the
 * line and lights each step in turn every 1.5s, then resets and loops.
 * With reduced motion every step is lit.
 */
export function ProcessSteps({ steps }: { steps: typeof Steps }) {
  const ref = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(-1);
  const [runner, setRunner] = useState({ step: 0, animate: false });
  const last = steps.length - 1;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = prefersReducedMotion();
    let timer = 0;
    let step = 0;
    const cycle = () => {
      if (isCalm() || document.hidden) return;
      if (step > last) step = 0;
      setLit(step);
      setRunner({ step, animate: step !== 0 });
      step++;
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (reduce) {
          setLit(last);
          setRunner({ step: last, animate: false });
          return;
        }
        if (entry.isIntersecting && !timer) {
          cycle();
          timer = window.setInterval(cycle, 1500);
        } else if (!entry.isIntersecting && timer) {
          window.clearInterval(timer);
          timer = 0;
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [last]);

  const f = runner.step / last;
  return (
    <div className="flowp rv" ref={ref}>
      <div className="line" aria-hidden="true">
        <span
          className="runner"
          style={{
            left: `calc(${f * 100}% - ${f * 60}px)`,
            transition: runner.animate ? "left 1.1s cubic-bezier(.6,0,.3,1)" : "none",
          }}
        />
      </div>
      {steps.map((s, i) => (
        <div className={`st${i <= lit ? " lit" : ""}`} key={s.n}>
          <div className="bub">{s.n}</div>
          <h3>{s.title}</h3>
          <p>{s.body}</p>
        </div>
      ))}
    </div>
  );
}
