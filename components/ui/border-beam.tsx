import type { ReactNode } from "react";

/** Pill badge with a travelling conic border beam and a pulsing mint dot (Magic UI border-beam). */
export function BorderBeamBadge({ children }: { children: ReactNode }) {
  return (
    <span className="badge">
      <span className="bbeam" aria-hidden="true" />
      <span className="dot" aria-hidden="true" />
      {children}
    </span>
  );
}
