import { ImageResponse } from "next/og";
import { site } from "@/content/profile";

// The preview card shown when the link is shared on LinkedIn, WhatsApp, Slack and so on.
export const alt = `${site.name}, frontend developer (React, Next.js, TypeScript)`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0a0a0a",
          backgroundImage: "radial-gradient(circle at 85% 10%, rgba(99,102,241,0.35), transparent 45%)",
          color: "#fafafa",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 28, color: "#a3a3a3" }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#fafafa",
              color: "#0a0a0a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
            }}
          >
            AC
          </div>
          Portfolio
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, lineHeight: 1.02, letterSpacing: -2 }}>{site.name}</div>
          <div style={{ fontSize: 38, color: "#a3a3a3", marginTop: 24 }}>
            Frontend Developer · React · Next.js · TypeScript
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            alignItems: "center",
            gap: 12,
            fontSize: 26,
            color: "#d4d4d4",
            border: "1px solid #333",
            borderRadius: 999,
            padding: "10px 22px",
          }}
        >
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#4ade80" }} />
          Open to frontend roles
        </div>
      </div>
    ),
    size,
  );
}
