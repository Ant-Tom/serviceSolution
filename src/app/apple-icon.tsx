import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#3d6fe0" }}>
        <svg width="120" height="120" viewBox="0 0 32 32">
          <path d="M9 23V9h7v14h7V9" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      </div>
    ),
    size,
  );
}
