import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0B1120 0%, #111827 50%, #1a1040 100%)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            background: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Muhammad Usman Tahir
        </div>
        <div style={{ fontSize: 32, color: "#94A3B8", marginTop: 16 }}>
          Full Stack Developer
        </div>
        <div style={{ fontSize: 20, color: "#64748B", marginTop: 24 }}>
          React Native • Node.js • Shopify • Python
        </div>
      </div>
    ),
    { ...size }
  );
}
