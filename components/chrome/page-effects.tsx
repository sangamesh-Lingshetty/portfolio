"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { paletteCopy } from "@/content/commands";
import { useViewTransitionCommit } from "@/components/ui/transition-link";
import { isCalm } from "@/lib/calm";
import { showToast } from "@/lib/events";
import { hasFinePointer, isMacLike, prefersReducedMotion } from "@/lib/motion";

const HINT_KEY = "sl-k-hint";

/**
 * Page-wide behaviour with no markup of its own:
 * - blur-fade reveals for `.rv` and off-screen pausing for `[data-anim]`
 * - magic-card spotlight (`--mx`/`--my` on `[data-card]`) and magnetic buttons
 * - releasing a pending view transition when the route commits
 * - the first-visit ⌘K hint (once per session, fine pointers only)
 */
export default function PageEffects() {
  const pathname = usePathname();
  useViewTransitionCommit();

  useEffect(() => {
    const fine = hasFinePointer();
    const reduce = prefersReducedMotion();
    let magnet: HTMLElement | null = null;
    const release = () => {
      if (magnet) magnet.style.translate = "";
      magnet = null;
    };
    const onMove = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const card = target?.closest?.<HTMLElement>("[data-card]");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      if (!fine || reduce) return;
      const m = target?.closest?.<HTMLElement>("[data-magnetic]") ?? null;
      if (m !== magnet) release();
      if (!m || isCalm()) return;
      magnet = m;
      const r = m.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.3;
      m.style.translate = `${Math.max(-6, Math.min(6, dx))}px ${Math.max(-5, Math.min(5, dy))}px`;
    };
    const root = document.documentElement;
    document.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerleave", release);
    return () => {
      document.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", release);
    };
  }, []);

  useEffect(() => {
    const reduce = prefersReducedMotion();
    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("on");
          reveal.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    const pause = new IntersectionObserver((entries) =>
      entries.forEach((e) => e.target.classList.toggle("paused", !e.isIntersecting)),
    );
    const raf = requestAnimationFrame(() => {
      document.querySelectorAll(".rv:not(.on)").forEach((el) => {
        if (reduce) el.classList.add("on");
        else reveal.observe(el);
      });
      document.querySelectorAll("[data-anim]").forEach((el) => pause.observe(el));
    });
    return () => {
      cancelAnimationFrame(raf);
      reveal.disconnect();
      pause.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    if (!hasFinePointer()) return;
    try {
      if (sessionStorage.getItem(HINT_KEY)) return;
      sessionStorage.setItem(HINT_KEY, "1");
    } catch {
      // Storage blocked: still show the hint once for this page view.
    }
    const t = window.setTimeout(() => {
      if (document.querySelector(".cmdk")) return;
      showToast({
        text: paletteCopy.firstVisitHint.before,
        keys: [isMacLike() ? "⌘" : "Ctrl", "K"],
        after: paletteCopy.firstVisitHint.after,
        ms: 4200,
      });
    }, 2600);
    return () => window.clearTimeout(t);
  }, []);

  return null;
}
