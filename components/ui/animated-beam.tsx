"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

import type { hero } from "@/content/hero";
import { useReducedMotion } from "@/lib/hooks";
import { onIdle } from "@/lib/motion";

type Diagram = (typeof hero)["diagram"];
type Key = "l0" | "l1" | "l2" | "c" | "r0" | "r1" | "r2" | "r3";

/** Node positions as fractions of the card, wide and narrow (< 560px), from the reference. */
const WIDE: Record<Key, [number, number]> = {
  l0: [0.12, 0.22], l1: [0.12, 0.5], l2: [0.12, 0.78], c: [0.5, 0.5],
  r0: [0.86, 0.16], r1: [0.86, 0.39], r2: [0.86, 0.62], r3: [0.86, 0.85],
};
const NARROW: Record<Key, [number, number]> = {
  l0: [0.2, 0.12], l1: [0.5, 0.12], l2: [0.8, 0.12], c: [0.5, 0.47],
  r0: [0.2, 0.82], r1: [0.4, 0.9], r2: [0.6, 0.82], r3: [0.8, 0.9],
};
const EDGES: Key[] = ["l0", "l1", "l2", "r0", "r1", "r2", "r3"];

type Geo = { w: number; h: number; paths: { d: string; dur: number; delay: number }[] };

const pos = (k: Key): CSSProperties =>
  ({
    "--x": `${WIDE[k][0] * 100}%`,
    "--y": `${WIDE[k][1] * 100}%`,
    "--nx": `${NARROW[k][0] * 100}%`,
    "--ny": `${NARROW[k][1] * 100}%`,
  }) as CSSProperties;

/**
 * "What I build": seven curved beams into one core node with gradient light
 * pulses (Magic UI animated-beam). Node positions are pure CSS (container
 * query); only the SVG paths need the measured size.
 */
export function BeamDiagram({ diagram }: { diagram: Diagram }) {
  const ref = useRef<HTMLDivElement>(null);
  const [geo, setGeo] = useState<Geo | null>(null);
  const [live, setLive] = useState(false);
  const reduce = useReducedMotion();

  // Light pulses start once the page is idle, keeping the main thread free during load.
  useEffect(() => onIdle(() => setLive(true)), []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const layout = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const narrow = w < 560;
      const p = narrow ? NARROW : WIDE;
      const pt = (k: Key) => ({
        x: p[k][0] * w,
        y: p[k][1] * h - 12 + (narrow ? (k[0] === "l" ? 52 : k[0] === "r" ? -28 : 0) : 0),
      });
      const c = pt("c");
      const paths = EDGES.map((k, i) => {
        const a = pt(k);
        const left = k[0] === "l";
        const s = left ? a : c;
        const e = left ? c : a;
        const mx = (s.x + e.x) / 2;
        const my = (s.y + e.y) / 2;
        const d = narrow
          ? `M${s.x} ${s.y} C${s.x} ${my} ${e.x} ${my} ${e.x} ${e.y}`
          : `M${s.x} ${s.y} C${mx} ${s.y} ${mx} ${e.y} ${e.x} ${e.y}`;
        return { d, dur: 2.6 + (i % 3) * 0.5, delay: -i * 0.7 };
      });
      setGeo({ w, h, paths });
    };
    const ro = new ResizeObserver(layout);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const keysIn: Key[] = ["l0", "l1", "l2"];
  const keysOut: Key[] = ["r0", "r1", "r2", "r3"];

  return (
    <div ref={ref} className="beams rv" role="img" aria-label={diagram.ariaLabel} data-anim>
      <svg className="lines" aria-hidden="true" viewBox={geo ? `0 0 ${geo.w} ${geo.h}` : undefined}>
        {geo ? (
          <>
            <defs>
              <linearGradient id="beam-grad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={geo.w} y2="0">
                <stop offset="0" stopColor="#67e8f9" />
                <stop offset="1" stopColor="#a78bfa" />
              </linearGradient>
            </defs>
            {geo.paths.map((p, i) => (
              <path key={`b${i}`} d={p.d} stroke="rgba(255,255,255,.09)" strokeWidth="1.5" fill="none" />
            ))}
            {reduce || !live
              ? null
              : geo.paths.map((p, i) => {
                  // A wide translucent stroke under the 2px pulse stands in for a
                  // drop-shadow filter, which would repaint on every frame.
                  const anim = { animation: `beam ${p.dur}s linear ${p.delay}s infinite` };
                  return (
                    <g key={`p${i}`}>
                      <path
                        d={p.d}
                        stroke="#67e8f9"
                        strokeOpacity={0.22}
                        strokeWidth="9"
                        fill="none"
                        strokeLinecap="round"
                        pathLength={100}
                        strokeDasharray="14 86"
                        style={anim}
                      />
                      <path
                        d={p.d}
                        stroke="url(#beam-grad)"
                        strokeWidth="2"
                        fill="none"
                        strokeLinecap="round"
                        pathLength={100}
                        strokeDasharray="14 86"
                        style={anim}
                      />
                    </g>
                  );
                })}
          </>
        ) : null}
      </svg>
      {diagram.inputs.map((n, i) => (
        <div className="node" style={pos(keysIn[i])} key={n.code}>
          <div className="ic">{n.code}</div>
          <span>{n.label}</span>
        </div>
      ))}
      <div className="node core" style={pos("c")}>
        <div className="ic">
          <b className="gt2">{diagram.core.mark}</b>
        </div>
        <span>{diagram.core.label}</span>
      </div>
      {diagram.outputs.map((n, i) => (
        <div className="node" style={pos(keysOut[i])} key={n.code}>
          <div className="ic">{n.code}</div>
          <span>{n.label}</span>
        </div>
      ))}
    </div>
  );
}
