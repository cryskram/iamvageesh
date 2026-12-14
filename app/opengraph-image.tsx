import { ImageResponse } from "next/og";

export const alt = "Vageesh G N, backend and platform engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const ink = "#eaf2ff";
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 64,
        background: "#13396a",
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
        <div>$ git push orbit main</div>
        <div>route : notes.vageesh.in → container</div>
        <div>done : https://notes.vageesh.in</div>
      </div>
    </div>,
    size,
  );
}
