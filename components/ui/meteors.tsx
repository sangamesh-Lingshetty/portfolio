import { seeded } from "@/lib/rng";

const rand = seeded(14);

const METEORS = Array.from({ length: 14 }, () => ({
  left: (10 + rand() * 100).toFixed(2),
  top: (rand() * 40 - 10).toFixed(2),
  duration: (3 + rand() * 5).toFixed(2),
  delay: (rand() * 6).toFixed(2),
}));

/** About 14 meteors falling diagonally across the contact card (Aceternity meteors). */
export function Meteors() {
  return (
    <>
      {METEORS.map((m, i) => (
        <span
          key={i}
          className="meteor"
          aria-hidden="true"
          style={{
            left: `${m.left}%`,
            top: `${m.top}%`,
            animationDuration: `${m.duration}s`,
            animationDelay: `${m.delay}s`,
          }}
        />
      ))}
    </>
  );
}
