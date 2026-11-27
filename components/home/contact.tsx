import { contact, contactSection } from "@/content/contact";
import { Footer } from "@/components/chrome/footer";
import { Meteors } from "@/components/ui/meteors";
import { resumePdfExists } from "@/lib/site";

import { ContactActions } from "./contact-actions";

export function Contact() {
  const hasResume = resumePdfExists();
  return (
    <section id="contact" className="contact" data-src="content/contact.ts">
      <div className="wrap">
        <div className="ct rv" data-anim>
          <span className="kicker">
            <i aria-hidden="true" />
            {contactSection.kicker}
          </span>
          <h2 className="h2 gt">
            {contactSection.heading.lead} <span className="serif">{contactSection.heading.accent}</span>
          </h2>
          <a className="mail gt2" href={contact.emailHref}>
            {contact.email}
          </a>
          <ContactActions
            email={contact.email}
            label={contact.copy.label}
            done={contact.copy.done}
            fallback={contact.copy.fallback}
          >
            {contact.links.map((l) => (
              <a className="btn" href={l.href} key={l.label}>
                {l.label}
              </a>
            ))}
            {hasResume ? (
              <a className="btn" href={contact.resume.href} download>
                {contact.resume.label}
              </a>
            ) : null}
          </ContactActions>
          <Meteors />
        </div>
        <Footer />
      </div>
    </section>
  );
}
