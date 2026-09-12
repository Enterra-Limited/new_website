import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-data";

export const alt = siteConfig.title;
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
          padding: "72px",
          background: "linear-gradient(135deg, #071C17 0%, #123B30 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: "#005652",
              border: "2px solid rgba(255,255,255,0.15)",
            }}
          />
          <span style={{ fontSize: 32, fontWeight: 700 }}>
            {siteConfig.name}
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <span
            style={{
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1.15,
              maxWidth: 900,
            }}
          >
            Spend like a local, the moment you land in Nigeria.
          </span>
          <span style={{ fontSize: 26, color: "rgba(255,255,255,0.7)" }}>
            A prepaid Naira card for travellers &amp; the diaspora
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
