import { ImageResponse } from "next/og";

// The f(x) = e mark from favicon.ico, redrawn at sizes Google and phones use (48px+).
export const size = { width: 192, height: 192 };
export const contentType = "image/png";

export function mark(px: number, radius: number) {
  const u = px / 32; // one pixel of the original 32px favicon
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        borderRadius: radius,
        background:
          "linear-gradient(135deg, #3b1c5a 0%, #1d2b5c 55%, #173a6b 100%)",
        fontFamily: "monospace",
        fontWeight: 700,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 11.5 * u,
          left: 21.5 * u,
          width: 3.5 * u,
          height: 3.5 * u,
          background: "#2f9bf0",
        }}
      />
      <div style={{ display: "flex", alignItems: "center", gap: 1.2 * u }}>
        <span style={{ color: "#e5484d", fontSize: 9 * u }}>f(x)</span>
        <span style={{ color: "#e6e8ee", fontSize: 8.5 * u }}>=</span>
        <span
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 6.5 * u,
            height: 6.5 * u,
            borderRadius: 99,
            background: "#e3c13b",
            color: "#3b2f0a",
            fontSize: 6 * u,
          }}
        >
          e
        </span>
      </div>
    </div>,
    { width: px, height: px },
  );
}

export default function Icon() {
  return mark(192, 36);
}
