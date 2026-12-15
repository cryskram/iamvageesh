import { ImageResponse } from "next/og";

// Rendered to PNG at build time; Google's result icon wants 48px or more, phones use the 180px one.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0d1117",
        color: "#f0f6fc",
        fontSize: 93,
        fontWeight: 700,
        letterSpacing: -6,
        borderRadius: 0,
      }}
    >
      vg
    </div>,
    size,
  );
}
