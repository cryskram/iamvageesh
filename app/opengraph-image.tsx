import { ImageResponse } from "next/og";

export const alt =
  "Vageesh G N: backend systems and the infrastructure under them";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const ink = "#f0f6fc";
  const green = "#3fb950";
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 64,
        background: "#0d1117",
        color: ink,
      }}
    >
      <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -4 }}>
        Vageesh G N
      </div>
      <div style={{ display: "flex", fontSize: 40, maxWidth: 900 }}>
        Backend systems and the infrastructure under them, kept boring at 3 a.m.
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 26,
          fontFamily: "monospace",
          color: "#9198a1",
        }}
      >
        <div style={{ display: "flex" }}>
          <span style={{ color: green }}>* (HEAD -&gt; main)</span>
          <span>&nbsp;docs: rewrite vageesh.in as a git log</span>
        </div>
        <div style={{ display: "flex" }}>
          * feat(orbit): start a self-hosted personal cloud
        </div>
        <div style={{ display: "flex" }}>
          * feat(commitfm): turn a year of commits into a record
        </div>
      </div>
    </div>,
    size,
  );
}
