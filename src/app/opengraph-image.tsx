import { ImageResponse } from "next/og";
import { OgMark } from "@/components/brand/OgMark";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const LINE = "rgba(244,244,240,0.12)";

/**
 * Share card. Messaging apps (WhatsApp especially) often crop previews to a
 * centred square, so all identity sits inside the middle 630×630; the sides
 * carry only decoration that can be lost.
 */
export default function OpengraphImage() {
  const plate = (w: number, o: number) => (
    <div style={{ display: "flex", width: w, height: 18, border: `2px solid rgba(109,231,255,${o})`, borderRadius: 2 }} />
  );
  const stack = (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
      {plate(170, 0.18)}
      {plate(170, 0.28)}
      {plate(170, 0.45)}
      {plate(170, 0.28)}
      {plate(170, 0.18)}
    </div>
  );
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 70px",
          background: "radial-gradient(circle at 50% 46%, #0f1a1e 0%, #08090B 62%)",
          color: "#F4F4F0",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", left: 0, right: 0, top: 315, height: 1, background: LINE, display: "flex" }} />
        {stack}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: 560,
            padding: "40px 0",
            background: "#08090B",
            boxShadow: "0 0 0 1px rgba(244,244,240,0.08)",
          }}
        >
          <OgMark size={112} />
          <div style={{ display: "flex", marginTop: 34, fontSize: 92, fontWeight: 700, letterSpacing: -3, lineHeight: 0.95 }}>
            ALJAZEER
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 92,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 0.95,
              color: "#6DE7FF",
            }}
          >
            STUDIO
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 25, color: "#969AA3", textAlign: "center" }}>
            {site.tagline}
          </div>
        </div>
        {stack}
      </div>
    ),
    size,
  );
}
