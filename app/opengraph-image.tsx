import { ImageResponse } from "next/og";

export const alt = "Vageesh G N, backend and platform engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const ink = "#15191b";
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 64,
        background: "#e9ecea",
        color: ink,
        border: `12px solid ${ink}`,
      }}
    >
      <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -4 }}>
        Vageesh G N
      </div>
      <div style={{ display: "flex", fontSize: 40, maxWidth: 900 }}>
        Backend services, and the platforms other engineers ship them through.
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 26,
          fontFamily: "monospace",
          borderLeft: `4px solid ${ink}`,
          paddingLeft: 20,
        }}
      >
        <div>$ phoenix deploy s3 api</div>
        <div>build : cache hit 3f9a1c0e</div>
        <div>done : api is live on s3</div>
      </div>
    </div>,
    size,
  );
}
