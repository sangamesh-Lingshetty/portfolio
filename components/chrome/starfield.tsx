"use client";

import { useEffect, useRef } from "react";

import { isCalm, subscribeCalm } from "@/lib/calm";
import { WISH } from "@/lib/events";
import { onIdle, pointer, prefersReducedMotion } from "@/lib/motion";

type Star = { x: number; y: number; r: number; a: number; t: number; s: number; d: number };
type Shoot = { x: number; y: number; dx: number; dy: number; start: number };

const SHOOT_MS = 1800;
const LINK_RADIUS = 160;

/**
 * Fixed starfield canvas behind everything: ~1 star per 3,800px², sine
 * twinkle at ~30fps, depth parallax with scroll and pointer, a shooting star
 * every ~5s (55% chance), and faint constellation lines that join the stars
 * nearest the cursor. Pauses when hidden or calm; one static frame with
 * reduced motion.
 */
export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = prefersReducedMotion();
    let w = 0;
    let h = 0;
    let stars: Star[] = [];
    let shoots: Shoot[] = [];
    let raf = 0;
    let last = 0;
    let running = false;

    const init = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((w * h) / 3800);
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.15 + 0.25,
        a: Math.random() * 0.7 + 0.15,
        t: Math.random() * 6.28,
        s: Math.random() * 0.02 + 0.004,
        d: Math.random() * 0.6 + 0.2,
      }));
    };

    const newShoot = (start: number): Shoot => ({
      x: Math.random() * w * 0.7 + w * 0.2,
      y: Math.random() * h * 0.35,
      dx: -(260 + Math.random() * 200),
      dy: 150 + Math.random() * 90,
      start,
    });

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      const sy = window.scrollY;
      const px = (pointer.x + 0.5) * w;
      const py = (pointer.y + 0.5) * h;
      const linking = running && pointer.active;
      const near: { x: number; y: number; d: number }[] = [];

      for (const st of stars) {
        if (running) st.t += st.s;
        const tw = 0.55 + 0.45 * Math.sin(st.t);
        let y = (st.y - sy * st.d * 0.08) % h;
        if (y < 0) y += h;
        const x = st.x + pointer.x * st.d * 10;
        ctx.globalAlpha = st.a * tw;
        ctx.fillStyle = st.d > 0.65 ? "#dfe6ff" : "#b9c4ee";
        ctx.beginPath();
        ctx.arc(x, y, st.r, 0, 6.283);
        ctx.fill();
        if (linking) {
          const d = Math.hypot(x - px, y - py);
          if (d < LINK_RADIUS) near.push({ x, y, d });
        }
      }

      // Constellations: join the stars nearest the cursor into a faint tree.
      if (near.length > 1) {
        near.sort((a, b) => a.d - b.d);
        const pts = near.slice(0, 7);
        ctx.strokeStyle = "#c3ceff";
        ctx.lineWidth = 0.7;
        for (let i = 1; i < pts.length; i++) {
          let j = 0;
          let best = Infinity;
          for (let k = 0; k < i; k++) {
            const dd = Math.hypot(pts[i].x - pts[k].x, pts[i].y - pts[k].y);
            if (dd < best) {
              best = dd;
              j = k;
            }
          }
          ctx.globalAlpha = 0.28 * (1 - pts[i].d / LINK_RADIUS);
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.stroke();
        }
        for (const p of pts) {
          ctx.globalAlpha = 0.9 * (1 - p.d / LINK_RADIUS);
          ctx.fillStyle = "#eef2ff";
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.5, 0, 6.283);
          ctx.fill();
        }
      }

      shoots = shoots.filter((s) => now - s.start < SHOOT_MS);
      for (const s of shoots) {
        if (now < s.start) continue;
        const p = (now - s.start) / SHOOT_MS;
        const x = s.x + s.dx * p;
        const y = s.y + s.dy * p;
        const g = ctx.createLinearGradient(x, y, x - s.dx * 0.18, y - s.dy * 0.18);
        g.addColorStop(0, `rgba(235,240,255,${1 - p})`);
        g.addColorStop(1, "rgba(235,240,255,0)");
        ctx.globalAlpha = 1;
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - s.dx * 0.18, y - s.dy * 0.18);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      if (!running) return;
      if (now - last > 33) {
        draw(now);
        last = now;
      }
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduce || isCalm() || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    init();
    draw(performance.now());
    // Paint one static frame now; start twinkling once the page is idle so load stays fast.
    const cancelIdle = onIdle(start);

    const onResize = () => {
      init();
      if (!running) draw(performance.now());
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    const unsubscribe = subscribeCalm(() => {
      if (isCalm()) {
        stop();
        draw(performance.now());
      } else start();
    });
    const shootTimer = reduce
      ? 0
      : window.setInterval(() => {
          if (running && shoots.length === 0 && Math.random() < 0.55) shoots.push(newShoot(performance.now()));
        }, 5200);
    const onWish = () => {
      if (reduce || isCalm()) return;
      const now = performance.now();
      for (let k = 0; k < 9; k++) shoots.push(newShoot(now + k * 170));
      start();
    };

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener(WISH, onWish);
    return () => {
      cancelIdle();
      stop();
      unsubscribe();
      window.clearInterval(shootTimer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener(WISH, onWish);
    };
  }, []);

  return <canvas ref={ref} className="stars" aria-hidden="true" />;
}
