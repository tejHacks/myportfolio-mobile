import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Link preview card. */
export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 76, background: "#FFB51F", color: "#16151A", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>{site.name}</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 128, fontWeight: 800, letterSpacing: -6, lineHeight: 0.98 }}>
          <span>I build</span>
          <span>mobile apps.</span>
        </div>
        <div style={{ display: "flex", fontSize: 32 }}>React Native engineer in {site.location}</div>
      </div>
    ),
    size,
  );
}
