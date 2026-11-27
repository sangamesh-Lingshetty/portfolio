"use client";

import { useEffect, useRef } from "react";

import { isCalm } from "@/lib/calm";
import { hasFinePointer, pointer, prefersReducedMotion } from "@/lib/motion";

/**
 * 560px moonlight glow that follows the pointer with lerp 0.12, and moves the
 * hero moon against it (up to 18px). Fine pointers only; never with reduced motion.
 */
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = ref.current;
    if (!glow || !hasFinePointer() || prefersReducedMotion()) return;
    let gx = window.innerWidth / 2;
    let gy = window.innerHeight / 3;
    let tx = gx;
    let ty = gy;
    let raf = 0;

    const frame = () => {
      raf = 0;
      if (isCalm()) return;
      gx += (tx - gx) * 0.12;
      gy += (ty - gy) * 0.12;
      glow.style.transform = `translate(${gx}px, ${gy}px)`;
      const moon = document.querySelector<HTMLElement>("[data-moon]");
      if (moon) moon.style.translate = `${pointer.x * -18}px ${pointer.y * -12}px`;
      if (Math.abs(tx - gx) > 0.3 || Math.abs(ty - gy) > 0.3) raf = requestAnimationFrame(frame);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      tx = e.clientX;
      ty = e.clientY;
      pointer.x = e.clientX / window.innerWidth - 0.5;
      pointer.y = e.clientY / window.innerHeight - 0.5;
      pointer.active = true;
      glow.classList.add("on");
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onOut = (e: PointerEvent) => {
      if (e.relatedTarget) return;
      pointer.active = false;
      glow.classList.remove("on");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className="cglow" aria-hidden="true" />;
}
