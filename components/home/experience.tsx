import { experience, experienceSection } from "@/content/experience";

import { SectionIntro } from "./section-intro";

export function Experience() {
  return (
    <section id="experience" data-src="content/experience.ts">
      <div className="wrap">
        <SectionIntro intro={experienceSection} center={false} />
        <div className="xp">
          <article className="card xcard rv" data-card data-anim>
            <div className="in">
              <div className="role">
                <h3>{experience.company}</h3>
                <span className="mono mute" style={{ fontSize: 13 }}>
                  {experience.periodLabel}
                </span>
              </div>
              <p className="mute" style={{ margin: "6px 0 0" }}>
                {experience.roleLine}
              </p>
              <div className="pipe" role="img" aria-label={experience.pipelineLabel}>
                <span className="pulse" aria-hidden="true" />
                {experience.pipeline.map((p) => (
                  <div key={p.name}>
                    <b>{p.name}</b>
                    <span>{p.role}</span>
                  </div>
                ))}
              </div>
              <div className="tag live" style={{ display: "inline-block", marginTop: 18 }}>
                {experience.award}
              </div>
            </div>
          </article>
          <ul className="ck rv">
            {experience.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
