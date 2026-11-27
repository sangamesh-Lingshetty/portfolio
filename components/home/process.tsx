import { engagements, processSection, steps } from "@/content/process";
import { Tag } from "@/components/ui/tag";

import { ProcessSteps } from "./process-steps";
import { SectionIntro } from "./section-intro";

export function Process() {
  return (
    <section id="process" className="process" data-src="content/process.ts">
      <div className="wrap">
        <SectionIntro intro={processSection} />
        <ProcessSteps steps={steps} />
        <div className="modes">
          {engagements.map((e) => (
            <div className="card rv" data-card key={e.title}>
              <div className="in">
                <Tag tag={e.tag} />
                <h3>{e.title}</h3>
                <p>{e.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
