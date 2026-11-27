"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";

import { isCalm } from "@/lib/calm";
import { prefersReducedMotion } from "@/lib/motion";

type Line = { prefix: string; cls: "c" | "g" | "y" | "d"; text: string };

/** Styling comes from the first character: "$" cyan, "✓" mint, "!" amber, anything else dim. */
const parse = (raw: string): Line => ({
  prefix: raw.slice(0, 2),
  cls: raw[0] === "$" ? "c" : raw[0] === "✓" ? "g" : raw[0] === "!" ? "y" : "d",
  text: raw.slice(2),
});

type State = { done: number; typed: number | null };

/**
 * Self-typing run log (Magic UI terminal). The server renders it fully
 * printed; on screen it types ~14ms per character (45ms for `$` commands),
 * pauses 3.2s and loops. Pauses off screen and in calm mode.
 */
export function Terminal({ lines: raw }: { lines: readonly string[] }) {
  const lines = useMemo(() => raw.map(parse), [raw]);
  const [state, setState] = useState<State>({ done: lines.length, typed: null });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let li = 0;
    let ci = 0;
    let timer = 0;
    let visible = false;
    let running = false;
    let primed = false;

    const tick = () => {
      timer = 0;
      if (!visible) {
        running = false;
        return;
      }
      if (isCalm() || document.hidden) {
        timer = window.setTimeout(tick, 400);
        return;
      }
      if (li >= lines.length) {
        timer = window.setTimeout(() => {
          li = 0;
          ci = 0;
          setState({ done: 0, typed: null });
          tick();
        }, 3200);
        return;
      }
      const line = lines[li];
      ci++;
      if (ci > line.text.length) {
        li++;
        ci = 0;
        setState({ done: li, typed: null });
        timer = window.setTimeout(tick, line.cls === "c" ? 500 : 260);
        return;
      }
      setState({ done: li, typed: ci });
      timer = window.setTimeout(tick, line.cls === "c" ? 45 : 14);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (!primed) {
          primed = true;
          setState({ done: 0, typed: null });
        }
        if (visible && !running) {
          running = true;
          tick();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [lines]);

  const current = state.typed !== null && state.done < lines.length ? lines[state.done] : null;

  return (
    <div ref={ref} className="term" aria-hidden="true">
      {lines.slice(0, state.done).map((l, i) => (
        <Fragment key={i}>
          {i > 0 ? "\n" : ""}
          <span className={l.cls}>{l.prefix}</span>
          {l.text}
        </Fragment>
      ))}
      {current ? (
        <>
          {state.done > 0 ? "\n" : ""}
          <span className={current.cls}>{current.prefix}</span>
          {current.text.slice(0, state.typed ?? 0)}
        </>
      ) : null}
      <span className="cur" />
    </div>
  );
}
