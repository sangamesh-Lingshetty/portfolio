import { howCards, howSection } from "@/content/how-i-work";
import { WayIcon } from "@/components/ui/icons";

import { SectionIntro } from "./section-intro";

export function How() {
  return (
    <section id="how" data-src="content/how-i-work.ts">
      <div className="wrap">
        <SectionIntro intro={howSection} />
        <div className="ways">
          {howCards.map((c) => (
            <div className="card rv" data-card key={c.title}>
              <div className="in">
                <div className="ico">
                  <WayIcon name={c.icon} />
                </div>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
