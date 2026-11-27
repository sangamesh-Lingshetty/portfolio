"use client";

import dynamic from "next/dynamic";

/**
 * Canvas, glow, palette and toast load lazily after first paint so the hero
 * text stays the LCP element. None of them render server HTML.
 */
const Starfield = dynamic(() => import("./starfield"), { ssr: false });
const CursorGlow = dynamic(() => import("./cursor-glow"), { ssr: false });
const CommandPalette = dynamic(() => import("./command-palette"), { ssr: false });
const Toast = dynamic(() => import("./toast"), { ssr: false });
const PageEffects = dynamic(() => import("./page-effects"), { ssr: false });

export function ClientChrome() {
  return (
    <>
      <Starfield />
      <CursorGlow />
      <CommandPalette />
      <Toast />
      <PageEffects />
    </>
  );
}
