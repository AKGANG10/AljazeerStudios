import { ImageResponse } from "next/og";
import { OgMark } from "@/components/brand/OgMark";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#08090B",
          color: "#F4F4F0",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <OgMark size={84} />
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 4, color: "#969AA3" }}>
            DIGITAL PRODUCT &amp; WEB DEVELOPMENT STUDIO
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 150, fontWeight: 700, letterSpacing: -6, lineHeight: 0.9 }}>ALJAZEER</div>
          <div style={{ display: "flex", fontSize: 150, fontWeight: 700, letterSpacing: -6, lineHeight: 0.9, color: "#6DE7FF" }}>
            STUDIO
          </div>
          <div style={{ display: "flex", marginTop: 36, fontSize: 30, color: "#969AA3" }}>{site.tagline}</div>
        </div>
      </div>
    ),
    size,
  );
}
