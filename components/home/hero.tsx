import { Fragment } from "react";

import { hero } from "@/content/hero";
import { BeamDiagram } from "@/components/ui/animated-beam";
import { BorderBeamBadge } from "@/components/ui/border-beam";
import { FlickeringGrid } from "@/components/ui/flickering-grid";
import { Moon } from "@/components/ui/moon";
import { NumberTicker } from "@/components/ui/number-ticker";
import { ShimmerLink } from "@/components/ui/shimmer-button";
import { Spotlight } from "@/components/ui/spotlight";
import { WordRotate } from "@/components/ui/word-rotate";

/** Word-by-word blur-in delays: 0.08s stagger, as in the reference. */
const delayAt = (i: number) => ({ animationDelay: `${(0.08 * i + 0.1).toFixed(2)}s` });

export function Hero() {
  const words = hero.headline.lead.split(" ");
  return (
    <section className="hero" id="top" data-anim data-src="content/hero.ts">
      <FlickeringGrid />
      <Spotlight />
      <div className="beam" aria-hidden="true" />
      <Moon />
      <div className="mist" aria-hidden="true" />
      <div className="mist b" aria-hidden="true" />
      <div className="wrap">
        <BorderBeamBadge>{hero.badge}</BorderBeamBadge>
        <h1 className="h1">
          {words.map((word, i) => (
            <Fragment key={i}>
              <span className="w" style={delayAt(i)}>
                {word}
              </span>{" "}
            </Fragment>
          ))}
          <span className="w" style={delayAt(words.length)}>
            <WordRotate words={hero.rotatingPhrases} className="serif gt2" />
          </span>
          <span className="w" style={delayAt(words.length + 1)}>
            {hero.headline.tail}
          </span>
        </h1>
        <p className="lead">
          {hero.lead.map((part, i) => (
            <Fragment key={i}>{typeof part === "string" ? part : <b>{part.strong}</b>}</Fragment>
          ))}
        </p>
        <div className="acts">
          <ShimmerLink href={hero.actions.primary.href}>{hero.actions.primary.label}</ShimmerLink>
          <ShimmerLink href={hero.actions.secondary.href} ghost>
            {hero.actions.secondary.label}
          </ShimmerLink>
        </div>
        <div className="proof">
          {hero.proof.map((stat) => (
            <div key={stat.label}>
              <NumberTicker stat={stat} />
              {stat.label}
            </div>
          ))}
        </div>
        <BeamDiagram diagram={hero.diagram} />
        <p className="beamcap">{hero.diagram.caption}</p>
      </div>
    </section>
  );
}
