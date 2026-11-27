import { seeded } from "@/lib/rng";

const rand = seeded(26);

/** About 22 squares on the 26px grid, placed with a seeded PRNG so server and client agree. */
const SQUARES = Array.from({ length: 22 }, () => ({
  left: Math.floor(rand() * 56) * 26,
  top: Math.floor(rand() * 30) * 26,
  delay: (rand() * 5).toFixed(2),
  duration: (4 + rand() * 4).toFixed(2),
}));

/** Dot grid with a radial mask and sparse flickering squares (Magic UI flickering-grid). */
export function FlickeringGrid() {
  return (
    <div className="grid-bg" aria-hidden="true">
      {SQUARES.map((s, i) => (
        <span
          key={i}
          className="sq"
          style={{
            left: s.left,
            top: s.top,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
