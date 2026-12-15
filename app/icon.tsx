import { ImageResponse } from "next/og";

// Rendered to PNG at build time; Google's result icon wants 48px or more, phones use the 180px one.
export const size = { width: 192, height: 192 };
export const contentType = "image/png";

export default function Icon() {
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
        fontSize: 99,
        fontWeight: 700,
        letterSpacing: -6,
        borderRadius: 38,
      }}
    >
      vg
    </div>,
    size,
  );
}
