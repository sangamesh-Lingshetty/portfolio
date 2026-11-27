import type { CSSProperties } from "react";

/** Endless chip row with edge fade masks; pauses on hover (Magic UI marquee). */
export function Marquee({
  items,
  reverse,
  style,
}: {
  items: readonly string[];
  reverse?: boolean;
  style?: CSSProperties;
}) {
  return (
    <div className={`mq${reverse ? " rev" : ""}`} style={style}>
      <div className="tr">
        {[...items, ...items].map((item, i) => (
          <span className="chip" key={i} aria-hidden={i >= items.length ? true : undefined}>
            <i aria-hidden="true" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
