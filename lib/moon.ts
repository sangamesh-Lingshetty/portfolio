/**
 * Approximate lunar phase for a date (accurate to about a day), used by the
 * "Make a wish" easter egg. Computed, never hard-coded.
 */
const SYNODIC_DAYS = 29.530588853;
/** A known new moon: 6 Jan 2000, 18:14 UTC. */
const REFERENCE_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);

const NAMES = [
  "new moon",
  "waxing crescent",
  "first quarter",
  "waxing gibbous",
  "full moon",
  "waning gibbous",
  "last quarter",
  "waning crescent",
] as const;

export function moonPhase(date: Date = new Date()) {
  const days = (date.getTime() - REFERENCE_NEW_MOON) / 86_400_000;
  const age = ((days % SYNODIC_DAYS) + SYNODIC_DAYS) % SYNODIC_DAYS;
  const illumination = (1 - Math.cos((2 * Math.PI * age) / SYNODIC_DAYS)) / 2;
  const name = NAMES[Math.floor((age / SYNODIC_DAYS) * 8 + 0.5) % 8];
  return { age, illumination, name };
}
