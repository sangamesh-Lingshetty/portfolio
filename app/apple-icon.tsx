import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Apple touch icon: the gradient SL mark. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(90deg, #67e8f9, #a78bfa)",
          color: "#050608",
          fontSize: 72,
          fontWeight: 700,
          letterSpacing: -2,
        }}
      >
        SL
      </div>
    ),
    size,
  );
}
