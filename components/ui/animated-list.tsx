"use client";

import { useEffect, useRef, useState } from "react";

import type { FeedRow } from "@/content/projects/nextoffer";
import { isCalm } from "@/lib/calm";
import { prefersReducedMotion } from "@/lib/motion";

type Item = { id: number; row: FeedRow };

/** The reference seeds four rows by prepending, so the newest is on top. */
const seed = (rows: readonly FeedRow[]): Item[] =>
  [0, 1, 2, 3].map((k) => ({ id: k, row: rows[k % rows.length] })).reverse();

/**
 * NextOffer job feed (Magic UI animated-list): a new row drops in every 1.9s,
 * at most five, faded at the bottom. Runs only while on screen and not calm.
 */
export function JobFeed({
  rows,
  ariaLabel,
  scoreSuffix,
}: {
  rows: readonly FeedRow[];
  ariaLabel: string;
  scoreSuffix: string;
}) {
  const [items, setItems] = useState<Item[]>(() => seed(rows));
  const next = useRef(4);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let timer = 0;
    const add = () => {
      if (isCalm() || document.hidden) return;
      const k = next.current++;
      setItems((prev) => [{ id: k, row: rows[k % rows.length] }, ...prev].slice(0, 5));
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !timer) timer = window.setInterval(add, 1900);
      else if (!entry.isIntersecting && timer) {
        window.clearInterval(timer);
        timer = 0;
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [rows]);

  return (
    <div ref={ref} className="feed" role="list" aria-label={ariaLabel}>
      {items.map(({ id, row }) => (
        <div className="job" role="listitem" key={id}>
          <span className="lo" style={{ background: row.color }} aria-hidden="true">
            {row.letter}
          </span>
          <div>
            <b>{row.title}</b>
            <span>{row.location}</span>
          </div>
          <span className="sc">
            {row.score} {scoreSuffix}
          </span>
        </div>
      ))}
    </div>
  );
}
