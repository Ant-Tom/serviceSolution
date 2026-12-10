import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { company } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

const fontDir = join(process.cwd(), "node_modules/@fontsource/onest/files");

/** Картинка для соцсетей и мессенджеров: графитовый фон, сигнальная полоса, заголовок. */
const [cyr, lat] = await Promise.all([
  readFile(join(fontDir, "onest-cyrillic-600-normal.woff")),
  readFile(join(fontDir, "onest-latin-600-normal.woff")),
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
          background: "#14232b",
          color: "#ffffff",
          padding: "64px 72px",
          fontFamily: "Onest",
          borderBottom: "24px solid #f5c400",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "rgba(255,255,255,0.7)" }}>{company.fullName}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 72, lineHeight: 1.05, letterSpacing: "-0.02em", maxWidth: 1000 }}>{title}</div>
          <div style={{ fontSize: 30, color: "rgba(255,255,255,0.7)", maxWidth: 950 }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#f5c400" }}>{company.phone}</div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Onest", data: cyr, weight: 600, style: "normal" },
        { name: "Onest", data: lat, weight: 600, style: "normal" },
      ],
    },
  );
}
