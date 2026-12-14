import { ImageResponse } from "next/og";

export const alt = "Vageesh G N, backend and infrastructure engineer";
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
        Backend services in Go, and the infrastructure that ships and runs them.
      </div>
      <div style={{ display: "flex", gap: 24, fontSize: 28 }}>
        {[
          "test",
          "build",
          "verify",
          "provision",
          "configure",
          "deploy",
          "promote",
        ].map((s) => (
          <div
            key={s}
            style={{ border: `3px solid ${ink}`, padding: "6px 14px" }}
          >
            {s}
          </div>
        ))}
      </div>
    </div>,
    size,
  );
}
