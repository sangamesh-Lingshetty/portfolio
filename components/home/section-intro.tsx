import type { SectionIntro as Intro } from "@/content/types";

/** Kicker with a gradient dot, silver-gradient H2 with one serif accent phrase, optional sub line. */
export function SectionIntro({ intro, center = true }: { intro: Intro; center?: boolean }) {
  return (
    <div className={center ? "center rv" : "rv"}>
      <span className="kicker">
        <i aria-hidden="true" />
        {intro.kicker}
      </span>
      <h2 className="h2 gt">
        {intro.heading.lead} <span className="serif">{intro.heading.accent}</span>
        {intro.heading.tail}
      </h2>
      {intro.sub ? <p className="sub">{intro.sub}</p> : null}
    </div>
  );
}
