import type { MetadataRoute } from "next";
import { company } from "@/content/site";

// Файл собирается один раз при сборке сайта
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: company.fullName,
    short_name: company.name,
    description: company.tagline,
    start_url: "/",
    display: "browser",
    background_color: "#f4f6fa",
    theme_color: "#3d6fe0",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon", type: "image/png", sizes: "180x180" },
    ],
  };
}
