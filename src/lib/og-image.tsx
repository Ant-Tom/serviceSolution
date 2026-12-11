import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { MARK_VIEWBOX, markParts } from "@/components/brand-mark-paths";
import { company } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

const fontDir = join(process.cwd(), "node_modules/@fontsource/geologica/files");

/** Картинка для соцсетей и мессенджеров: ночной синий фон, фирменный знак, заголовок. */
const [cyr, lat] = await Promise.all([
  readFile(join(fontDir, "geologica-cyrillic-600-normal.woff")),
  readFile(join(fontDir, "geologica-latin-600-normal.woff")),
]);

export function renderOgImage(title: string, subtitle: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0e1a2b",
          color: "#ffffff",
          padding: "64px 72px",
          fontFamily: "Geologica",
          borderBottom: "24px solid #3d6fe0",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 30, color: "rgba(255,255,255,0.8)" }}>
          <svg width="55" height="60" viewBox={MARK_VIEWBOX}>
            {markParts.map((p) => (
              <path key={p.name} d={p.d} fill={p.fill} />
            ))}
          </svg>
          {company.fullName}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 72, lineHeight: 1.05, letterSpacing: "-0.02em", maxWidth: 1000 }}>{title}</div>
          <div style={{ fontSize: 30, color: "rgba(255,255,255,0.7)", maxWidth: 950 }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#ff7a40" }}>{company.phone}</div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Geologica", data: cyr, weight: 600, style: "normal" },
        { name: "Geologica", data: lat, weight: 600, style: "normal" },
      ],
    },
  );
}
