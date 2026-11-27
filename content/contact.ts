import { mailto, profile } from "./profile";
import type { SectionIntro } from "./types";

export const contactSection: SectionIntro = {
  id: "contact",
  kicker: "Contact",
  heading: { lead: "Hiring a remote full stack AI engineer,", accent: "or need something built?" },
};

export const contact = {
  email: profile.email,
  emailHref: mailto(),
  copy: {
    label: "Copy email address",
    done: "Copied to clipboard",
    fallback: "Select the address above to copy it",
  },
  links: [
    { label: "LinkedIn", href: profile.links.linkedin, external: true },
    { label: "GitHub", href: profile.links.github, external: true },
  ],
  /** Rendered only if public/resume.pdf exists at build time. */
  resume: { label: "Download resume", href: profile.resumePath },
} as const;
