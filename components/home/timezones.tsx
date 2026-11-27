import { overlapCopy, overlapSection } from "@/content/timezones";

import { OverlapTable } from "./overlap-table";
import { SectionIntro } from "./section-intro";

/** Build time (the page is static); the client recomputes for the visitor's current date. */
const BUILD_TIME = Math.floor(Date.now() / 60000) * 60000;

export function TimeZones() {
  const serverTime = BUILD_TIME;
  const { legend } = overlapCopy;
  return (
    <section id="overlap" data-src="content/timezones.ts">
      <div className="wrap">
        <SectionIntro intro={overlapSection} center={false} />
        <div className="tz rv">
          <div className="card" data-card>
            <div className="in">
              <OverlapTable serverTime={serverTime} />
              <div className="tznote">
                <span>
                  <i style={{ background: "linear-gradient(90deg,rgba(103,232,249,.5),rgba(167,139,250,.5))" }} />
                  {legend.me}
                </span>
                <span>
                  <i style={{ background: "rgba(255,255,255,.16)" }} />
                  {legend.team}
                </span>
                <span>
                  <i style={{ background: "linear-gradient(90deg,#67e8f9,#a78bfa)" }} />
                  {legend.shared}
                </span>
                <span>
                  <i style={{ background: "#fff", width: 3 }} />
                  {legend.now}
                </span>
              </div>
              <p className="mute note">{overlapCopy.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
