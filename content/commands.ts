import { mailto, profile, subjects } from "./profile";
import { projectHref, projects } from "./projects";
import { candidateSummary, sectionHref } from "./site";

export const commandGroups = ["Go to", "Projects", "Actions"] as const;
export type CommandGroup = (typeof commandGroups)[number];

type Base = {
  readonly id: string;
  readonly group: CommandGroup;
  readonly label: string;
  /** Short glyph shown in the item's icon tile. */
  readonly icon: string;
  readonly hint?: string;
};

/** ⌘K palette entries. Fuzzy-filtered on label, hint and group. */
export type Command = Base &
  (
    | { readonly kind: "navigate"; readonly href: string }
    | { readonly kind: "external"; readonly href: string }
    | { readonly kind: "mailto"; readonly href: string }
    | { readonly kind: "copy-email"; readonly toast: string }
    | { readonly kind: "copy-text"; readonly text: string; readonly toast: string }
    | { readonly kind: "toggle-calm"; readonly toastOn: string; readonly toastOff: string }
    | { readonly kind: "toggle-blueprint"; readonly toastOn: string; readonly toastOff: string }
    | { readonly kind: "wish" }
  );

export const commands: readonly Command[] = [
  { id: "go-work", group: "Go to", label: "Work", icon: "W", kind: "navigate", href: sectionHref("work") },
  {
    id: "go-hire",
    group: "Go to",
    label: "Who's visiting",
    icon: "V",
    kind: "navigate",
    href: sectionHref("hire"),
  },
  {
    id: "go-overlap",
    group: "Go to",
    label: "Time zone overlap",
    icon: "T",
    kind: "navigate",
    href: sectionHref("overlap"),
  },
  {
    id: "go-process",
    group: "Go to",
    label: "Hiring me",
    icon: "H",
    kind: "navigate",
    href: sectionHref("process"),
  },
  {
    id: "go-contact",
    group: "Go to",
    label: "Contact",
    icon: "C",
    kind: "navigate",
    href: sectionHref("contact"),
  },

  ...projects.map(
    (p): Command => ({
      id: `project-${p.slug}`,
      group: "Projects",
      label: p.name,
      icon: p.name.charAt(0),
      hint: p.paletteHint,
      kind: "navigate",
      href: projectHref(p.slug),
    }),
  ),

  {
    id: "copy-email",
    group: "Actions",
    label: "Copy email address",
    icon: "@",
    kind: "copy-email",
    toast: "Email copied",
  },
  {
    id: "email-role",
    group: "Actions",
    label: "Email me about a role",
    icon: "✉",
    kind: "mailto",
    href: mailto(subjects.remoteRole),
  },
  {
    id: "open-linkedin",
    group: "Actions",
    label: "Open LinkedIn",
    icon: "in",
    kind: "external",
    href: profile.links.linkedin,
  },
  {
    id: "open-github",
    group: "Actions",
    label: "Open GitHub",
    icon: "gh",
    kind: "external",
    href: profile.links.github,
  },
  {
    id: "toggle-calm",
    group: "Actions",
    label: "Toggle calm mode",
    icon: "☾",
    hint: "pause all motion",
    kind: "toggle-calm",
    toastOn: "Calm mode on: everything is still",
    toastOff: "Calm mode off",
  },

  // Extras beyond the reference design.
  {
    id: "copy-summary",
    group: "Actions",
    label: "Copy candidate summary",
    icon: "≡",
    hint: "for your ATS notes",
    kind: "copy-text",
    text: candidateSummary,
    toast: "Candidate summary copied",
  },
  {
    id: "blueprint",
    group: "Actions",
    label: "Blueprint mode",
    icon: "⌗",
    hint: "see how it's built",
    kind: "toggle-blueprint",
    toastOn: "Blueprint on: each label is the file that holds that copy",
    toastOff: "Blueprint off",
  },
  { id: "wish", group: "Actions", label: "Make a wish", icon: "✦", hint: "tonight's moon", kind: "wish" },
];

/** Toast for "Make a wish" (palette or a click on the hero moon). Phase is computed, not hard-coded. */
export const wishToast = (phaseName: string, litPercent: number): string =>
  `Tonight's moon: ${phaseName}, ${litPercent}% lit. Make a wish.`;

export const paletteCopy = {
  label: "Quick actions",
  placeholder: "Search projects, sections and actions",
  inputLabel: "Search actions",
  empty: 'No match. Try "NextOffer" or "email".',
  footerHints: ["↑ ↓ to move", "Enter to open", "Esc to close"],
  /** First-visit toast on fine-pointer devices: shown at 2.6s for 4.2s. Keys render as <kbd>. */
  firstVisitHint: { before: "Press", after: "for quick actions" },
} as const;
