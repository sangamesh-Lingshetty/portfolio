"use client";

import { wishToast } from "@/content/commands";
import { makeAWish } from "@/lib/events";
import { moonPhase } from "@/lib/moon";

/**
 * The hero moon: floats, breathes and parallaxes against the pointer (the
 * cursor glow loop moves `[data-moon]`). Clicking it makes a wish: a meteor
 * shower plus tonight's real moon phase. Keyboard users get the same from ⌘K.
 */
export function Moon() {
  const wish = () => {
    const phase = moonPhase();
    makeAWish(wishToast(phase.name, Math.round(phase.illumination * 100)));
  };
  return (
    <div className="moonwrap" data-moon aria-hidden="true">
      <div className="halo" />
      <div className="moon" onClick={wish} />
    </div>
  );
}
