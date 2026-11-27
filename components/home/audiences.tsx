import { audiencesSection } from "@/content/audiences";

import { AudienceSwitcher } from "./audience-switcher";
import { SectionIntro } from "./section-intro";

export function Audiences() {
  return (
    <section id="hire" className="hire" data-src="content/audiences.ts">
      <div className="wrap">
        <SectionIntro intro={audiencesSection} />
        <AudienceSwitcher />
      </div>
    </section>
  );
}
