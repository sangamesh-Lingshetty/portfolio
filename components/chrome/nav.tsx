"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { profile } from "@/content/profile";
import { nav } from "@/content/site";
import { TransitionLink } from "@/components/ui/transition-link";
import { openPalette } from "@/lib/events";
import { useIsMac } from "@/lib/hooks";

/**
 * Floating glass pill. Shrinks and darkens past 40px of scroll. The moon icon's
 * shadow slides from new to full moon as you read (title shows the percentage).
 */
export function Nav() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const phaseRef = useRef<HTMLSpanElement>(null);
  const shadeRef = useRef<SVGCircleElement>(null);
  const mac = useIsMac();

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      navRef.current?.classList.toggle("sc", window.scrollY > 40);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, window.scrollY / h) : 0;
      shadeRef.current?.setAttribute("cx", (10 - p * 17.5).toFixed(2));
      if (phaseRef.current) phaseRef.current.title = `Reading progress: ${Math.round(p * 100)}%`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return (
    <nav className="nav" ref={navRef} aria-label="Main">
      <TransitionLink className="logo" href="/#top" aria-label={`${profile.name}, home`}>
        <b aria-hidden="true">{nav.mark}</b>
        <span>{nav.brand}</span>
      </TransitionLink>
      <div className="lk">
        {nav.links.map((link) => (
          <TransitionLink href={link.href} key={link.href}>
            {link.label}
          </TransitionLink>
        ))}
      </div>
      <span className="phase" ref={phaseRef} title="Reading progress: 0%" aria-hidden="true">
        <svg viewBox="0 0 20 20">
          <defs>
            <clipPath id="moon-clip">
              <circle cx="10" cy="10" r="8" />
            </clipPath>
          </defs>
          <circle cx="10" cy="10" r="8" fill="#e6eaf8" />
          <circle ref={shadeRef} cx="10" cy="10" r="8.6" fill="#0b0f1e" clipPath="url(#moon-clip)" />
          <circle cx="10" cy="10" r="8" fill="none" stroke="rgba(200,210,255,.35)" />
        </svg>
      </span>
      <button
        className="kbtn"
        type="button"
        aria-haspopup="dialog"
        aria-label={`${nav.quickActions.label} (${mac ? nav.quickActions.macKeys : nav.quickActions.otherKeys})`}
        onClick={openPalette}
      >
        <span>{nav.quickActions.label}</span>
        <kbd>{mac ? nav.quickActions.macKeys : nav.quickActions.otherKeys}</kbd>
      </button>
      <TransitionLink className="cta" href={nav.cta.href} data-magnetic>
        {nav.cta.label}
      </TransitionLink>
    </nav>
  );
}
