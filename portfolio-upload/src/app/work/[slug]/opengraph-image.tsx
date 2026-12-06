import { ImageResponse } from "next/og";
import { findCaseStudy } from "@/content/case-studies";
import { site } from "@/content/profile";

// Each case study gets its own link-preview image with its title on it.
export const alt = "Case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = findCaseStudy(slug);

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
        <div style={{ fontSize: 28, color: "#a5b4fc", letterSpacing: 2 }}>
          {`CASE STUDY · ${(study?.company ?? site.name).toUpperCase()}`}
        </div>
        <div style={{ fontSize: 80, lineHeight: 1.05, letterSpacing: -1.5 }}>{study?.title ?? "Case study"}</div>
        <div style={{ fontSize: 30, color: "#a3a3a3" }}>{`${site.name} · Frontend Developer`}</div>
      </div>
    ),
    size,
  );
}
