import { ImageResponse } from "next/og";

import { seo } from "@/content/site";

export const OG_SIZE = { width: 1200, height: 630 };

/** Fixed star positions so every build draws the same sky. */
const STARS: [number, number, number, number][] = [
  [80, 70, 2, 0.8], [210, 160, 1.5, 0.5], [340, 60, 2, 0.7], [470, 190, 1.2, 0.4], [610, 90, 1.8, 0.6],
  [700, 220, 1.2, 0.35], [130, 300, 1.4, 0.45], [520, 330, 1.6, 0.5], [880, 330, 1.3, 0.45],
  [1010, 420, 1.8, 0.55], [1130, 520, 1.4, 0.4], [760, 470, 1.2, 0.3], [300, 430, 1.5, 0.35],
  [950, 120, 1.2, 0.5], [1150, 80, 1.6, 0.6], [60, 520, 1.3, 0.35], [640, 560, 1.4, 0.3],
];

/** Moonlit OG card: dark sky, a small moon, the name and title, plus an optional project line. */
export function moonlitImage(opts: { kicker?: string; heading?: string; line?: string }) {
  const { kicker, heading, line } = opts;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 72,
          position: "relative",
          color: "#eceef3",
          background:
            "radial-gradient(ellipse 70% 55% at 85% 0%, rgba(150,165,235,.30), transparent 62%), linear-gradient(180deg, #080c1a 0%, #060913 55%, #04060d 100%)",
        }}
      >
        {STARS.map(([x, y, r, a], i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: r * 2,
              height: r * 2,
              borderRadius: 999,
              background: "#dfe6ff",
              opacity: a,
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            right: 110,
            top: 80,
            width: 150,
            height: 150,
            borderRadius: 999,
            background:
              "radial-gradient(circle at 34% 32%, #ffffff 0%, #eef1fb 22%, #d3daf0 48%, #a9b3d3 74%, #7d88ad 100%)",
            boxShadow: "0 0 60px rgba(205,215,255,.45), 0 0 160px rgba(150,170,255,.30)",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(90deg, #67e8f9, #a78bfa)",
              color: "#050608",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            SL
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#8b91a1" }}>{kicker ?? seo.og.title}</div>
        </div>
        <div style={{ display: "flex", fontSize: heading ? 96 : 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>
          {heading ?? seo.og.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 26,
            fontSize: 30,
            color: "#a9b0c6",
            maxWidth: 980,
            lineHeight: 1.35,
          }}
        >
          {line ?? `${seo.og.title} · Next.js, Node.js, TypeScript, AWS, AI`}
        </div>
        <div
          style={{
            position: "absolute",
            left: 72,
            right: 72,
            bottom: 40,
            height: 2,
            background: "linear-gradient(90deg, #67e8f9, #a78bfa, transparent)",
            opacity: 0.6,
          }}
        />
      </div>
    ),
    OG_SIZE,
  );
}
