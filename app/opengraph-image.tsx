import { ImageResponse } from "next/og";

export const alt = "Vageesh G N, backend and platform engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const ink = "#16181b";
  const green = "#2c7a4b";
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 64,
        background: "#f7f7f5",
        color: ink,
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
          color: "#686f77",
        }}
      >
        <div style={{ display: "flex" }}>
          <span style={{ color: green }}>* (HEAD -&gt; main)</span>
          <span>&nbsp;docs: rebuild vageesh.in as the log you are reading</span>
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
