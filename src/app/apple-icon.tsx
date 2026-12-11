import { ImageResponse } from "next/og";
import { MARK_VIEWBOX, markParts } from "@/components/brand-mark-paths";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#ffffff" }}>
        <svg width="112" height="122" viewBox={MARK_VIEWBOX}>
          {markParts.map((p) => (
            <path key={p.name} d={p.d} fill={p.fill} />
          ))}
        </svg>
      </div>
    ),
    size,
  );
}
