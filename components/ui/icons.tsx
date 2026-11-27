/** Inline SVG icons from the reference design. All decorative: aria-hidden. */

export function ArrowUpRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

export function ArrowLeft() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M15 6l-6 6 6 6" />
    </svg>
  );
}

export function Tick({ delay }: { delay?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="3"
      aria-hidden="true"
      style={delay === undefined ? undefined : { animationDelay: `${delay}s` }}
    >
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

/** Outline icons for the "How I work" tiles, keyed by content/how-i-work.ts `icon`. */
export function WayIcon({ name }: { name: string }) {
  const path =
    name === "async" ? (
      <path d="M4 6h16M4 12h10M4 18h7" />
    ) : name === "ai" ? (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l3 2" />
      </>
    ) : name === "own" ? (
      <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
    ) : (
      <path d="M5 12l4 4L19 6" />
    );
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" aria-hidden="true">
      {path}
    </svg>
  );
}
