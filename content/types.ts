/**
 * Shared content types and tiny formatting helpers.
 *
 * All copy lives in content/*.ts as typed data. Components only render it,
 * so text can be edited here without touching any component.
 */

/**
 * A fact only Sangamesh can supply. Components must check `isTodo()` and
 * render nothing (or a neutral fallback) until it is replaced with a real value.
 * Search the repo for "TODO(sangamesh)" to find every open item.
 */
export type Todo = { readonly todo: string };

export const todo = (note: string): Todo => ({ todo: `TODO(sangamesh): ${note}` });

export const isTodo = (value: unknown): value is Todo =>
  typeof value === "object" && value !== null && "todo" in value;

/** A value that may still be waiting on Sangamesh. */
export type Maybe<T> = T | Todo;

/** The value, or `undefined` while it is still a TODO. */
export const filled = <T>(value: Maybe<T>): T | undefined => (isTodo(value) ? undefined : value);

/** Heading copy with one Instrument Serif italic accent phrase, rendered as `${lead} ${accent}${tail}`. */
export type AccentHeading = {
  readonly lead: string;
  readonly accent: string;
  readonly tail?: string;
};

export const headingText = (h: AccentHeading): string => `${h.lead} ${h.accent}${h.tail ?? ""}`;

/** Intro block shared by every home section: anchor id, kicker, H2 and optional sub line. */
export type SectionIntro = {
  readonly id: string;
  readonly kicker: string;
  readonly heading: AccentHeading;
  readonly sub?: string;
};

/** Inline text with bold runs, e.g. ["I'm ", { strong: "Sangamesh" }, "."]. */
export type RichText = ReadonlyArray<string | { readonly strong: string }>;

export const richTextPlain = (r: RichText): string =>
  r.map((part) => (typeof part === "string" ? part : part.strong)).join("");

/** Colour role for tags and pills. Maps to the design tokens (mint = --ok, cyan = --c1, violet = --c2). */
export type Tone = "mint" | "cyan" | "violet" | "amber" | "neutral";

export type Tag = { readonly label: string; readonly tone?: Tone };

/** A link. Internal links use "/#section" or "/work/slug" so they work from every page. */
export type Link = { readonly label: string; readonly href: string; readonly external?: boolean };

/**
 * A count-up stat. The server-rendered HTML always contains the final text
 * from `formatStat()`; the number ticker only animates towards it.
 */
export type Stat = {
  readonly value: number;
  readonly label: string;
  readonly prefix?: string;
  readonly suffix?: string;
  readonly decimals?: number;
  /** Lower bound for ranges such as 40–60%. */
  readonly rangeFrom?: number;
};

const formatNumber = (n: number, decimals = 0): string =>
  n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

export const formatStat = (s: Stat): string =>
  `${s.prefix ?? ""}${
    s.rangeFrom === undefined ? "" : `${formatNumber(s.rangeFrom, s.decimals)}–`
  }${formatNumber(s.value, s.decimals)}${s.suffix ?? ""}`;

/** 11 -> "11:00", 9.5 -> "09:30". */
export const formatHour = (hour: number): string => {
  const h = Math.floor(hour);
  const m = Math.round((hour - h) * 60);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
};
