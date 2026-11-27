/**
 * Time-zone overlap maths for the "Your hours, my hours" section.
 * Pure functions: every offset comes from Intl.DateTimeFormat for the given
 * date, so daylight saving is always right. Hours are on the home zone's
 * 00:00–24:00 day (IST for Bengaluru).
 */

export type Segment = readonly [start: number, end: number];

export type OverlapTone = "good" | "mid" | "low";

export type OverlapRow = {
  readonly name: string;
  readonly zone: string;
  readonly isMe: boolean;
  /** Home-zone segments of this city's working day (mine for the "me" row). */
  readonly work: readonly Segment[];
  /** Shared hours with my day, as home-zone segments. */
  readonly shared: readonly Segment[];
  /** Shared hours rounded to 0.5. */
  readonly hours: number;
  readonly tone: OverlapTone;
  readonly label: string;
};

type City = { readonly name: string; readonly zone: string; readonly isMe?: boolean };

/** UTC offset of `timeZone` at `date`, in hours (e.g. 5.5 for Asia/Kolkata). */
export function tzOffsetHours(timeZone: string, date: Date): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);
  const asUtc = Date.UTC(
    get("year"),
    get("month") - 1,
    get("day"),
    get("hour") % 24,
    get("minute"),
    get("second"),
  );
  const wholeSeconds = Math.floor(date.getTime() / 1000) * 1000;
  return Math.round((asUtc - wholeSeconds) / 60000) / 60;
}

/** A [start, end) block that may cross midnight, split into segments inside 0–24. */
export function wrapSegments(start: number, end: number): Segment[] {
  const length = end - start;
  const s = ((start % 24) + 24) % 24;
  return s + length <= 24 ? [[s, s + length]] : [[s, 24], [0, s + length - 24]];
}

export function intersect(a: readonly Segment[], b: readonly Segment[]) {
  let total = 0;
  const out: Segment[] = [];
  for (const x of a)
    for (const y of b) {
      const lo = Math.max(x[0], y[0]);
      const hi = Math.min(x[1], y[1]);
      if (hi > lo) {
        total += hi - lo;
        out.push([lo, hi]);
      }
    }
  return { total, segments: out };
}

export const roundHalf = (hours: number) => Math.round(hours * 2) / 2;

export function computeOverlap(opts: {
  date: Date;
  cities: readonly City[];
  homeZone: string;
  myHours: readonly [number, number];
  teamHours: readonly [number, number];
  thresholds: { good: number; fair: number };
  labels: { shared: (hours: number) => string; noOverlap: string; myDay: string };
}): OverlapRow[] {
  const { date, cities, homeZone, myHours, teamHours, thresholds, labels } = opts;
  const home = tzOffsetHours(homeZone, date);
  const mine: Segment[] = [[myHours[0], myHours[1]]];

  return cities.map((city) => {
    if (city.isMe) {
      return {
        name: city.name,
        zone: city.zone,
        isMe: true,
        work: mine,
        shared: [],
        hours: myHours[1] - myHours[0],
        tone: "good",
        label: labels.myDay,
      };
    }
    const shift = home - tzOffsetHours(city.zone, date);
    const work = wrapSegments(teamHours[0] + shift, teamHours[1] + shift);
    const ov = intersect(work, mine);
    const hours = roundHalf(ov.total);
    const tone: OverlapTone =
      hours >= thresholds.good ? "good" : hours >= thresholds.fair ? "mid" : "low";
    return {
      name: city.name,
      zone: city.zone,
      isMe: false,
      work,
      shared: ov.segments,
      hours,
      tone,
      label: hours ? labels.shared(hours) : labels.noOverlap,
    };
  });
}

/** "HH:MM" (24h) in `timeZone` at `date`. */
export function localTime(timeZone: string, date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
}

/** Position of `date` on the home zone's day, as a percentage of 24h. */
export function dayPercent(timeZone: string, date: Date): number {
  const [h, m] = localTime(timeZone, date).split(":").map(Number);
  return ((h + m / 60) / 24) * 100;
}
