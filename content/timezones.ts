import { profile } from "./profile";
import { formatHour, type SectionIntro } from "./types";

export const overlapSection: SectionIntro = {
  id: "overlap",
  kicker: "Time zones",
  heading: { lead: "Your hours,", accent: "my hours", tail: "." },
  sub: "Live, for today's date. Your team's 9 to 6 against my working day in Bengaluru, and the hours we share.",
};

/** Your team's working day in their local time, [start, end) hours. */
export const teamHours: readonly [number, number] = [9, 18];

/**
 * Rows, top to bottom. Offsets are always computed with Intl.DateTimeFormat for
 * the current date, so daylight saving is handled; never hard-code an offset.
 */
export const cities: readonly { readonly name: string; readonly zone: string; readonly isMe?: boolean }[] = [
  { name: `${profile.location.city} (me)`, zone: profile.timezone.iana, isMe: true },
  { name: "London", zone: "Europe/London" },
  { name: "Berlin", zone: "Europe/Berlin" },
  { name: "New York", zone: "America/New_York" },
  { name: "San Francisco", zone: "America/Los_Angeles" },
  { name: "Singapore", zone: "Asia/Singapore" },
];

const [myStart, myEnd] = profile.workHours;
const [teamStart, teamEnd] = teamHours;

export const overlapCopy = {
  cardHeader: "Times shown on a Bengaluru (IST) day, 00:00 to 24:00",
  nowLabel: "Now in Bengaluru:",
  /** Hours rounded to 0.5. */
  shared: (hours: number) => `${hours}h shared`,
  noOverlap: "async",
  myDay: `${myEnd - myStart}h day`,
  /** Result colour: mint at or above `good`, amber at or above `fair`, muted below. */
  thresholds: { good: 4, fair: 2 },
  legend: {
    me: `My working day, ${formatHour(myStart)} to ${formatHour(myEnd)} ${profile.timezone.abbr}`,
    team: `Your team, ${formatHour(teamStart)} to ${formatHour(teamEnd)} local`,
    shared: "Shared hours",
    now: "Now",
  },
  note: "For US teams I can shift later in the evening. Everything else runs async: written updates, recorded decisions, and pull requests that explain themselves.",
} as const;
